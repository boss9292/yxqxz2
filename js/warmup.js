/* js/warmup.js — Preload common assets + warm next map to remove first-use stalls */
(function(){
  function preloadImage(p){ const i=new Image(); i.decoding='async'; i.loading='eager'; i.src=p; }
  function cacheFetch(p){ fetch(p,{cache:'force-cache'}).catch(()=>{}); }
  function pad3(n){ return ('000'+n).slice(-3); }

  function preloadCommon(){
    // database that menus/maps touch
    ['data/System.json','data/Items.json','data/Weapons.json','data/Armors.json',
     'data/Skills.json','data/States.json','data/Animations.json','data/Tilesets.json',
     'data/MapInfos.json'
    ].forEach(cacheFetch);
    // UI textures
    ['img/system/Window.png','img/system/IconSet.png','img/system/Balloon.png']
      .forEach(preloadImage);
    // warm first BGM both formats (change name as needed)
    cacheFetch('audio/bgm/Title.m4a'); cacheFetch('audio/bgm/Title.ogg');

    // Optional: warm first map JSON if you know it (uncomment and set id)
    // cacheFetch('data/Map001.json');
  }

  function warmMap(mapId){
    if(!mapId) return;
    cacheFetch(`data/Map${pad3(mapId)}.json`);
    // If you know the tileset images your maps use frequently, pre-warm them:
    // ['Outside_A2','Outside_A4','World_A1'].forEach(n=>preloadImage(`img/tilesets/${n}.png`));
  }

  // after boot: warm common data/UI
  const _start = Scene_Boot.prototype.start;
  Scene_Boot.prototype.start = function(){ _start.call(this); try{ preloadCommon(); }catch(e){} };

  // when reserving a transfer, warm destination during the fade
  const _reserve = Game_Player.prototype.reserveTransfer;
  Game_Player.prototype.reserveTransfer = function(mapId,x,y,d,fade){
    try{ warmMap(mapId); }catch(e){}
    return _reserve.call(this,mapId,x,y,d,fade);
  };

  // ensure IconSet is decoded before first item menu
  const _siCreate = Scene_Item.prototype.create;
  Scene_Item.prototype.create = function(){ _siCreate.call(this); preloadImage('img/system/IconSet.png'); };
})();
