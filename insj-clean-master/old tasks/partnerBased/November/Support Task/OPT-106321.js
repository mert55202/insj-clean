/* OPT-106321 START */
(function (self) {
    'use strict';

    self.init = function () {
        self.isUndesiredIp() && self.blockApi();
    };

    self.isUndesiredIp = function () {
        var hashedIps = [
            '272e68a5f9af37fc830b3ac0713b1a99',
            '491c8f9c972f3f8979b0cf4254a32eb1',
            '55c2f206a9ccd4cc0278ff8537d77b64',
            'acf98649a046144ee0806a269ec0ff54',
            'a65ea7cd50c9a584ae4e500953080f3b',
            'beb83e30b5f9883ded0cdc04a060fb95',
            '36d377bb07c8aee854db89de44bd7d1f',
            '434bb32107d0b53b98f9a02ce59fbb28',
            '7278b7f0bb2466c0ee4188787d61f91e',
            'f880bd59ba2643fe49b0535c431e0ee8',
            '6f576bee3d59a8d41060634d67358b9d',
            '1840f77118e7172e35b8f9678418cf1d',
            'dd8cd21226b6366c2a624acdf131896a',
            '8778aa7f9324af519ae5a41f92af7a81',
            'f22b678dfa9fd4dba5e6a104e5ffe9f7',
            '0ed38424f1c7a3d7e8c1784033ab37bd',
            '4bdf5a84f84ed8c7ae245157a5ac95ae',
            '5b426f48ee21da930bd80f4b415f3f90',
            '6d9b808f593dce7510a3d0873de16ec2',
            '4e8c4c5d9262190771786ca07edfaeea',
            '878f8132727bb91acaecae3a97a6db1f',
            '26d355397fe2b6b0b2b84d96dca2a76f',
            '3a72e072ad91e101ef9d18b84873931b',
            'e7bd2e2a348937f49b21c30a939fd03b',
            '40029213df7ab8ca9404557755ad2a70',
            'b6814f25b0e856373b5c007935685f30',
            '9993004546605694823fda3ba538574b',
            'aa4276d430b8fffd491a994b91037e43',
            '92fb35c9b3e589445e1875042e43ce33',
            '64660a4d18249610f21a76cef6a69648',
            'b8f062741401ef5eb1b72fe6f2de25e8',
            '2aeab316a904a278c01f23c6698d4922',
            '60cca934d7b98970ec196c09fa6d5068',
            'bd5fcd42ffdf6c6b6d4ab866b4d86afb',
            '45843eea698c9e83dfe12157b9919889',
            '466a39e07851da5503204dffbce13241',
            '7b6d5861c4d4b842441c76e8ac1a0e68',
            'ffd65ccdbde622b73a89494bbe91c6ae',
            '11549f256b74b415b4f573e2a3cfb2c6',
            'a64cec5c8a44291a914741ce93641474',
            '593540e3f4aad787f81c286bcdbdf254',
            '86cde0e8b12b36f6f1e45aa19ff3be66',
            '5b06615de37d1e858c72eaed79870ad2',
            '92edd8aeff66e6031f9bc83352c8da25',
            'a471b82de2914cca4335e3acaddbed47',
            '88180dc97b87d8187bdbe49b3ce2f3e6',
            'fc029fe7a875dc3ed9452b1df0703129',
            '56646fd22d71f625f898362b2e6f43eb',
            'dfac476770286f0a20a04743531f0567',
            'ab0ef2ca4955ed00537ff0b9f1ea556b',
            '37a26b1e9afdd338dc5c3dcde395e94c',
            '6ba7d4e9c7970c09dba23e43d682a9b5',
            'ee9dd0300d982ff734d212a607f797c0',
            '02fad6d3ce0910f6017f3001c337bb98',
            '8cb3778a21befba3dea36b7ca9b881da',
            '1e1c8d3341cecec37493df513b35e4a3',
            '87b88e0bc131029d5242a67528273bed',
            'c5e5255cceda6e40fe7c4d47a0dd395a',
            'af45e92a2aaa1bf6843ca97cee157aa2',
            '503958ebbef4ff4b915ac27045312b6b',
            '4f3bbc258844c988772698ae2ac70716',
            '1d81f4f89c26fa1734a3c53ee5ecc22b',
            '84b77daa39ba8a4d60daf8774b177845',
            '6fde6734aaa91edeaf2c6351fb530ef0',
            'bb09d10a8caae606d2fcd897b7ee45e2'
        ];

        return hashedIps.some(function (hashedIp) {
            return Insider.targetingModules.checkUserIp(hashedIp);
        });
    };

    self.blockApi = function () {
        Insider.addFreeStyle = function () {};
        Insider.initListeners = function () {};
        Insider.sendCartData = function () {};
        Insider.sendProductSalesStats = function () {};
        Insider.initializeHitAPI = function () {};
        Insider.loadPredictiveData = function () {};
        Insider.initWebPushOptIn = function () {};
        Insider.campaign.versus.populateVersusStorage = function () {};
        Insider.campaign.info.showCouponAssistant = function () {};
        Insider.initialized = true;
        Insider.triggerTestModule = function () {};
        Insider.campaign.architect.setSegments = function () {};
        Insider.campaign.architect.setChannelJoinStorage = function () {};
        Insider.showAllCampaigns = function () {};
        Insider.sendInitialLogs = function () {};
        Insider.storeSalesLogs = function () {};
        Insider.goalBuilder.addGoalTracking = function () {};
    };

    self.init();
})({});
/* OPT-106321 END */