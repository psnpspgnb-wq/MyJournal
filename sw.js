if (!self.define) {
    let e,
        a = {};
    const n = (n, s) => (
        (n = new URL(n + ".js", s).href),
        a[n] ||
        new Promise((a) => {
            if ("document" in self) {
                const e = document.createElement("script");
                e.src = n;
                e.onload = a;
                document.head.appendChild(e);
            } else {
                e = n;
                importScripts(n);
                a();
            }
        }).then(() => {
            let e = a[n];
            if (!e) throw new Error(`Module ${n} didn't register its module`);
            return e;
        })
    );
    self.define = (s, t) => {
        const i =
            e ||
            ("document" in self ? document.currentScript.src : "") ||
            location.href;
        if (a[i]) return;
        let c = {};
        const p = (e) => n(e, i);
        const r = { module: { uri: i }, exports: c, require: p };
        a[i] = Promise.all(s.map((e) => r[e] || p(e))).then((e) => (t(...e), c));
    };
}

define(["./workbox-f1770938"], function (wb) {
    "use strict";

    importScripts();
    self.skipWaiting();
    wb.clientsClaim();

    // Exported routes and assets are added to the precache by the build helper.
    wb.precacheAndRoute(
        [
        {
                "url": "/MyJournal/",
                "revision": "17ff7c801c8b1455e29431dceb3c70400a5232ef99677471a1fb9e264310ca94"
        },
        {
                "url": "/MyJournal/__next.__PAGE__.txt",
                "revision": "997476e9f3d2d619af4fe3767e799c8bd09f8002d199382478143dbd050e9ed6"
        },
        {
                "url": "/MyJournal/__next._full.txt",
                "revision": "1f1f545ef1340c539833fd7cb955b940775f609f23ed78183c4eae50943318fb"
        },
        {
                "url": "/MyJournal/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/__next._tree.txt",
                "revision": "01f7570964149a1a76ad4203c2ca150ffc0b7dccce16b4f05635e23c9f4c3994"
        },
        {
                "url": "/MyJournal/_next/static/-a5d30QK6gMjlmulKwe-C/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/-a5d30QK6gMjlmulKwe-C/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/-a5d30QK6gMjlmulKwe-C/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_next/static/3Ro5vqcqAuNq9-Ywi8MYQ/_buildManifest.js",
                "revision": "7c37d9df590148bccddfffe1e0fb02d7b5aaea46c426f709c0d380cfaae60464"
        },
        {
                "url": "/MyJournal/_next/static/3Ro5vqcqAuNq9-Ywi8MYQ/_ssgManifest.js",
                "revision": "a8d6ed7b26e429fd4f6c010cdd8366a3d40db2b735f06d9a7b9431f16af88eab"
        },
        {
                "url": "/MyJournal/_next/static/5YOB8ughrUcZwa5WXuN6g/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/5YOB8ughrUcZwa5WXuN6g/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/5YOB8ughrUcZwa5WXuN6g/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_next/static/Axsfetf9zPPuSaaNe4OtI/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/Axsfetf9zPPuSaaNe4OtI/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/Axsfetf9zPPuSaaNe4OtI/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_next/static/chunks/0ef9de036ea7ef4d.css",
                "revision": "f1b2770173f7b8ca5d7ed2130dfbb299c8e1b20823442810152ac59adde41fed"
        },
        {
                "url": "/MyJournal/_next/static/chunks/158-634e291d1e647c09.js",
                "revision": "7f6f9bd2f53b2268c2570d80a7730f346decfba231fe2d9c9f4b9f3935cedcba"
        },
        {
                "url": "/MyJournal/_next/static/chunks/1b87d025685d286d.js",
                "revision": "691e2e02701761cf61a98701002482b2777000e92063d02afcb0120f9edffe80"
        },
        {
                "url": "/MyJournal/_next/static/chunks/2035319673c56b70.js",
                "revision": "6e4ec186db6cb9f8cf45bd97bf52bcb56104209bbee25d69f294ecb0693343e3"
        },
        {
                "url": "/MyJournal/_next/static/chunks/2ba392be171ab97a.js",
                "revision": "71002b2ac039570578023cb4c81cbc3a76387e245bf3f5dd5b1f38eee3025af8"
        },
        {
                "url": "/MyJournal/_next/static/chunks/3347aed37f48d716.js",
                "revision": "b81e0cc1c72f1bd1110c4623740780541d658f8c3f15599e197a6ff135814b57"
        },
        {
                "url": "/MyJournal/_next/static/chunks/392e405fae8404d1.js",
                "revision": "be075858363409d8220d4b677c11bc0dfd29e57a9949c95a11246b8600329ab5"
        },
        {
                "url": "/MyJournal/_next/static/chunks/3a0a15f85594fa09.js",
                "revision": "be4d3d07f8e3e4e41c16d9782d5ac0f04e763d7a5e96937d2135dd352fd92155"
        },
        {
                "url": "/MyJournal/_next/static/chunks/3de1bc66b3957473.js",
                "revision": "e9af1f544553adc374d5ccb8860400ea1c5f09b59810507dc478cf49d880a123"
        },
        {
                "url": "/MyJournal/_next/static/chunks/4bd1b696-096d35a2bd1da3af.js",
                "revision": "ab5a4bae73499e3d3a59ca0fb53ccc1b0b1386bbf2cf17b4f4db498a07e8616a"
        },
        {
                "url": "/MyJournal/_next/static/chunks/500-5d45efbf86b8d36e.js",
                "revision": "2f3f42ed3cc937ef471c58144ceb68190c08d60d4b724167cb6d950d715381a5"
        },
        {
                "url": "/MyJournal/_next/static/chunks/514a51645827f114.js",
                "revision": "9af08e29cb427794f3779632e8ed29c88e470af4b1d2b2affd07f5cb73a4053f"
        },
        {
                "url": "/MyJournal/_next/static/chunks/520d9553479513a9.js",
                "revision": "ea5cc34da560a56b7f97b5e1f548ffd1c74fd64dac2ecdc3b1f98a9f364010d9"
        },
        {
                "url": "/MyJournal/_next/static/chunks/54151ca5f70cec80.js",
                "revision": "982c301890183d61b784875401178409adad995af6052b9f4539a9df43f37b41"
        },
        {
                "url": "/MyJournal/_next/static/chunks/579-8c3e54a72b48e641.js",
                "revision": "45cd143374b0b356e746522c6a9dd29aaf962f00c8c72d13f896e91997579d60"
        },
        {
                "url": "/MyJournal/_next/static/chunks/59f23496237d9dd8.js",
                "revision": "f5b3a5323258557aa665847d3504f4efcaff23b042b04f6cb35bebe80e343d92"
        },
        {
                "url": "/MyJournal/_next/static/chunks/687-f74ce70f34a888ff.js",
                "revision": "73161b325483062707022b39c5c6ce161eaf8ff457545c908e24b893e734b347"
        },
        {
                "url": "/MyJournal/_next/static/chunks/75b336e04dbad513.js",
                "revision": "34300bb9cbe1781daa728f36c424667315d6ff97219a70ec5942a61f8934f262"
        },
        {
                "url": "/MyJournal/_next/static/chunks/76c064224d953678.js",
                "revision": "6f8c4911131bbeafaafafec7bc781e4beb7eda6de02d9b08c3293206be981854"
        },
        {
                "url": "/MyJournal/_next/static/chunks/794-61af0022d6c8ef0a.js",
                "revision": "e91d9a0c683b2958191b351d4bc9c2dbe40ed79fff7bbcc1225fbd4b765143da"
        },
        {
                "url": "/MyJournal/_next/static/chunks/794-ad6fbc8f69e16354.js",
                "revision": "77998c5557d2a7bceb563d448c654c78073a48c8ec7a5f54fa059bf372f3d52b"
        },
        {
                "url": "/MyJournal/_next/static/chunks/899.1813981119fa1f8a.js",
                "revision": "08c45b21476719daeca4d27359f2ebb311acd28f77dcdc20ef644815c2442ca4"
        },
        {
                "url": "/MyJournal/_next/static/chunks/8eb11904a7e167f0.js",
                "revision": "bbbe3e3b7ae8ef99af18075024759f83c5ee031bcf10f2971f73f2974a6b2a6e"
        },
        {
                "url": "/MyJournal/_next/static/chunks/902-38be96d0d36a2d22.js",
                "revision": "6fd4917c1d6d52a455b0f444a7054db038251471acf658d7b1be220420dc91f8"
        },
        {
                "url": "/MyJournal/_next/static/chunks/959-786075a3c1cc0144.js",
                "revision": "42b54bb7273ac63c57701643991e6a37de60ccbd777cece6f053733c7042170d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/95fc7d1a51582488.js",
                "revision": "a03f9b95d014a6acf2b44033f5432b0b25129bf1fea22f4a0ebf9209efe95e9e"
        },
        {
                "url": "/MyJournal/_next/static/chunks/966.1775eb621d8d3e09.js",
                "revision": "4e64e06b8deba77cbbf9487c6d48373939b8a99f235a67a4f71a6b45ad68b055"
        },
        {
                "url": "/MyJournal/_next/static/chunks/a18091ee13f19736.css",
                "revision": "e40db77834abe2b206137cb29be56f93173e1746f2dd45621bc3fa3a8f81f1ef"
        },
        {
                "url": "/MyJournal/_next/static/chunks/a2dfb6fc5208ab9b.js",
                "revision": "3374a9452c19ea4b2737da2509d308a4a94f9a17d51314310f9225c90e655758"
        },
        {
                "url": "/MyJournal/_next/static/chunks/a6dad97d9634a72d.js",
                "revision": "0973c1d64c88adc8e3c950410cb58b288f72118d5965b78049438deb8f2f9683"
        },
        {
                "url": "/MyJournal/_next/static/chunks/ace12fb95f08ad2d.js",
                "revision": "d133c8361b6ac3e8ce0ecdb1a2be5194e369886cb9c49a2d77e4e26a8eed9540"
        },
        {
                "url": "/MyJournal/_next/static/chunks/aee1312a27951e6f.js",
                "revision": "ff44c8116da2791e2fada72fff80275414b93677d89b02e38aa274de48782c60"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/_global-error/page-aba28f88d5781771.js",
                "revision": "6b4abe1e19f23770e1f23db931aa4456b149b505e1e8c9c8dfe647b2de4fdd4d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/_not-found/page-58ea0a26b27bed91.js",
                "revision": "c88f42f8a0d22fd8bb8354f4c66e8f92800b39216ee93ad517ec9fac443eac7c"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/analysis/page-2fea556fc13a69bb.js",
                "revision": "013723d6fdc260bf14e234b2660edfd7510cba5bccf12e84b21b4bf654ea3f9e"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/analysis/page-3efc264fe2ca850d.js",
                "revision": "9c62a47814c61c0b72232b25b894f03b4f0d5e7c3d1caf3013a0b12c5164c0ba"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/edit/%5Bdate%5D/page-6aabb48e8967aa77.js",
                "revision": "cde7093573b3c93ac28e9cba8102161355933919322fd706b9644502fa771d17"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/edit/page-488445612580f8f0.js",
                "revision": "d5ff64f46c2579e1e645159fdcb35035bd22eebf45470fc0367075fe575f746b"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/history/page-697c188593f8cd7b.js",
                "revision": "fb00e17fc9d72847de03daec7d4d900a79c065b2b536d8c1d363631d3058692c"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/history/page-ac66c634f46cb6ad.js",
                "revision": "e1784c3848a4321d25c6062df480e9613c0d6bb79ae47ef87eafac61003be21b"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/layout-1f79f0505aa2cfd8.js",
                "revision": "f07f40781bf254a381f8d1b9cf7f82a9cdca9af08eb553a92fdbd6368bc910b8"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/layout-6d58389e605735e8.js",
                "revision": "2edd24e23bce5f038c29967465ea564ffe57f5731732b75854dbb08731ebecec"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/page-04982f6ddd23b9bf.js",
                "revision": "31b9dda25402bc0963e28298a06bcb81c0460df393520dbf9a00b84b6a019cd4"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/page-5ea3b1063e79fd1c.js",
                "revision": "bb19fbbf26b5bdadbc38336359cea735daf807f655540722967389331b78cc09"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/settings/page-9a1265bdb6ed25cd.js",
                "revision": "b725bf29248cc83753c93e9093267f1f6101c7b60eba69d285345a7943c48a41"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/settings/page-cccd61dfec81b964.js",
                "revision": "0c481cecc3c90a4462c65be0d2c03a7716ccbeed042a576494f4590dd9c7c2d9"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/write/page-0711f4d967a4e1d1.js",
                "revision": "2258321689a1500a16b77eb86cd9336ed3f883f613ff0a9e3cc6a50399f50aea"
        },
        {
                "url": "/MyJournal/_next/static/chunks/app/write/page-945a61ecf2f6e016.js",
                "revision": "09454557f76d2e12726065b56d53ab63f3de05373c7a73a43e8ae999cc81499b"
        },
        {
                "url": "/MyJournal/_next/static/chunks/beaca7c56f785e42.js",
                "revision": "c72d22c4db7991044a76a060dd4e940b25f48f0321570935e984bb9ac32419ca"
        },
        {
                "url": "/MyJournal/_next/static/chunks/c24635285a491232.css",
                "revision": "341932fa3e3439ded47bfeb9484c19408d39f72dde675667547e53559f9dde80"
        },
        {
                "url": "/MyJournal/_next/static/chunks/d6658620ccd3592e.js",
                "revision": "956afeee68247068c72cc61f249581e01ca535c36d6af7a33585dd661f5eb725"
        },
        {
                "url": "/MyJournal/_next/static/chunks/d7d1e1473dc96ffc.js",
                "revision": "adf004019ba49fee36afdc18a6713b95993a895022c7d2dc87142853dbe5ed68"
        },
        {
                "url": "/MyJournal/_next/static/chunks/e2e32b0f0cb928aa.css",
                "revision": "9a1cb392342612b81ea5f3557878740bb0d48b97bddd7b821cb262b8af59b8af"
        },
        {
                "url": "/MyJournal/_next/static/chunks/e77da63bccc3c8b7.js",
                "revision": "5eb80da5e085f36eb20dbd4830451fab5803131811cb43640958fbf22484d8bb"
        },
        {
                "url": "/MyJournal/_next/static/chunks/f039d38816195553.js",
                "revision": "8f699420657a2511627e48a847a51f42b057e35c6f351ca9e1d2627e0f9607e7"
        },
        {
                "url": "/MyJournal/_next/static/chunks/f2f58a7e93290fbb.js",
                "revision": "3ac39d9680be8f072f8dc0e5e316d4e1c455efe5cdd7e9215b74c570915a7b62"
        },
        {
                "url": "/MyJournal/_next/static/chunks/f9dc326d2038eda0.js",
                "revision": "5677916335b253bf1e37a7aa3acb97b0fb128e0a3051ffd73d32a75a6e09e686"
        },
        {
                "url": "/MyJournal/_next/static/chunks/ff1a16fafef87110.js",
                "revision": "e9786b1305894e4119bb9811a816dac9cf576755596dd989ee15b455749fc35e"
        },
        {
                "url": "/MyJournal/_next/static/chunks/framework-75892d61b920805f.js",
                "revision": "b0720fcbedc1492121cb17507e6cbc807c5d943fca3ed516aa69c2d7164d2a9c"
        },
        {
                "url": "/MyJournal/_next/static/chunks/main-0bfb4e84b0c2e697.js",
                "revision": "7d1d7c5c2085d3172d8f2e931f71ed93d4c38b1d73f9c06cf3cb50e664371cd8"
        },
        {
                "url": "/MyJournal/_next/static/chunks/main-a4719f182d4bd366.js",
                "revision": "0423dc86cdd05f80e993a09cf17a6bd1f2a63187fdee006116582635e76fc872"
        },
        {
                "url": "/MyJournal/_next/static/chunks/main-app-94080e6ebf79dd45.js",
                "revision": "97b3077625d110ef6fae0356f07b55aa8ed650763292b9ad2ea14ce53cadd11f"
        },
        {
                "url": "/MyJournal/_next/static/chunks/main-da2de72b07e48428.js",
                "revision": "ad6f85c7ca3b52355753a4c749fabf984ce9c4963108fbbc3a0c8b90e108594b"
        },
        {
                "url": "/MyJournal/_next/static/chunks/next/dist/client/components/builtin/app-error-aba28f88d5781771.js",
                "revision": "6b4abe1e19f23770e1f23db931aa4456b149b505e1e8c9c8dfe647b2de4fdd4d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/next/dist/client/components/builtin/forbidden-aba28f88d5781771.js",
                "revision": "6b4abe1e19f23770e1f23db931aa4456b149b505e1e8c9c8dfe647b2de4fdd4d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/next/dist/client/components/builtin/global-error-88f3b62b07f9d875.js",
                "revision": "812bce2dc9d605407420aeddd763ecce827ddea5de730d882cc85b88b2e2ec28"
        },
        {
                "url": "/MyJournal/_next/static/chunks/next/dist/client/components/builtin/not-found-aba28f88d5781771.js",
                "revision": "6b4abe1e19f23770e1f23db931aa4456b149b505e1e8c9c8dfe647b2de4fdd4d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/next/dist/client/components/builtin/unauthorized-aba28f88d5781771.js",
                "revision": "6b4abe1e19f23770e1f23db931aa4456b149b505e1e8c9c8dfe647b2de4fdd4d"
        },
        {
                "url": "/MyJournal/_next/static/chunks/polyfills-42372ed130431b0a.js",
                "revision": "0973c1d64c88adc8e3c950410cb58b288f72118d5965b78049438deb8f2f9683"
        },
        {
                "url": "/MyJournal/_next/static/chunks/turbopack-579c1505113b59f4.js",
                "revision": "577707a9b9d7ecd121c43469e9ef66be243dc597563f95eef57124d4bfd00ffb"
        },
        {
                "url": "/MyJournal/_next/static/chunks/webpack-015613796ddaad05.js",
                "revision": "c421c431c01f19c9602842b126dda35bcd51a40c8e6cd4cf00256ebb7bebed69"
        },
        {
                "url": "/MyJournal/_next/static/css/35da8d9bc7cfd976.css",
                "revision": "63a9d84db9c1cb846016dff0f6d5c98cb90a78fdcb04db1cb55b9ddad20d5f26"
        },
        {
                "url": "/MyJournal/_next/static/css/96740d1d7c6fe4d5.css",
                "revision": "c317482600e3f34aa9398b910632582456c7760e0546d655db8900f65f6700de"
        },
        {
                "url": "/MyJournal/_next/static/czdHUjSuT-ZQPyFTLiwq-/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/czdHUjSuT-ZQPyFTLiwq-/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/czdHUjSuT-ZQPyFTLiwq-/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_next/static/fcNybt73Fx18AncZiJBf_/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/fcNybt73Fx18AncZiJBf_/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/fcNybt73Fx18AncZiJBf_/_ssgManifest.js",
                "revision": "a8d6ed7b26e429fd4f6c010cdd8366a3d40db2b735f06d9a7b9431f16af88eab"
        },
        {
                "url": "/MyJournal/_next/static/goXxPbgQYYuYDrkHuTD73/_buildManifest.js",
                "revision": "3d34f1f297b8027b683a3d5d97fa0922bf18091fcfc6acdc9bdb7a6593b31d22"
        },
        {
                "url": "/MyJournal/_next/static/goXxPbgQYYuYDrkHuTD73/_ssgManifest.js",
                "revision": "a8d6ed7b26e429fd4f6c010cdd8366a3d40db2b735f06d9a7b9431f16af88eab"
        },
        {
                "url": "/MyJournal/_next/static/media/19cfc7226ec3afaa-s.woff2",
                "revision": "46dd4cdca58c26ae87cc6927657bf83b2e8abfc39ffd0ab176e301a8d28d22bf"
        },
        {
                "url": "/MyJournal/_next/static/media/1bffadaabf893a1e-s.7cd81963.woff2",
                "revision": "a28eb6d3ccb534ae0c94ca999371df024aab60b08c3c8a5720ee9e32fa0faaa2"
        },
        {
                "url": "/MyJournal/_next/static/media/21350d82a1f187e9-s.woff2",
                "revision": "aebf2ab4a4ce6810d73c1ac7be7cafb4e5ec4cee2d6db5fb3e09691747ec4bd6"
        },
        {
                "url": "/MyJournal/_next/static/media/2bbe8d2671613f1f-s.76dcb0b2.woff2",
                "revision": "8db00ff46c67b22cda8bed865acf7077651cac8d2841d5b40980556b48961931"
        },
        {
                "url": "/MyJournal/_next/static/media/2c55a0e60120577a-s.2a48534a.woff2",
                "revision": "fccca918fea40089dacadc7045861314d1a6bc91f1f323cc1eeb22ebcdb321b5"
        },
        {
                "url": "/MyJournal/_next/static/media/5476f68d60460930-s.c995e352.woff2",
                "revision": "46dd4cdca58c26ae87cc6927657bf83b2e8abfc39ffd0ab176e301a8d28d22bf"
        },
        {
                "url": "/MyJournal/_next/static/media/83afe278b6a6bb3c-s.p.3a6ba036.woff2",
                "revision": "c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4"
        },
        {
                "url": "/MyJournal/_next/static/media/8e9860b6e62d6359-s.woff2",
                "revision": "a28eb6d3ccb534ae0c94ca999371df024aab60b08c3c8a5720ee9e32fa0faaa2"
        },
        {
                "url": "/MyJournal/_next/static/media/9c72aa0f40e4eef8-s.18a48cbc.woff2",
                "revision": "aebf2ab4a4ce6810d73c1ac7be7cafb4e5ec4cee2d6db5fb3e09691747ec4bd6"
        },
        {
                "url": "/MyJournal/_next/static/media/ad66f9afd8947f86-s.7a40eb73.woff2",
                "revision": "a2e2c783ca6f9c20486e81e72a279203e86730bbf8f01ff6a5ee9dbd09e1c271"
        },
        {
                "url": "/MyJournal/_next/static/media/ba9851c3c22cd980-s.woff2",
                "revision": "fccca918fea40089dacadc7045861314d1a6bc91f1f323cc1eeb22ebcdb321b5"
        },
        {
                "url": "/MyJournal/_next/static/media/c5fe6dc8356a8c31-s.woff2",
                "revision": "a2e2c783ca6f9c20486e81e72a279203e86730bbf8f01ff6a5ee9dbd09e1c271"
        },
        {
                "url": "/MyJournal/_next/static/media/df0a9ae256c0569c-s.woff2",
                "revision": "8db00ff46c67b22cda8bed865acf7077651cac8d2841d5b40980556b48961931"
        },
        {
                "url": "/MyJournal/_next/static/media/e4af272ccee01ff0-s.p.woff2",
                "revision": "c940764593d0fe5d596be327ca7558855e018039fb78509aa21921fd3644c3e4"
        },
        {
                "url": "/MyJournal/_next/static/media/favicon.0b3bf435.ico",
                "revision": "2b8ad2d33455a8f736fc3a8ebf8f0bdea8848ad4c0db48a2833bd0f9cd775932"
        },
        {
                "url": "/MyJournal/_next/static/UAE4RMFfym-rQnTjlEU6v/_buildManifest.js",
                "revision": "9476e0afd3f9da68a64e6ec58631191fd3eaca62c9f5a377e7517fe9a89e59ea"
        },
        {
                "url": "/MyJournal/_next/static/UAE4RMFfym-rQnTjlEU6v/_clientMiddlewareManifest.json",
                "revision": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
        },
        {
                "url": "/MyJournal/_next/static/UAE4RMFfym-rQnTjlEU6v/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_next/static/VUAqKqoXrRx-m2eiGr6V_/_buildManifest.js",
                "revision": "18c3126de16202a0e3bd6e79dab99e7eb5313fd1271a0e3a74e08b0ed1892dd8"
        },
        {
                "url": "/MyJournal/_next/static/VUAqKqoXrRx-m2eiGr6V_/_ssgManifest.js",
                "revision": "678f6ce2cb80b1fe72fc67e7412be6e2ab6ada083111b64f7c40d35e3cba5e00"
        },
        {
                "url": "/MyJournal/_not-found.txt",
                "revision": "d73d05263d332151fcf30e871c3f82c4ccfdb9d03f528579336ec1d7a5bf83ac"
        },
        {
                "url": "/MyJournal/_not-found/__next._full.txt",
                "revision": "889095c3a3c2a11fed138d025d5b34dff9125db83aafc2c74e38190ac71f17b3"
        },
        {
                "url": "/MyJournal/_not-found/__next._head.txt",
                "revision": "47b3427eba4c63f15f2b4b33bac32f41da35b8ac805fa05085335dd424086312"
        },
        {
                "url": "/MyJournal/_not-found/__next._index.txt",
                "revision": "e96d5c4ac616818517e20d491e0b51b0f4cbd3fc8a38e34b66d45dfe92e89a89"
        },
        {
                "url": "/MyJournal/_not-found/__next._not-found.txt",
                "revision": "aa391eaca4d4c8b9bb8457694052d915963dcfebf9e4f3b2050dd8bf71d99afa"
        },
        {
                "url": "/MyJournal/_not-found/__next._not-found/__PAGE__.txt",
                "revision": "8eec645af446d15cb7e61555f5642f85347012b4cc4caff529e3d70cc478607b"
        },
        {
                "url": "/MyJournal/_not-found/__next._tree.txt",
                "revision": "2b3facc5ad4c5efeb7e19e48a8b892f94ecf93b3199ab73aaf8cb7035fa7dd3d"
        },
        {
                "url": "/MyJournal/_not-found/index.txt",
                "revision": "889095c3a3c2a11fed138d025d5b34dff9125db83aafc2c74e38190ac71f17b3"
        },
        {
                "url": "/MyJournal/analysis.txt",
                "revision": "efa79a7f1736747704242105eeec1617f22bc26a835259ea6609c6853103a502"
        },
        {
                "url": "/MyJournal/analysis/",
                "revision": "a41dde41d47910443ebe5ee306b33fb8361766d1e6636104609ee3bdf43c5984"
        },
        {
                "url": "/MyJournal/analysis/__next._full.txt",
                "revision": "0d04bf070ed276b85526f5c9140728ac889676f451109ef70805c9cfd61bb570"
        },
        {
                "url": "/MyJournal/analysis/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/analysis/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/analysis/__next._tree.txt",
                "revision": "36719f65d0e6f56659b068a82fce7834d3d17f07cf2f5c4c0f0e9621d18971fd"
        },
        {
                "url": "/MyJournal/analysis/__next.analysis.txt",
                "revision": "640d487de189aae1acd6b68eb4842295c112712bbda3a2609c0167a8c6a32527"
        },
        {
                "url": "/MyJournal/analysis/__next.analysis/__PAGE__.txt",
                "revision": "0e0e85770f3e7a70f71af1e7f24c85230984e6b06042c0be48fdbccd8da43141"
        },
        {
                "url": "/MyJournal/analysis/index.txt",
                "revision": "0d04bf070ed276b85526f5c9140728ac889676f451109ef70805c9cfd61bb570"
        },
        {
                "url": "/MyJournal/edit/",
                "revision": "e6b83deb0989e54abf6d44eec3dfa251ad417383a251bf631b3933149ff09d02"
        },
        {
                "url": "/MyJournal/edit/__next._full.txt",
                "revision": "7d4eac2169d6705b11c4df9904a73ddbd5d30ed89ef0c3836081224abad35b28"
        },
        {
                "url": "/MyJournal/edit/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/edit/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/edit/__next._tree.txt",
                "revision": "f470052b36886bc67895d5e3f1098224f8636ab42afe5a3a92b2b72ec73a7f64"
        },
        {
                "url": "/MyJournal/edit/__next.edit.txt",
                "revision": "640d487de189aae1acd6b68eb4842295c112712bbda3a2609c0167a8c6a32527"
        },
        {
                "url": "/MyJournal/edit/__next.edit/__PAGE__.txt",
                "revision": "be70bae84924fd4b1a9a83d9e41743ea4562f6c5514913d3b607bed57a541d93"
        },
        {
                "url": "/MyJournal/edit/2026-03-08.txt",
                "revision": "7471c0cc72d1a44ce695184c8a68296f87e290a7193e6c8241d86b65fbbe98e7"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/",
                "revision": "e4cc4502d4f540f322bfc38adf3b63953c36033e9bfe9b91e22f9b2583cfe281"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next._full.txt",
                "revision": "58faacd4d413dd6f671d26b0081a3061dfcedaf5944bac7fa35871e9902e2402"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next._head.txt",
                "revision": "16cb47ca70e16a77fbf799fa5c29c4e4bf3b90c29544dcf9120ade96ef5a64cd"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next._index.txt",
                "revision": "543df7050d9ca93439031ba11f97b9fbdfea57dc93eb40478fa25debb1d0ac33"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next._tree.txt",
                "revision": "e19df0147264a90b0dc8553f35aa8b189dca30123c73721a7f7522cbed5beb2d"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next.edit.txt",
                "revision": "b7f45a1661a22b8776956768aadfb9ba3dda0a3e1dd32519752a6f94a3159e74"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next.edit/%24d%24date.txt",
                "revision": "b7f45a1661a22b8776956768aadfb9ba3dda0a3e1dd32519752a6f94a3159e74"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/__next.edit/%24d%24date/__PAGE__.txt",
                "revision": "7fe33071f0b964efa558342d39dcd116632050d88fbb3ba2860fb2af88596111"
        },
        {
                "url": "/MyJournal/edit/2026-03-08/index.txt",
                "revision": "58faacd4d413dd6f671d26b0081a3061dfcedaf5944bac7fa35871e9902e2402"
        },
        {
                "url": "/MyJournal/edit/index.txt",
                "revision": "7d4eac2169d6705b11c4df9904a73ddbd5d30ed89ef0c3836081224abad35b28"
        },
        {
                "url": "/MyJournal/favicon.ico",
                "revision": "2b8ad2d33455a8f736fc3a8ebf8f0bdea8848ad4c0db48a2833bd0f9cd775932"
        },
        {
                "url": "/MyJournal/file.svg",
                "revision": "2b67812c325c199a02536cdbeea0c593a72f707d323b72ee3e08dbab06753bd4"
        },
        {
                "url": "/MyJournal/globe.svg",
                "revision": "b614b9bf183925957661ac851498fe1d8029fd43a62fbfed86f9e2624a57e7cf"
        },
        {
                "url": "/MyJournal/history.txt",
                "revision": "88f7281aa6a0523f0f4f40494e39f959a42a06d5b06abba669df6929f444407f"
        },
        {
                "url": "/MyJournal/history/",
                "revision": "45a364e0f15f338886cd32b2c2c03d3eecf5bd5e153d1388ac51379348e5bee0"
        },
        {
                "url": "/MyJournal/history/__next._full.txt",
                "revision": "41a3e2169f3c7f347f5728cdbb0559c0f53e1ef716548d2153ac4fa74b893cf4"
        },
        {
                "url": "/MyJournal/history/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/history/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/history/__next._tree.txt",
                "revision": "5c0fdc81e6f0aa79f4b454f84caa8dfb91c49f6968c0271a9aa9fb73aee55a01"
        },
        {
                "url": "/MyJournal/history/__next.history.txt",
                "revision": "640d487de189aae1acd6b68eb4842295c112712bbda3a2609c0167a8c6a32527"
        },
        {
                "url": "/MyJournal/history/__next.history/__PAGE__.txt",
                "revision": "f53f1152bf013eb62f344dd8908bd43ce497f9fc91da3711156f208d7f61e16d"
        },
        {
                "url": "/MyJournal/history/index.txt",
                "revision": "41a3e2169f3c7f347f5728cdbb0559c0f53e1ef716548d2153ac4fa74b893cf4"
        },
        {
                "url": "/MyJournal/icon-192.png",
                "revision": "5e2d1177a8046b39649fff75b0e9ea3774ad4f832ad90687f68d0f424fcd7cac"
        },
        {
                "url": "/MyJournal/icon-512.png",
                "revision": "10e68b41fc66a1cfd9af0fa54b3db74352f67f5a202f887c72d2dfd0a40b2c59"
        },
        {
                "url": "/MyJournal/icons/.keep",
                "revision": "01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b"
        },
        {
                "url": "/MyJournal/icons/emotion-circle.svg",
                "revision": "bf329877cfdc802d9c3e1c80886598471d48bef8ac1102e4129b6e5c0798fdb3"
        },
        {
                "url": "/MyJournal/index.txt",
                "revision": "1f1f545ef1340c539833fd7cb955b940775f609f23ed78183c4eae50943318fb"
        },
        {
                "url": "/MyJournal/manifest.json",
                "revision": "7da8bd10902ad71c05c0835c489be5245c6bda1c97928245ef73c58661f9dd5e"
        },
        {
                "url": "/MyJournal/next.svg",
                "revision": "55995dfad6ecb4945a1e856ddca03c5e16aa5bf13fd21b4df6a74ae79357bcfc"
        },
        {
                "url": "/MyJournal/settings.txt",
                "revision": "d91c7ba9fe8572567f305f9226490ec72e51b3470f3d71251af023e6641a2d4d"
        },
        {
                "url": "/MyJournal/settings/",
                "revision": "c0af9c38959f0a09498ee1ef07c5c0f904442b35e70bee82f71d10ea2f5358dd"
        },
        {
                "url": "/MyJournal/settings/__next._full.txt",
                "revision": "43a27d1742b5daedfc3f8d3e6a2340f3e29b416cbdd2919dd323eb65218ed9b7"
        },
        {
                "url": "/MyJournal/settings/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/settings/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/settings/__next._tree.txt",
                "revision": "482190e5c9f2a51e9b5886e8249403969c656e6c8584ee6bba26a0e3e04befba"
        },
        {
                "url": "/MyJournal/settings/__next.settings.txt",
                "revision": "640d487de189aae1acd6b68eb4842295c112712bbda3a2609c0167a8c6a32527"
        },
        {
                "url": "/MyJournal/settings/__next.settings/__PAGE__.txt",
                "revision": "92993e9b41a3a57c14bbe6f862e4a001d93cfcd08ccb43739d6391347a8c5f9b"
        },
        {
                "url": "/MyJournal/settings/index.txt",
                "revision": "43a27d1742b5daedfc3f8d3e6a2340f3e29b416cbdd2919dd323eb65218ed9b7"
        },
        {
                "url": "/MyJournal/vercel.svg",
                "revision": "f081337b2fee635b455b63275406a3e7f39d6a014e25ad90dab5a67e62a12ac4"
        },
        {
                "url": "/MyJournal/web-app-manifest-192x192-1.png",
                "revision": "95a96e36072976f28293a46e63a5eb1b96add10a6f560a013b39eac179fa5e48"
        },
        {
                "url": "/MyJournal/web-app-manifest-192x192.png",
                "revision": "fb4366842973f5c6d30a71fec942568180c6fb8c859abb4f86006a3112d606a3"
        },
        {
                "url": "/MyJournal/window.svg",
                "revision": "644768c4aaeb4767bce293344eeb0c125fb804a94d801440424072202d85e3a1"
        },
        {
                "url": "/MyJournal/write.txt",
                "revision": "c430f5064948208540ba4d971d0f17cd44c713c8b65e0176727e0730981c2f86"
        },
        {
                "url": "/MyJournal/write/",
                "revision": "40060e4741dbefd4b8de2317a59160cceced81216d841e2ce1eb7c538aad080e"
        },
        {
                "url": "/MyJournal/write/__next._full.txt",
                "revision": "6c96944bbab712c3ae5e4210af6fc7d7eb66184c1cb6cc5e471b9971d6075d5b"
        },
        {
                "url": "/MyJournal/write/__next._head.txt",
                "revision": "77b9b4c941ba9d57d1e4e1afbb81f1fd9cd17e68406e14298d5b3edf22b8648a"
        },
        {
                "url": "/MyJournal/write/__next._index.txt",
                "revision": "8403e05487021f27a04de31e749705dbe671c8a0507bb61bd6b3fb14523028ff"
        },
        {
                "url": "/MyJournal/write/__next._tree.txt",
                "revision": "88c24f4520b8c7ab257b24ffa123a7aa496e1399def64a68e74162ca62080dd8"
        },
        {
                "url": "/MyJournal/write/__next.write.txt",
                "revision": "640d487de189aae1acd6b68eb4842295c112712bbda3a2609c0167a8c6a32527"
        },
        {
                "url": "/MyJournal/write/__next.write/__PAGE__.txt",
                "revision": "b275376c431c8dd8bda11e23f03b909e3f55d33068ba16ea696641a73f495139"
        },
        {
                "url": "/MyJournal/write/index.txt",
                "revision": "6c96944bbab712c3ae5e4210af6fc7d7eb66184c1cb6cc5e471b9971d6075d5b"
        }
],
        { ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^date$/] }
    );

    wb.cleanupOutdatedCaches();

    // Cache the app entry point for repeat launches.
    wb.registerRoute(
        "/MyJournal/",
        new wb.CacheFirst({
            cacheName: "start-url",
            plugins: [
                {
                    cacheWillUpdate: async ({ response }) => {
                        if (response && response.type === "opaqueredirect") {
                            return new Response(response.body, {
                                status: 200,
                                statusText: "OK",
                                headers: response.headers,
                            });
                        }
                        return response;
                    },
                },
            ],
        }),
        "GET"
    );

    // =============================================
    // Google Fonts（外部フォント）
    // =============================================
    wb.registerRoute(
        /^https:\/\/fonts\.(?:gstatic)\.com\/.*/i,
        new wb.CacheFirst({
            cacheName: "google-fonts-webfonts",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 31536000 })],
        }),
        "GET"
    );

    wb.registerRoute(
        /^https:\/\/fonts\.(?:googleapis)\.com\/.*/i,
        new wb.StaleWhileRevalidate({
            cacheName: "google-fonts-stylesheets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 })],
        }),
        "GET"
    );

    // =============================================
    // フォントファイル
    // =============================================
    wb.registerRoute(
        /\.(?:eot|otf|ttc|ttf|woff|woff2|font\.css)$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "static-font-assets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 4, maxAgeSeconds: 604800 })],
        }),
        "GET"
    );

    // =============================================
    // 画像ファイル
    // =============================================
    wb.registerRoute(
        /\.(?:jpg|jpeg|gif|png|svg|ico|webp)$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "static-image-assets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 2592000 })],
        }),
        "GET"
    );

    // =============================================
    // Next.js 静的JSアセット（_next/static）
    // =============================================
    wb.registerRoute(
        /\/_next\/static.+\.js$/i,
        new wb.CacheFirst({
            cacheName: "next-static-js-assets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // Next.js 最適化画像
    // =============================================
    wb.registerRoute(
        /\/_next\/image\?url=.+$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "next-image",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // 音声・動画ファイル
    // =============================================
    wb.registerRoute(
        /\.(?:mp3|wav|ogg)$/i,
        new wb.CacheFirst({
            cacheName: "static-audio-assets",
            plugins: [
                new wb.RangeRequestsPlugin(),
                new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
            ],
        }),
        "GET"
    );

    wb.registerRoute(
        /\.(?:mp4|webm)$/i,
        new wb.CacheFirst({
            cacheName: "static-video-assets",
            plugins: [
                new wb.RangeRequestsPlugin(),
                new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 }),
            ],
        }),
        "GET"
    );

    // =============================================
    // JSファイル（一般）
    // =============================================
    wb.registerRoute(
        /\.(?:js)$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "static-js-assets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 48, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // CSSファイル
    // =============================================
    wb.registerRoute(
        /\.(?:css|less)$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "static-style-assets",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // Next.js データ（JSON）
    // =============================================
    wb.registerRoute(
        /\/_next\/data\/.+\/.+\.json$/i,
        new wb.StaleWhileRevalidate({
            cacheName: "next-data",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // その他のデータファイル
    // =============================================
    wb.registerRoute(
        /\.(?:json|xml|csv)$/i,
        new wb.NetworkFirst({
            cacheName: "static-data-assets",
            networkTimeoutSeconds: 10,
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // API ルート
    // =============================================
    wb.registerRoute(
        ({ sameOrigin, url: { pathname } }) =>
            !(!sameOrigin || pathname.startsWith("/api/auth/callback") || !pathname.startsWith("/api/")),
        new wb.NetworkFirst({
            cacheName: "apis",
            networkTimeoutSeconds: 10,
            plugins: [new wb.ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // RSC プリフェッチ
    // =============================================
    wb.registerRoute(
        ({ request, url: { pathname }, sameOrigin }) =>
            request.headers.get("RSC") === "1" &&
            request.headers.get("Next-Router-Prefetch") === "1" &&
            sameOrigin &&
            !pathname.startsWith("/api/"),
        new wb.NetworkFirst({
            cacheName: "pages-rsc-prefetch",
            networkTimeoutSeconds: 10,
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // RSC リクエスト
    // =============================================
    wb.registerRoute(
        ({ request, url: { pathname }, sameOrigin }) =>
            request.headers.get("RSC") === "1" &&
            sameOrigin &&
            !pathname.startsWith("/api/"),
        new wb.NetworkFirst({
            cacheName: "pages-rsc",
            networkTimeoutSeconds: 10,
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // ページルート: CacheFirst
    // オフライン時もキャッシュからページを返す
    // =============================================
    wb.registerRoute(
        ({ url: { pathname }, sameOrigin }) =>
            sameOrigin && !pathname.startsWith("/api/"),
        new wb.CacheFirst({
            cacheName: "pages",
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 86400 })],
        }),
        "GET"
    );

    // =============================================
    // クロスオリジン（外部リクエスト）
    // =============================================
    wb.registerRoute(
        ({ sameOrigin }) => !sameOrigin,
        new wb.NetworkFirst({
            cacheName: "cross-origin",
            networkTimeoutSeconds: 10,
            plugins: [new wb.ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: 3600 })],
        }),
        "GET"
    );
});