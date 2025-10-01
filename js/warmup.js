/* warmup.js — Preload common assets and next-map assets for smooth first-use */

(function() {
  // --- CONFIG: set your game’s internal resolution if you want (not required here)
  var GAME_W = 1280, GAME_H = 720;

  // --- Helpers
  function preloadImage(path) {
    var img = new Image();
    img.decoding = 'async';
    img.loading = 'eager';
    img.src = path + '?v=' + Date.now(); // bust SW race on first boot
    return img;
  }
  function preloadAudio(path) {
    // Let browser cache it; RM will actually play it later
    fetch(path, { cache: 'force-cache' }).catch(()=>{});
  }
  function cacheFetch(path) {
    return fetch(path, { cache: 'force-cache' }).then(function(r){ return r.ok && r.blob(); }).catch(()=>{});
  }
  function unique(arr){ return Array.from(new Set(arr)); }

  // --- Preload common UI/data on boot (items tab, menus, etc.)
  function preloadCommon() {
    // Database JSON that UI screens touch
    var json = [
      'data/System.json','data/Items.json','data/Weapons.json','data/Armors.json',
      'data/Skills.json','data/States.json','data/Animations.json','data/Tilesets.json',
      'data/MapInfos.json'
    ];
    json.forEach(cacheFetch);

    // System UI images used by most menus
    var sysImgs = [
      'img/system/Window.png','img/system/IconSet.png','img/system/Balloon.png',
      'img/system/Shadow1.png','img/system/Shadow2.png'
    ];
    sysImgs.forEach(preloadImage);

    // Title BGM or first BGM (adjust filename if different)
    // Provide both .m4a and .ogg so the right one caches
    preloadAudio('audio/bgm/Title.m4a'); preloadAudio('audio/bgm/Title.ogg');
  }

  // --- Preload all images for a given tileset id
  function preloadTilesetImages(tilesetId) {
    if (!window.$dataTilesets || !tilesetId) return;
    var ts = $dataTilesets[tilesetId];
    if (!ts) return;
    var names = unique([ts.tilesetNames, ts.wallNames, ts.modeNames, ts.fogNames].flat().filter(Boolean));
    if (!names.length && ts.tilesetNames) names = ts.tilesetNames;
    names.filter(Boolean).forEach(function(name){
      preloadImage('img/tilesets/' + name + '.png');
    });
  }

  // --- Preload the map JSON + tileset + (optionally) bgm for a given mapId
  function preloadMapBundle(mapId) {
    if (!mapId) return;
    var mapPath = 'data/Map%1.json'.replace('%1', mapId.padZero ? mapId.padZero(3) : ('000'+mapId).slice(-3));
    cacheFetch(mapPath).then(function(){
      // Once JSON is cached, tileset id will be read fast when the engine loads it.
    });
    // Heuristic: also warm likely tileset images by peeking at MapInfos -> tilesetId if available after database load
    if (window.$dataMap && window.$gameMap) {
      preloadTilesetImages($gameMap._tilesetId);
    }
  }

  // --- Hook Scene_Boot to run common warmup after data loads
  var _Scene_Boot_start = Scene_Boot.prototype.start;
  Scene_Boot.prototype.start = function() {
    _Scene_Boot_start.call(this);
    try { preloadCommon(); } catch(e){}
    // After the first map is ready, warm its tileset images
    setTimeout(function(){
      if (window.$gameMap) preloadTilesetImages($gameMap._tilesetId);
    }, 300);
  };

  // --- Hook Game_Player.reserveTransfer to warm the destination map ASAP
  var _reserveTransfer = Game_Player.prototype.reserveTransfer;
  Game_Player.prototype.reserveTransfer = function(mapId, x, y, d, fadeType) {
    // Warm destination bundle before calling original (so it loads during fade)
    try { preloadMapBundle(mapId); } catch(e){}
    return _reserveTransfer.call(this, mapId, x, y, d, fadeType);
  };

  // --- Optional: warm animations/sounds the first time the item menu opens
  var _Scene_Item_create = Scene_Item.prototype.create;
  Scene_Item.prototype.create = function() {
    _Scene_Item_create.call(this);
    // Touch IconSet to ensure decode before the first draw
    preloadImage('img/system/IconSet.png');
  };

})();
