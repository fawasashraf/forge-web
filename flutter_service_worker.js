'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"version.json": "26e8907506ae29450b3da09397f9ca3d",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/assets/content/decks/devops.json": "595dd03deb03feb76bbc2d91aa1bb3bc",
"assets/assets/content/decks/senior_eng.json": "61c7f14f6b1450004a4d4f410edfafe1",
"assets/assets/content/decks/rest.json": "7658fb3c1e9cf10735b1755fb2ab63dc",
"assets/assets/content/decks/flutter.json": "e5e71a2c8738a6318d3f04d920824d15",
"assets/assets/content/decks/testing.json": "e0d710725b237b95bcfb299c2aaece8e",
"assets/assets/content/decks/architecture.json": "577af7831a569a9c03779f776b461476",
"assets/assets/content/decks/dart.json": "b23f178cccb7597670c2031c2f1ee30f",
"assets/assets/content/decks/business.json": "55fb3c9c5954627c90867be01c1de54f",
"assets/assets/content/decks/python.json": "fe0d48d14215384de33d602e9e736a5e",
"assets/assets/content/decks/system_architecture.json": "03104eb1b0363424f38896e987000591",
"assets/assets/content/decks/logical.json": "f1d56e76b334cadaf022d033d0831c2d",
"assets/assets/content/decks/system_design.json": "2948e6fd0a7d75642b63c04d2557bdc4",
"assets/assets/content/decks/docker.json": "825a2c44b1e84be1f69adcc958ecf877",
"assets/assets/content/decks/tech_landscape.json": "a2c77ba927457bac307ad3601b936f6d",
"assets/assets/content/decks/cross_platform.json": "c23918211aff919e38701707c0df5dd7",
"assets/assets/content/decks/kubernetes.json": "c464c0a10aa17a2c2c70648194800c27",
"assets/assets/content/decks/ai_systems.json": "9f710eb71d113e85d32712901dab3cb3",
"assets/assets/content/decks/android.json": "50e4b66b69fb8538c539a4b6e5ca6d05",
"assets/assets/content/decks/security.json": "0dab96da463ece91d80270f0501a197a",
"assets/assets/content/decks/deployment.json": "edfaab8681c2018bf2e7a85dd6e354a3",
"assets/assets/content/decks/behavioral.json": "1a7a34f164bd866e88af23cb785312d7",
"assets/assets/content/decks/ios.json": "9a1f12552722356b80837f26ea7068b2",
"assets/assets/content/decks/grpc.json": "0ba6e77ea4f14777882d05f2c86e8688",
"assets/assets/content/decks/databases.json": "b130871ce7ec5efac60dc4b5a04d4a2e",
"assets/assets/content/decks/photography.json": "8fe4aba6a0947cfd19e46b2e392c8e0b",
"assets/assets/content/decks/kotlin.json": "156d791c0f90b13f7b1b342b83b2ffa1",
"assets/assets/content/decks/coding.json": "cbecd2e526bcbb77b24051f37fb0322f",
"assets/assets/content/decks/ai.json": "1d9eb49ee77b3adf26039478fe31e9aa",
"assets/assets/content/decks/hr.json": "86c689536980dc06a86317a4b1b4f057",
"assets/assets/content/decks/backend.json": "02d6e0da8658b38bdb505a72a1d2fa0c",
"assets/assets/content/decks/linux.json": "1fd9099d5e4edc8d4b97cd9df793bdcf",
"assets/assets/content/decks/cloud.json": "41872e137144e6a9876d72f3cd8b66e6",
"assets/assets/content/decks/go.json": "96bcd1d9c9ba3c89abe23bbf57e430ea",
"assets/assets/content/bug_hunt.json": "2a2a63f59b3b9eba1b28c6c13e273276",
"assets/assets/content/study_lab.json": "de9c6180ec6b1fe91e016bf30b083359",
"assets/assets/content/diagrams/senior_eng.json": "3e64c48983d148b3ed5d6ddd0316be29",
"assets/assets/content/diagrams/flutter.json": "9d40f4e9259b570750f209d8658f5dfc",
"assets/assets/content/diagrams/architecture.json": "0ee4fe3d39a50298cc59bdcbb12002f5",
"assets/assets/content/diagrams/python.json": "a6dba131c82152c355971e22ddf93f2d",
"assets/assets/content/diagrams/system_architecture.json": "8c97a8f7ea1074880f25b63b39d6e170",
"assets/assets/content/diagrams/docker.json": "0d73179f636abfb34b7f4b9017606ec8",
"assets/assets/content/diagrams/tech_landscape.json": "695b17fd72a8ca1c4a2579fc2de94406",
"assets/assets/content/diagrams/kubernetes.json": "beed97799a77641b872b60cb9b3ac772",
"assets/assets/content/diagrams/ai_systems.json": "51673b3b12524e0f6c8241fb754c92b4",
"assets/assets/content/diagrams/security.json": "b31bb369d7258ad51fab0906cc731d70",
"assets/assets/content/diagrams/deployment.json": "92a8e6c7336d0d3bcb4fa9f286ce0924",
"assets/assets/content/diagrams/databases.json": "2a903f62cc9dfdbafddbe812d0e69255",
"assets/assets/content/diagrams/kotlin.json": "89579623cc2ffe99111dd6d3db961d8e",
"assets/assets/content/diagrams/ai.json": "1eab1517a9076f46b6180033174a2e7c",
"assets/assets/content/diagrams/backend.json": "b53cd12123d72da7267e11ed81ec9424",
"assets/assets/content/diagrams/linux.json": "71d3f6890bee8a5ce34d6e29d2e5126a",
"assets/assets/content/diagrams/cloud.json": "3136c21982d67121c29ab3a8733f6454",
"assets/assets/content/diagrams/go.json": "c1b0dff3cb4dbeea952a581f1320a326",
"assets/assets/content/learn_list.json": "40621fd4006677ff733cdb28337ca6ec",
"assets/assets/branding/mark.png": "3a322e8d82f9a2513b4556f165518326",
"assets/assets/fonts/Gelasio.ttf": "7a8f27d9c6cda2703ce336776240eb52",
"assets/assets/fonts/Gelasio-Italic.ttf": "5496aa9430fe4f29c8e1dd5a60755353",
"assets/assets/fonts/Caveat.ttf": "ccf2f844ded8bfd50efbed532a60d068",
"assets/fonts/MaterialIcons-Regular.otf": "902892266126620d700e08961efa83aa",
"assets/AssetManifest.bin.json": "c26bcb361193645b47943ed7c3355def",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_local_notifications_web/web/notifications_service_worker.js": "087634de8a8c1c49d00bcd212bf7feb4",
"assets/FontManifest.json": "144aa0d730616e955801cad2733e5a61",
"assets/AssetManifest.bin": "8581feaf4a35564d93ed667c940c69a1",
"assets/NOTICES": "c8c7779c2ddded617fca6de478b2e2bc",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"main.dart.js": "dae16a05045c8fb5371793840e3ee6f2",
"index.html": "744a8c765f369e6b2be788bd0d4f5711",
"/": "744a8c765f369e6b2be788bd0d4f5711",
"icons/Icon-maskable-192.png": "ff840a026dc102d4ccc4236e8876279d",
"icons/apple-touch-icon.png": "c15ce2ba3244bda00fb5eddcc0ed99d5",
"icons/Icon-192.png": "766401d6df4b3813b39138f442a2ac13",
"icons/Icon-maskable-512.png": "d0bb2dfe5837c1512310390efaac2050",
"icons/Icon-512.png": "7b78db29bcf5f2c274e299ecc891d13b",
"favicon.png": "bfe3c4365541f2eb3cc1afb24dd20536",
"flutter_bootstrap.js": "9ae6d31577b760cd8336791000fcb962",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"manifest.json": "aab5c70a9b11f1474805516f134909a0",
"sqlite3.wasm": "d1a6f8a8ffcd9ea94c6e96689121f057"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
