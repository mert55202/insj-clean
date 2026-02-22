<?php

namespace App\Services\API\Partners\Xandresbe;

use App\Enums\DateTimeEnums;
use App\Enums\ResponseMessageEnums;
use App\Services\Curl\CurlService;
use App\Services\KeyStore\KeyStoreService;
use App\Traits\Message\ResponseMessage;
use Symfony\Component\HttpFoundation\Response;
use Exception;

/**
 * Class SendUserDataService
 * @package App\Services\Controllers\API\Partners\Xandresbe
 */
class SendUserDataService
{
    use ResponseMessage;

    protected $partnerName;
    protected $curlService;
    protected $keyStoreService;
    protected $apiKeys;
    protected $partnerConfig;
    protected $token;

    /**
     * SendUserDataService constructor.
     * @param CurlService $curlService
     * @param KeyStoreService $keyStoreService
     */
    public function __construct(CurlService $curlService, KeyStoreService $keyStoreService)
    {
        $this->curlService = $curlService;
        $this->keyStoreService = $keyStoreService;
    }

    /**
     * @param string $partnerName
     * @param object $payload
     * @return array
     */
    public function send(string $partnerName, object $payload): array
    {
        if (!$this->validatePayload($payload)) {
            return $this->getInvalidPayloadMessage();
        }

        $this->partnerName = $partnerName;
        $this->partnerConfig = $this->getPartnerConfig();
        $this->apiKeys = $this->getApiKeys();

        if (!$this->hasApiKeys()) {
            return $this->getRequestErrorMessage(ResponseMessageEnums::NO_API_KEY);
        }

        return $this->getSuccessMessage($this->sendRequest($payload));
    }

    /**
     * @param object $payload
     * @return bool
     */
    protected function validatePayload(object $payload): bool
    {
        return property_exists($payload, 'email') &&
            filter_var($payload->email, FILTER_VALIDATE_EMAIL) &&
            property_exists($payload, 'webSite') &&
            is_string($payload->webSite) &&
            property_exists($payload, 'language') &&
            is_string($payload->language);
    }

    /**
     * @return object
     */
    protected function getPartnerConfig(): object
    {
        return (object)config("partners.{$this->partnerName}.api.sendUserData");
    }

    /**
     * @return object
     */
    protected function getApiKeys(): object
    {
        $username = $this->keyStoreService->getServiceKey($this->partnerName, $this->partnerConfig->usernameApiKey);
        $password = $this->keyStoreService->getServiceKey($this->partnerName, $this->partnerConfig->passwordApiKey);
        $programId = $this->keyStoreService->getServiceKey($this->partnerName, $this->partnerConfig->programId);

        return (object)['username' => $username, 'password' => $password, 'programId' => $programId];
    }

    /**
     * @return bool
     */
    protected function hasApiKeys(): bool
    {
        return !empty($this->apiKeys->username) && !empty($this->apiKeys->password) && !empty($this->apiKeys->programId);
    }

    /**
     * @param object $payload
     * @return array
     */
    protected function sendRequest(object $payload): array
    {
        try {
            $basicAuthorization = base64_encode("{$this->apiKeys->username}:{$this->apiKeys->password}");
            $date = now()->format(DateTimeEnums::MYSQL_DATETIME);
            $contactPostFields = [
                'contact' => [
                    'email' => $payload->email,
                    'optInType' => 'Single',
                    'emailType' => 'Html',
                    'dataFields' => [
                        ['key' => 'LASTSUBSCRIBED', 'value' => $date],
                        ['key' => 'ACCOUNT_CREATED_DATE', 'value' => $date],
                        ['key' => 'LANGUAGE', 'value' => $payload->language],
                        ['key' => 'WEBSITE_NAME', 'value' => $payload->webSite],
                        ['key' => 'NEWS_XANDRES', 'value' => TRUE],
                        ['key' => 'WISEPOPS_SEGMENT', 'value' => 'Insider_Pop_up'],
                    ],
                ],
            ];

            $contactResponse = $this->curlService->post(
                $this->partnerConfig->apiUrl,
                json_encode($contactPostFields),
                '',
                30,
                [
                    'Content-Type: application/json',
                    'Accept: application/json',
                    "Authorization: Basic {$basicAuthorization}",
                ]
            );

            $contact = $contactResponse->getDecodedBody() ?? (object)[];

            if (!empty($contact->contact)) {
                $enrollmentPostFields = [
                    'contacts' => [
                        $contact->contact->id,
                    ],
                    'programId' => $this->apiKeys->programId
                ];

                $this->curlService->post(
                    $this->partnerConfig->enrollmentUrl,
                    json_encode($enrollmentPostFields),
                    '',
                    30,
                    [
                        'Content-Type: application/json',
                        'Accept: application/json',
                        "Authorization: Basic {$basicAuthorization}",
                    ]
                );
            }

            return ['statusCode' => $contactResponse->getStatusCode() ?? Response::HTTP_BAD_REQUEST];
        } catch (Exception $exception) {
            return ['statusCode' => Response::HTTP_BAD_REQUEST];
        }
    }
}
