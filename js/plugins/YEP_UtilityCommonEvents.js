//=============================================================================
// Yanfly Engine Plugins - Utility Common Events
// YEP_UtilityCommonEvents.js
//=============================================================================

var Imported = Imported || {};
Imported.YEP_UtilityCommonEvents = true;

var Yanfly = Yanfly || {};
Yanfly.UCE = Yanfly.UCE || {};
Yanfly.UCE.version = 1.00;

//=============================================================================
 /*:
 * @plugindesc v1.00 在特定的游戏进程中触发常规事件，例如在加载时、战斗后等。
 * @author Yanfly Engine Plugins
 *
 * @param ---General---
 * @default
 *
 * @param Load Game Event
 * @desc 每次玩家加载游戏时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Battle Won Event
 * @desc 每次玩家赢得战斗时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Escape Battle Event
 * @desc 每次玩家赢得战斗时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Close Menu Event
 * @desc 每次玩家进入船只时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 * @param ---Vehicles---
 * @default
 *
 * @param Boat Enter Event
 * @desc 每次玩家退出船只时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Boat Exit Event
 * @desc 每次玩家进入船只时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Ship Enter Event
 * @desc 每次玩家进入船只时运行此常规事件。
    如果不希望运行常规事件，请设置为0。
 * @default 0
 *
 * @param Ship Exit Event
 * @desc 每次玩家离开船只时运行此公共事件。
    如果不希望运行公共事件，请设置为0。
 * @default 0
 *
 * @param Airship Enter Event
 * @desc 每次玩家进入飞空艇时运行此公共事件。
    如果不希望运行公共事件，请设置为0。
 * @default 0
 *
 * @param Airship Exit Event
 * @desc 每次玩家离开飞空艇时运行此公共事件。
    如果不希望运行公共事件，请设置为0。
 * @default 0
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * 有时，我们希望在RPG Maker项目的某些环节中对发生的事情有更多控制。原本可以通过公共事件轻松完成的任务，因为没有合适的触发器来激活这些公共事件变得更加困难。这个插件使得某些触发器可以在加载游戏、赢得战斗、逃脱战斗等情况下发生。
    *
 * ============================================================================
 * Instructions
 * ============================================================================
 *
 * 更改插件参数，为每个你希望与公共事件关联的触发器设置相应的公共事件ID。触发器如下，并附有一些使用示例：
    *
 * - Load Game -
 * 每当游戏加载时发生。这可以用于诸如故事回顾、调整游戏内计时器或检查更新等操作。
    *
 * - Battle Won -
 * 每当战斗胜利且玩家返回地图时触发。可以用于战斗后更新某些变量或统计数据。
    *
 * - Escape Battle -
 * 与之前类似，但将在玩家逃脱战斗时发生。可以用于例如玩家需要执行潜行任务或其他任务的事件，逃脱战斗可以将他们带回特定地点。
    *
 * - Close Menu -
 * 当玩家退出主菜单并返回地图场景时发生。可以用于重新校准装备、进行检查、触发自定义事件等。
    *
 * - Vehicle Enter -
 * - Vehicle Exit -
 * 当玩家进入/退出特定的车辆时，这些事件将会发生。可以用来在特定车辆中启用/禁用某些HUD，增强沉浸感。
    */
    //=============================================================================

//=============================================================================
// Parameter Variables
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_UtilityCommonEvents');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.UtilCommonEvents = {
  load: Number(Yanfly.Parameters['Load Game Event']) || 0,
  battleWon: Number(Yanfly.Parameters['Battle Won Event']) || 0,
  battleEscape: Number(Yanfly.Parameters['Battle Escape Event']) || 0,
  closeMenu: Number(Yanfly.Parameters['Close Menu Event']) || 0,

  boatEnter: Number(Yanfly.Parameters['Boat Enter Event']) || 0,
  boatExit: Number(Yanfly.Parameters['Boat Exit Event']) || 0,
  shipEnter: Number(Yanfly.Parameters['Ship Enter Event']) || 0,
  shipExit: Number(Yanfly.Parameters['Ship Exit Event']) || 0,
  airshipEnter: Number(Yanfly.Parameters['Airship Enter Event']) || 0,
  airshipExit: Number(Yanfly.Parameters['Airship Exit Event']) || 0,
};

//=============================================================================
// DataManager
//=============================================================================

Yanfly.UCE.DataManager_loadGame = DataManager.loadGame;
DataManager.loadGame = function(savefileId) {
  var flag = Yanfly.UCE.DataManager_loadGame.call(this, savefileId);
  if (flag && Yanfly.Param.UtilCommonEvents['load'] > 0) {
    $gameTemp.reserveCommonEvent(Yanfly.Param.UtilCommonEvents['load']);
  }
  return flag;
};

//=============================================================================
// Game_System
//=============================================================================

Yanfly.UCE.Game_System_onBattleWin = Game_System.prototype.onBattleWin;
Game_System.prototype.onBattleWin = function() {
  Yanfly.UCE.Game_System_onBattleWin.call(this);
  if (Yanfly.Param.UtilCommonEvents['battleWon'] > 0) {
    $gameTemp.reserveCommonEvent(Yanfly.Param.UtilCommonEvents['battleWon']);
  }
};

Yanfly.UCE.Game_System_onBattleEscape = Game_System.prototype.onBattleEscape;
Game_System.prototype.onBattleEscape = function() {
  Yanfly.UCE.Game_System_onBattleEscape.call(this);
  if (Yanfly.Param.UtilCommonEvents['battleEscape'] > 0) {
    $gameTemp.reserveCommonEvent(Yanfly.Param.UtilCommonEvents['battleEscape']);
  }
};

//=============================================================================
// Game_Player
//=============================================================================

Yanfly.UCE.Game_Player_getOnVehicle = Game_Player.prototype.getOnVehicle;
Game_Player.prototype.getOnVehicle = function() {
  var success = Yanfly.UCE.Game_Player_getOnVehicle.call(this);
  if (success) {
    var events = Yanfly.Param.UtilCommonEvents;
    if (this._vehicleType === 'airship' && events.airshipEnter > 0) {
      $gameTemp.reserveCommonEvent(events.airshipEnter);
    } else if (this._vehicleType === 'ship' && events.shipEnter > 0) {
      $gameTemp.reserveCommonEvent(events.shipEnter);
    } else if (this._vehicleType === 'boat' && events.boatEnter > 0) {
      $gameTemp.reserveCommonEvent(events.boatEnter);
    }
  }
  return success;
};

Yanfly.UCE.Game_Player_getOffVehicle = Game_Player.prototype.getOffVehicle;
Game_Player.prototype.getOffVehicle = function() {
  var success = Yanfly.UCE.Game_Player_getOffVehicle.call(this);
  if (success) {
    var events = Yanfly.Param.UtilCommonEvents;
    if (this._vehicleType === 'airship' && events.airshipExit > 0) {
      $gameTemp.reserveCommonEvent(events.airshipExit);
    } else if (this._vehicleType === 'ship' && events.shipExit > 0) {
      $gameTemp.reserveCommonEvent(events.shipExit);
    } else if (this._vehicleType === 'boat' && events.boatExit > 0) {
      $gameTemp.reserveCommonEvent(events.boatExit);
    }
  }
  return success;
};

//=============================================================================
// Scene_Menu
//=============================================================================

Yanfly.UCE.Scene_Menu_createCommandWindow =
  Scene_Menu.prototype.createCommandWindow;
Scene_Menu.prototype.createCommandWindow = function() {
  Yanfly.UCE.Scene_Menu_createCommandWindow.call(this);
  this._commandWindow.setHandler('cancel', this.closeMainMenu.bind(this));
};

Scene_Menu.prototype.closeMainMenu = function() {
  this.popScene();
  if (Yanfly.Param.UtilCommonEvents['closeMenu'] > 0) {
    $gameTemp.reserveCommonEvent(Yanfly.Param.UtilCommonEvents['closeMenu']);
  }
};

//=============================================================================
// End of File
//=============================================================================