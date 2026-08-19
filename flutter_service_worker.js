'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "87286d4b93e890fad29ca3eb9eae111f",
"version.json": "ee388b87664bbcb0d50377a57a5765d3",
"index.html": "62a69c58dae4a5c011c1de66be449b45",
"/": "62a69c58dae4a5c011c1de66be449b45",
"main.dart.js": "114585e92fe66f1b5d8864922ee351d7",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "3168d288670d37c90876d3e6edc8c967",
"assets/AssetManifest.json": "7ec3370625b39d369f95efd6ea798fd4",
"assets/NOTICES": "06697e40cbb27fe2fcd83f97cd2371fc",
"assets/FontManifest.json": "d7e7cdd73b96d9d664a389653c8915be",
"assets/AssetManifest.bin.json": "f3bbd86bcbb9a2513bd57349b3722360",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "033dda03b52689293e6b07254da0411f",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "3984bfdb6a4c77e769b462fc24dd5c7f",
"assets/fonts/MaterialIcons-Regular.otf": "88023b3f2089fe457a4902aab03f527a",
"assets/assets/images/shoulderpress.jpg": "b60ad03688cfed5516169816345ed345",
"assets/assets/images/weight_scale.png": "a9a855a778d04eec8d3b4324acafdadf",
"assets/assets/images/workout_tracking.jpg": "c26662ed8648bb5c7e7d588011bfdee4",
"assets/assets/images/fruits.jpg": "2fe402abc028267531b8b4b851d922cd",
"assets/assets/images/dumbbell_outlined.png": "ea8f7e0d7608bea4799868135f663faa",
"assets/assets/images/yoga.jpeg": "6e3e4842de6e2f29afccbed036ad4975",
"assets/assets/images/stretching.jpg": "b3e918b162f3e5225910caf53a1bca10",
"assets/assets/images/dashboard.jpg": "be90b4da48250bd87d2c5ec826cc371c",
"assets/assets/images/battle_rope.jpg": "e0b823c6c4611734a8b33a46060c7b4e",
"assets/assets/images/tire_roll.jpg": "904552acdf86291ee4c0aba111d0c3e9",
"assets/assets/images/grid_weight.jpg": "157c7fa548eabab78076dd8dd1df6767",
"assets/assets/images/app_icon.png": "4494017b2a2fd39c3d049cd391567a62",
"assets/assets/images/dead_lift.jpg": "a5539389ab4fe7f39831f1335d68e23a",
"assets/assets/images/rope_skipping_3.jpg": "d4c4b433e36436b59b53fbda8c1d830f",
"assets/assets/images/rope_skipping_2.jpg": "1ab6f8ee200b295a6d01154b3188ba3c",
"assets/assets/images/dairy.jpg": "1bd96c8ac6284c9bc7dac53ecb2e2f95",
"assets/assets/images/grid_power.jpg": "6e6a67db69cf69da9c7cb5aa96a5a317",
"assets/assets/images/grid_stretch.jpg": "40307d1abade46d08f5602d13b6f93e2",
"assets/assets/images/grid_calisth.jpg": "065ab6161a2f383ce2dd41e90c8e57b9",
"assets/assets/images/splash_icon.png": "d7ba45ce1fdda5cb5295035773bdd1d4",
"assets/assets/images/grid_crossfit.jpg": "2ea6238aa755e45d98ccfab0e65787c4",
"assets/assets/images/boarding_page_two.jpg": "135f2acba30eb24c2648aff99623837c",
"assets/assets/images/meat.jpg": "3be02012dac9ec940102b2eab1ef10fe",
"assets/assets/images/nuts.jpg": "f993aac3e75dc573bffb9389b8fd2e3c",
"assets/assets/images/wave_emoji.png": "6d78125b7b19ae763159368342c73117",
"assets/assets/images/boarding_page.jpeg": "ac65fb7a4667d9cd5dac9f70859e2dec",
"assets/assets/images/image_two.jpg": "b2f69dbdf9333f4b07748ba6b733043b",
"assets/assets/images/food.jpg": "43667f8f64f9f52ee3dbd72eba933729",
"assets/assets/images/clean_and_jerk.png": "e696b9b6f8beb896cb60c5d60055a438",
"assets/assets/images/non_veg_cuisine.jpg": "c5135a9950a808e270128f0ceeee2fbf",
"assets/assets/images/veg_cuisine.jpg": "57968a614b1115cc57ca5470cc374667",
"assets/assets/images/veg_food.jpg": "7b83469a26043b25fdc8b123ecce827a",
"assets/assets/images/seafood.jpg": "7f0e66362234d2d2b872c814b7a7386a",
"assets/assets/images/boarding_page_one.jpg": "4d7272b681504aa084ba47a80ec13407",
"assets/assets/images/squats.jpg": "3fdce6a5e03db96d61752b071a6d90fc",
"assets/assets/images/bicep_curl.jpg": "1b855de3d75e0115cc2f63753426edc9",
"assets/assets/images/battleropes.jpg": "fced8110a0bc4125712e3afaf81ef14b",
"assets/assets/images/boarding_page_three.jpg": "66f74dd59d624380efa4338a624d3e5b",
"assets/assets/images/treadmill.jpg": "042d4d2df32efa08d3d3476768f611a9",
"assets/assets/images/eggs_dairy.jpg": "5102b7506514caeb540ae80dfa6c2ea0",
"assets/assets/images/david_goggins.jpg": "f7b36d3b40b6f8fc52624ec35b433b1c",
"assets/assets/images/vegetables.jpg": "341f0bde26c6a7f05317546ee86d65e8",
"assets/assets/images/grid_cardio.jpg": "b8d71b1c07779480d6e88ea75e825818",
"assets/assets/images/loading.jpg": "f70ca4bfd854b19da5dca6a114888317",
"assets/assets/images/grains.jpg": "d40eb6e9bc8d0e7b05122e0428510b30",
"assets/assets/images/rope_skipping.jpg": "319931c34dcaf51a93ca73875b739c17",
"assets/assets/images/clean_and_jerk_color.jpg": "a7c73dd1f7e146ada1228f8e12b63188",
"assets/assets/images/non_veg_food.jpg": "4cc8aa553d89c8ec2f216a20a75222a8",
"assets/assets/images/dumbbell_filled.png": "681ea45ee08d18471f117288870a0a0a",
"assets/assets/images/lats.jpg": "1ea261f4d49eac587168ba81f9b8d1e0",
"assets/assets/fonts/Poppins-Black.ttf": "14d00dab1f6802e787183ecab5cce85e",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93"};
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
