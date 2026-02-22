(!Insider.fns.isEmptyString(Insider.utils.getDataFromIO('user', 'email')) ||
!Insider.fns.isEmptyString(Insider.utils.getDataFromIO('user', 'phone'))) &&
!Insider.utils.getDataFromIO('user', 'email_optin') && !Insider.utils.getDataFromIO('user', 'sms_optin');/* OPT-133452 */