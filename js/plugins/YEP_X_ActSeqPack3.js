//=============================================================================
// Yanfly Engine Plugins - Battle Engine Extension - Action Sequence Pack 3
// YEP_X_ActSeqPack3.js
//=============================================================================

var Imported = Imported || {};
Imported.YEP_X_ActSeqPack3 = true;

var Yanfly = Yanfly || {};
Yanfly.ASP3 = Yanfly.ASP3 || {};
Yanfly.ASP3.version = 1.05;

//=============================================================================
 /*:
 * @plugindesc v1.05 (Requires YEP_BattleEngineCore.js) 相机控制已添加到战斗引擎核心的动作序列中。

 * @author Yanfly Engine Plugins
 *
 
 * @param Camera Option

 * @desc 在战斗中显示的用于相机移动的选项文本。

 * @default Battle Camera
 *
 
 * @help

 * ============================================================================

 * Introduction

 * ============================================================================
 *
 
 *  Action Sequence Pack 3  插件是 Yanfly 引擎插件的战斗引擎核心的扩展插件。这个扩展插件如果没有主插件是无法工作的。
  *

 * 这个扩展插件包含了用于定制化视觉规模动作序列的基本功能。这个插件专注于相机控制和屏幕缩放。

 * *

 * ============================================================================

 * Action Sequences - ala Melody

 * ============================================================================
 *
 
 * 战斗引擎核心包括 Yanfly 引擎 Melody 的战斗引擎系统，在这个系统中，技能和物品效果的每个单独方面都可以在一定程度上被控制。这些被称为动作序列，其中每个动作序列中的命令都会使游戏执行一个独特的单独动作。

 * *

 * 每个技能和物品由五个不同的动作序列组成。它们如下：

 * *

 * 1. Setup Actions

 * 它们在执行主要动作及其各个效果之前，为主动战斗者做准备。通常在这里看到的是一些动作，比如主动战斗者向前移动一点、拔出武器等。这个步骤会发生在主动战斗者消耗技能或物品的费用之前。
  *

 * 2. Whole Actions

 * 这些动作会同时影响所有目标。虽然这一部分不一定需要使用，但大多数动作会使用它来在所有敌人身上显示动画。这个步骤发生在技能和物品费用之后。

 * *

 * 3. Target Actions

 * 这一部分将单独影响所有目标。主要用于进行物理攻击的动作，这些攻击会造成更具个人化的伤害。除非特别指示，否则在这里发生的动作不会影响其他目标。

 * *

 * 4. Follow Actions

 * 这一部分将专门用于在个别目标动作之后进行清理工作。在这里，它会执行一些操作，比如移除不死标志、启动公共事件等。

 * *

 * 5. Finish Actions

 * 这一部分将让当前的战斗者结束动作序列。通常包括一些在技能和物品使用的最后时刻进行的操作，比如等待、暂停、回到原位等。

 * *

 * 现在你已经了解了每个动作序列经过的五个步骤，以下是你可以在技能和物品中插入的标签。请注意每个标签的名称。

 * *

 * 1. <setup action>                                5. <finish action>

 * action list                                      action list

 * action list                                      action list

 * </setup action>                                  </finish action>
   *

 * 2. <whole action>       3. <target action>       4. <follow action>

 * action list             action list              action list

 * action list             action list              action list

 * </whole action>         </target action>         </follow action>
   *

 * 它们将执行各自的动作集合。插入动作列表的方法可以在帮助手册的核心部分找到。

 * *

 * 此外，为了防止将每个数据库项的说明框塞满动作序列列表，你可以使用一种快捷方式，一行代码就能复制所有的设置动作、完整动作、目标动作、跟随动作和结束动作。

 * *

 * <action copy: x:y>
 *
 
 * 将 x 替换为 "item" 或 "skill" 来设置动作列表代码的类型，然后整数 y 是分配给该特定对象类型的 ID。例如，要复制第 45 个技能的动作序列，代码将是 `<action copy: skill:45>`，适用于任何接受这些动作代码的地方。如果你使用了这个说明标签，它将优先于你在说明框中放置的任何自定义内容。

 * *

 * ============================================================================

 * Target Typing

 * ============================================================================
 *
 
 * 你可能会注意到下面的一些动作会说“参考目标类型”，这就是指当前这一部分。这里简要介绍一下你可以选择的各种目标类型。

 * *

 * **user**: 选择当前活跃的战斗角色（执行动作的角色）。

* **target, targets**: 选择当前的目标角色。

* **actors, existing actors**: 选择所有活着的角色。

* **all actors**: 选择所有角色，包括死去的角色。

* **dead actors**: 只选择死去的角色。

* **actors not user**: 选择所有活着的角色，但不包括执行动作的角色。

* **actor x**: 选择在第 x 位的角色（根据角色在列表中的位置选择）。

* **character x**: 选择具有特定角色 ID x 的角色。

* **enemies, existing enemies**: 选择所有活着的敌人。

* **all enemies**: 选择所有敌人，包括死去的敌人。

* **dead enemies**: 只选择死去的敌人。

* **enemies not user**: 选择所有敌人，但不包括执行动作的角色。

* **enemy x**: 选择在第 x 位的敌人。

* **friends**: 选择活着的盟友（同一阵营的存活角色）。

* **all friends**: 选择所有盟友，包括死去的盟友。

* **dead friends**: 选择死去的盟友。

* **friends not user**: 选择所有盟友，但不包括执行动作的角色。

* **friend x**: 选择在第 x 位的盟友。

* **opponents**: 选择活着的对手（敌对阵营的存活角色）。

* **all opponents**: 选择所有对手，包括死去的对手。

* **dead opponents**: 选择死去的对手。

* **opponent x**: 选择在第 x 位的对手。

* **all alive**: 选择所有活着的角色和敌人。

* **all members**: 选择所有角色和敌人，不管是活着还是死去。

* **all dead**: 选择所有死去的角色和敌人。

* **all not user**: 选择所有活着的战斗角色，但不包括执行动作的角色。

* **focus**: 选择当前活跃的角色和它的目标。

* **not focus**: 选择除了当前活跃角色和它的目标以外的所有角色。 

* *

 * ============================================================================

 * Action Sequences - Action List

 * ============================================================================
 *
 
 * 以下是你可以在五个动作序列中使用的动作列表。每个动作都有一个独特的功能，并且需要特定的格式才能正常操作。

 * *
   *=============================================================================

 * CAMERA CLAMP ON

 * CAMERA CLAMP OFF
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 默认情况下，摄像机夹具是开启的，这会强制摄像机始终保持在战场的边界内，不会超出范围。然而，如果你希望关闭这个功能，可以使用“camera clamp off”命令来关闭夹具。请注意，每次执行“perform finish”动作后，夹具会被重新开启。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: camera clamp on

 * camera clamp off
   *=============================================================================
   *
   *=============================================================================

 * CAMERA FOCUS: target, (location), (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * CAMERA FOCUS: target, FRONT BASE, (frames)

 * CAMERA FOCUS: target, BASE, (frames)

 * CAMERA FOCUS: target, BACK BASE, (frames)

 * CAMERA FOCUS: target, FRONT CENTER, (frames)

 * CAMERA FOCUS: target, CENTER, (frames)

 * CAMERA FOCUS: target, BACK CENTER, (frames)

 * CAMERA FOCUS: target, FRONT HEAD, (frames)

 * CAMERA FOCUS: target, HEAD, (frames)

 * CAMERA FOCUS: target, BACK HEAD, (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 这将使摄像机聚焦于一个目标（参见目标类型）和一个位置。如果位置被省略，摄像机将聚焦于目标的中心。

* 注意：摄像机不会超出屏幕边界。

* *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: camera focus: user

 * camera focus: target, front, 40

 * camera focus: enemies, center, 30
   *=============================================================================
   *
   *=============================================================================

 * CAMERA OFFSET: DIRECTION, DISTANCE
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * CAMERA OFFSET: LEFT, distance

 * CAMERA OFFSET: RIGHT, distance

 * CAMERA OFFSET: UP, distance

 * CAMERA OFFSET: DOWN, distance
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将摄像机在某个方向上偏移（指定的距离）。
 
 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * Usage Example: camera offset: left, 200

 * camera offset: right, Graphics.boxWidth / 4

 * camera offset: up, 300

 * camera offset: down, $gameVariables.value(3);
   *=============================================================================
   *
   *=============================================================================

 * CAMERA PAN
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * CAMERA PAN: LEFT, distance, (frames)

 * CAMERA PAN: RIGHT, distance, (frames)

 * CAMERA PAN: UP, distance, (frames)

 * CAMERA PAN: DOWN, distance, (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将摄像机在某个方向上平移指定的像素距离。你可以通过组合左/右和上/下来实现对角线的摄像机平移。

* 使用“frames”参数可以调整摄像机平移的持续时间。如果省略“frames”，则摄像机平移的默认持续时间为30帧。

* 注意：摄像机不会超出屏幕边界。

* *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: camera pan: left, 200

 * camera pan: up, 250

 * camera pan: right, 500, 60

 * camera pan: down: 300, 60
   *=============================================================================
   *
   *=============================================================================

 * CAMERA SCREEN
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * CAMERA SCREEN: TOP LEFT, (frames)

 * CAMERA SCREEN: FAR LEFT, (frames)

 * CAMERA SCREEN: BOTTOM LEFT, (frames)

 * CAMERA SCREEN: TOP CENTER, (frames)

 * CAMERA SCREEN: CENTER, (frames)

 * CAMERA SCREEN: BOTTOM CENTER, (frames)

 * CAMERA SCREEN: TOP RIGHT, (frames)

 * CAMERA SCREEN: FAR RIGHT, (frames)

 * CAMERA SCREEN: BOTTOM RIGHT, (frames)

 * CAMERA SCREEN: POINT, x, y, (frames)

 * CAMERA SCREEN: target, FRONT, (frames)

 * CAMERA SCREEN: target, BASE, (frames)

 * CAMERA SCREEN: target, BACK, (frames)

 * CAMERA SCREEN: target, FRONT CENTER, (frames)

 * CAMERA SCREEN: target, CENTER, (frames)

 * CAMERA SCREEN: target, BACK CENTER, (frames)

 * CAMERA SCREEN: target, FRONT TOP, (frames)

 * CAMERA SCREEN: target, TOP, (frames)

 * CAMERA SCREEN: target, BACK TOP, (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将摄像机移动到屏幕的某个位置。如果选择了一个目标，摄像机将锁定到该目标的某个部分。

* 使用“frames”参数可以确定摄像机移动到目标位置所需的时间。如果省略“frames”，则摄像机移动的默认持续时间为30帧。

* 注意：摄像机不会超出屏幕边界。

* *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: camera screen: top left

 * camera screen: far right, 30

 * camera screen: point, 400, 300, 60

 * camera screen: user, base

 * camera screen: targets, base, 60
   *=============================================================================
   *
   *=============================================================================

 * RESET CAMERA: (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将摄像机位置重置回默认位置，即战场的中心。

* 使用“frames”参数可以调整摄像机重置所需的时间。如果省略“frames”，则摄像机将默认在30帧内重置。

* 注意：摄像机不会超出屏幕边界。

* *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: reset camera

 * reset camera: 30
   *=============================================================================
   *
   *=============================================================================

 * RESET ZOOM: (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将摄像机的缩放重置回默认缩放级别，即100%。

* 使用“frames”参数可以调整摄像机缩放重置的持续时间。如果省略“frames”，则缩放将默认在30帧内重置。

* 注意：摄像机不会超出屏幕边界。

* 注意：缩放功能仅适用于侧视模式（Sideview）

* *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: reset zoom

 * reset zoom: 30
   *=============================================================================
   *
   *=============================================================================

 * WAIT FOR CAMERA
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 等待摄像机平移完成后，再执行动作序列中的下一个动作。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for camera
 *=============================================================================
  *
  *=============================================================================
 
 * WAIT FOR ZOOM
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 等待缩放完成后，再执行动作序列中的下一个动作。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for zoom
 *=============================================================================
  *
  *=============================================================================
 
 * ZOOM: x%, (frames)

 * ZOOM: x.y, (frames)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 将缩放调整到x%或x.y的缩放率。

* 使用“frames”参数可以调整缩放发生的持续时间。如果省略“frames”，则缩放的持续时间默认为30帧。*- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: zoom: 200%

 * zoom: 1.5, 45
   *=============================================================================
   *

 * ============================================================================

 * Options Core Settings - Adding the New Options

 * ============================================================================
 *
 
 * 如果你正在使用YEP_OptionsCore.js插件，你可以使用这个插件添加一个新的选项。

* 下面是你可以与之一起使用的代码/参数设置。*

 * ---------

 * Settings:

 * ---------

 * 

 * Name:

 * \i[302]Battle Camera
 *
 
 * Help Description:

 * 如果启用（ON），战斗中的摄像机会四处移动。

* 如果禁用（OFF），战斗中的摄像机会固定在原地。*

 * Symbol:

 * battleCamera
 *
 
 * Show/Hide:

 * show = Imported.YEP_X_ActSeqPack3（标识引用show变量）;
 *
 
 * Enable:

 * enabled = true（标识启用）;
 *
 
 * Ext:

 * ext = 0（设置为 `0`，定义扩展功能或额外设置的默认值。`0` 通常表示禁用或默认设置。）;
 *
 
 * ----------

 * Functions:

 * ----------

 * 

 * Make Option Code:

 * this.addCommand(name, symbol, enabled, ext);
 *
 
 * Draw Option Code:

 * var rect = this.itemRectForText(index);

 * var statusWidth = this.statusWidth();

 * var titleWidth = rect.width - statusWidth;

 * this.resetTextColor();

 * this.changePaintOpacity(this.isCommandEnabled(index));

 * this.drawOptionsName(index);

 * this.drawOptionsOnOff(index);
 *
 
 * Process OK Code:

 * var index = this.index();

 * var symbol = this.commandSymbol(index);

 * var value = this.getConfigValue(symbol);

 * this.changeValue(symbol, !value);
 *
 
 * Cursor Right Code:

 * var index = this.index();

 * var symbol = this.commandSymbol(index);

 * var value = this.getConfigValue(symbol);

 * this.changeValue(symbol, true);

 * 

 * Cursor Left Code:

 * var index = this.index();

 * var symbol = this.commandSymbol(index);

 * var value = this.getConfigValue(symbol);

 * this.changeValue(symbol, false);
 *
 
 * Default Config Code:

 * // Empty. Provided by this plugin.
 *
 
 * Save Config Code:

 * // Empty. Provided by this plugin.
 *
 
 * Load Config Code:

 * // Empty. Provided by this plugin.
 *
 
 * ============================================================================

 * Changelog

 * ============================================================================
 *
 
 * Version 1.05:

 * - Compatibility update with YEP_OptionsCore.js.
   *

 * Version 1.04:

 * - Updated for RPG Maker MV version 1.5.0.
   *

 * Version 1.03:

 * - Restriction on Camera and Zoom action sequences lifted from being Sideview

 * only. Use them at your own caution.
 *
 
 * Version 1.02a:

 * - Updated the Game_Screen.startZoom() function from beta to newest version.

 * - Decided to separate the methods as it breaks panning.

 * - Changed priority of IF action sequences to higher to no longer interfere

 * other action sequences.
 *
 
 * Version 1.01:

 * - Updated help file to include Character X for target typing.
   *

 * Version 1.00:

 * - Finished plugin!
 */
 //=============================================================================

if (Imported.YEP_BattleEngineCore) {

//=============================================================================
// Parameter Variables
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_X_ActSeqPack3');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.ASP3CameraOption = String(Yanfly.Parameters['Camera Option']);

//=============================================================================
// BattleManager
//=============================================================================

Yanfly.ASP3.BattleManager_processActionSequence =
  BattleManager.processActionSequence;
BattleManager.processActionSequence = function(actionName, actionArgs) {
  // CAMERA CLAMP
  if (['CAMERA CLAMP ON', 'CAMERA CLAMP OFF'].contains(actionName)) {
    return this.actionCameraClamp(actionName);
  }
  // CAMERA FOCUS
  if (['CAMERA FOCUS', 'FOCUS CAMERA'].contains(actionName)) {
    return this.actionCameraFocus(actionArgs);
  }
  // CAMERA OFFSET
  if (['CAMERA OFFSET', 'OFFSET CAMERA'].contains(actionName)) {
    return this.actionCameraOffset(actionArgs);
  }
  // CAMERA PAN
  if (['CAMERA PAN', 'PAN CAMERA'].contains(actionName)) {
    return this.actionCameraPan(actionArgs);
  }
  // CAMERA SCREEN
  if (actionName === 'CAMERA SCREEN') {
    return this.actionCameraScreen(actionArgs);
  }
  // RESET CAMERA
  if (actionName === 'RESET CAMERA') {
    return this.actionResetCamera(actionArgs);
  }
  // RESET ZOOM
  if (actionName === 'RESET ZOOM') {
    return this.actionResetZoom(actionArgs);
  }
  // WAIT FOR CAMERA
  if (actionName === 'WAIT FOR CAMERA') {
    return this.actionWaitForCamera();
  }
  // WAIT FOR ZOOM
  if (actionName === 'WAIT FOR ZOOM') {
    return this.actionWaitForZoom();
  }
  // ZOOM
  if (actionName === 'ZOOM') {
    return this.actionZoom(actionArgs);
  }
  return Yanfly.ASP3.BattleManager_processActionSequence.call(this,
    actionName, actionArgs);
};

Yanfly.ASP3.BattleManager_actionPerformFinish =
    BattleManager.actionPerformFinish;
BattleManager.actionPerformFinish = function() {
    this.actionResetZoom([30]);
    this.resetCamera([30]);
    return Yanfly.ASP3.BattleManager_actionPerformFinish.call(this);
};

BattleManager.actionCameraClamp = function(actionName) {
    if (!ConfigManager.battleCamera) return true;
    if (actionName === 'CAMERA CLAMP ON') {
      this._cameraClamp = true;
    } else if (actionName === 'CAMERA CLAMP OFF') {
      this._cameraClamp = false;
    }
    return true;
};

BattleManager.actionCameraFocus = function(actionArgs) {
    if (!ConfigManager.battleCamera) return true;
    this._cameraFocusGroup = this.makeActionTargets(actionArgs[0]);
    if (this._cameraFocusGroup.length < 1) return false;
    var type = (actionArgs[1]) ? actionArgs[1].toUpperCase() : 'CENTER';
    var frames = actionArgs[2] || 30;
    if (['FRONT BASE', 'FRONT FOOT', 'FRONT FEET'].contains(type)) {
      this._cameraFocusPosX = 'FRONT';
      this._cameraFocusPosY = 'BASE';
    } else if (['BASE', 'FOOT', 'FEET'].contains(type)) {
      this._cameraFocusPosX = 'MIDDLE';
      this._cameraFocusPosY = 'BASE';
    } else if (['BACK BASE', 'BACK FOOT', 'BACK FEET'].contains(type)) {
      this._cameraFocusPosX = 'BACK';
      this._cameraFocusPosY = 'BASE';
    } else if (['FRONT CENTER', 'FRONT MIDDLE', 'FRONT'].contains(type)) {
      this._cameraFocusPosX = 'FRONT';
      this._cameraFocusPosY = 'MIDDLE';
    } else if (['CENTER', 'MIDDLE'].contains(type)) {
      this._cameraFocusPosX = 'MIDDLE';
      this._cameraFocusPosY = 'MIDDLE';
    } else if (['BACK CENTER', 'BACK MIDDLE', 'BACK'].contains(type)) {
      this._cameraFocusPosX = 'BACK';
      this._cameraFocusPosY = 'MIDDLE';
    } else if (['FRONT HEAD', 'FRONT TOP'].contains(type)) {
      this._cameraFocusPosX = 'FRONT';
      this._cameraFocusPosY = 'TOP';
    } else if (['HEAD', 'TOP'].contains(type)) {
      this._cameraFocusPosX = 'MIDDLE';
      this._cameraFocusPosY = 'TOP';
    } else if (['BACK HEAD', 'BACK TOP'].contains(type)) {
      this._cameraFocusPosX = 'BACK';
      this._cameraFocusPosY = 'TOP';
    } else {
      this._cameraFocusPosX = 'MIDDLE';
      this._cameraFocusPosY = 'MIDDLE';
    }
    $gameScreen.setCameraDuration(frames)
    return true;
};

BattleManager.actionCameraOffset = function(actionArgs) {
    if (!ConfigManager.battleCamera) return true;
    var cmd = actionArgs[0].toUpperCase();
    if (['LEFT'].contains(cmd)) {
      this._cameraOffsetX = -1 * eval(actionArgs[1]) || 100;;
    } else if (['RIGHT'].contains(cmd)) {
      this._cameraOffsetX = eval(actionArgs[1]) || 100;;
    } else if (['UP'].contains(cmd)) {
      this._cameraOffsetY = -1 * eval(actionArgs[1]) || 100;;
    } else if (['DOWN'].contains(cmd)) {
      this._cameraOffsetY = eval(actionArgs[1]) || 100;;
    }
    return true;
};

BattleManager.actionCameraPan = function(actionArgs) {
    if (!ConfigManager.battleCamera) return true;
    var cmd = actionArgs[0].toUpperCase();
    var frames = 30;
    if (['LEFT'].contains(cmd)) {
      this._cameraX -= eval(actionArgs[1]) || 100;;
      frames = actionArgs[2] || 30;
    } else if (['RIGHT'].contains(cmd)) {
      this._cameraX += eval(actionArgs[1]) || 100;;
      frames = actionArgs[2] || 30;
    } else if (['UP'].contains(cmd)) {
      this._cameraY -= eval(actionArgs[1]) || 100;;
      frames = actionArgs[2] || 30;
    } else if (['DOWN'].contains(cmd)) {
      this._cameraY += eval(actionArgs[1]) || 100;;
      frames = actionArgs[2] || 30;
    }
    $gameScreen.setCameraDuration(frames)
    return true;
};

BattleManager.actionCameraScreen = function(actionArgs) {
    if (!ConfigManager.battleCamera) return true;
    var cmd = actionArgs[0].toUpperCase();
    var frames = 30;
    if (['TOP LEFT', 'UPPER LEFT'].contains(cmd)) {
      this._cameraX = 0;
      this._cameraY = 0;
      frames = actionArgs[1] || 30;
    } else if (['FAR LEFT', 'ABSOLUTE LEFT'].contains(cmd)) {
      this._cameraX = 0;
      this._cameraY = Graphics.boxHeight / 2;
      frames = actionArgs[1] || 30;
    } else if (['BOTTOM LEFT', 'LOWER LEFT'].contains(cmd)) {
      this._cameraX = 0;
      this._cameraY = Graphics.boxHeight;
      frames = actionArgs[1] || 30;
    } else if (['TOP CENTER', 'UPPER CENTER'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth / 2;
      this._cameraY = 0;
      frames = actionArgs[1] || 30;
    } else if (['CENTER', 'MIDDLE'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth / 2;
      this._cameraY = Graphics.boxHeight / 2;
      frames = actionArgs[1] || 30;
    } else if (['BOTTOM CENTER', 'LOWER CENTER'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth / 2;
      this._cameraY = Graphics.boxHeight;
      frames = actionArgs[1] || 30;
    } else if (['TOP RIGHT', 'UPPER RIGHT'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth;
      this._cameraY = 0;
      frames = actionArgs[1] || 30;
    } else if (['FAR RIGHT', 'ABSOLUTE RIGHT'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth;
      this._cameraY = Graphics.boxHeight / 2;
      frames = actionArgs[1] || 30;
    } else if (['BOTTOM RIGHT', 'LOWER RIGHT'].contains(cmd)) {
      this._cameraX = Graphics.boxWidth;
      this._cameraY = Graphics.boxHeight;
      frames = actionArgs[1] || 30;
    } else if (['POINT', 'POSITION', 'COORDINATE', 'SCREEN', 'SCREEN POS',
    'COORDINATES'].contains(cmd)) {
      this._cameraX = eval(actionArgs[1]) || 0;
      this._cameraY = eval(actionArgs[2]) || 0;
      frames = actionArgs[3] || 30;
    } else {
      var targets = this.makeActionTargets(actionArgs[0]);
      if (targets.length < 1) return false;
      var type = actionArgs[1].toUpperCase();
      var frames = actionArgs[2] || 30;
      if (['FRONT BASE', 'FRONT FOOT', 'FRONT FEET',
      'FRONT'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'FRONT');
        this._cameraY = this.targetPosY(targets, 'BASE');
      } else if (['BASE', 'FOOT', 'FEET'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'MIDDLE');
        this._cameraY = this.targetPosY(targets, 'BASE');
      } else if (['BACK BASE', 'BACK FOOT', 'BACK FEET',
      'BACK'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'BACK');
        this._cameraY = this.targetPosY(targets, 'BASE');
      } else if (['FRONT CENTER', 'FRONT MIDDLE'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'FRONT');
        this._cameraY = this.targetPosY(targets, 'MIDDLE');
      } else if (['CENTER', 'MIDDLE'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'MIDDLE');
        this._cameraY = this.targetPosY(targets, 'MIDDLE');
      } else if (['BACK CENTER', 'BACK MIDDLE',].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'BACK');
        this._cameraY = this.targetPosY(targets, 'MIDDLE');
      } else if (['FRONT HEAD', 'FRONT TOP'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'FRONT');
        this._cameraY = this.targetPosY(targets, 'TOP');
      } else if (['HEAD', 'TOP'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'MIDDLE');
        this._cameraY = this.targetPosY(targets, 'TOP');
      } else if (['BACK HEAD', 'BACK TOP'].contains(type)) {
        this._cameraX = this.targetPosX(targets, 'BACK');
        this._cameraY = this.targetPosY(targets, 'TOP');
      } else {
        return true;
      }
    }
    $gameScreen.setCameraDuration(frames)
    return true;
};

BattleManager.actionResetCamera = function(actionArgs) {
    var duration = parseInt(actionArgs[0]) || 30;
    this.resetCamera(duration);
    return true;
};

BattleManager.actionResetZoom = function(actionArgs) {
    var duration = parseInt(actionArgs[0]) || 30;
    $gameScreen.startBattleZoom(1, duration);
    return true;
};

BattleManager.actionWaitForCamera = function() {
    if (!ConfigManager.battleCamera) return true;
    this._logWindow.waitForCamera();
    return false;
};

BattleManager.actionWaitForZoom = function() {
    if (!ConfigManager.battleCamera) return true;
    this._logWindow.waitForZoom();
    return false;
};

BattleManager.actionZoom = function(actionArgs) {
    if (!ConfigManager.battleCamera) return true;
    if (actionArgs[0].match(/(\d+)([%％])/i)) {
      var scale = parseFloat(RegExp.$1 * 0.01) || 1.0;
    } else {
      var scale = parseFloat(actionArgs[0]) || 1.0;
    }
    var duration = parseInt(actionArgs[1]) || 30;
    $gameScreen.startBattleZoom(scale, duration);
    return true;
};

Yanfly.ASP3.BattleManager_setup = BattleManager.setup;
BattleManager.setup = function(troopId, canEscape, canLose) {
    this.resetCamera();
    this.actionResetZoom([1]);
    Yanfly.ASP3.BattleManager_setup.call(this, troopId, canEscape, canLose);
};

BattleManager.resetCamera = function(duration) {
    this._cameraX = Graphics.boxWidth / 2;
    this._cameraY = Graphics.boxHeight / 2;
    this._cameraOffsetX = 0;
    this._cameraOffsetY = 0;
    this._cameraFocusGroup = [];
    this._cameraFocusPosX = 'BASE';
    this._cameraFocusPosY = 'BASE';
    this._cameraClamp = true;
    $gameScreen.setCameraDuration(duration);
};

BattleManager.cameraClamp = function() {
    return this._cameraClamp;
};

BattleManager.cameraX = function() {
    if (this._cameraFocusGroup.length > 0) {
      var value = this.cameraFocusX();
    } else {
      var value = this._cameraX;
    }
    value += this._cameraOffsetX;
    return value;
};

BattleManager.cameraY = function() {
    if (this._cameraFocusGroup.length > 0) {
      var value = this.cameraFocusY();
    } else {
      var value = this._cameraY;
    }
    value += this._cameraOffsetY;
    return value;
};

BattleManager.cameraFocusX = function() {
    var i = this.targetPosX(this._cameraFocusGroup, this._cameraFocusPosX);
    return i;
};

BattleManager.cameraFocusY = function() {
    var i = this.targetPosY(this._cameraFocusGroup, this._cameraFocusPosY);
    return i;
};

BattleManager.targetPosX = function(group, position) {
    var value = 0;
    if (position === 'MIDDLE') {
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        value += battler.cameraPosX();
      }
    } else if (position === 'FRONT') {
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        if (battler.isActor()) var offset = -1 * battler.spriteWidth() / 2;
        if (battler.isEnemy()) var offset = battler.spriteWidth() / 2;
        value = Math.max(battler.cameraPosX() + offset, value);
      }
      value *= group.length;
    } else if (position === 'BACK') {
      value = Graphics.boxWidth;
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        if (battler.isActor()) var offset = battler.spriteWidth() / 2;
        if (battler.isEnemy()) var offset = -1 * battler.spriteWidth() / 2;
        value = Math.min(battler.cameraPosX() + offset, value);
      }
      value *= group.length;
    }
    value /= group.length;
    return value;
};

BattleManager.targetPosY = function(group, position) {
    var value = 0;
    if (position === 'BASE') {
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        value = Math.max(battler.cameraPosY(), value);
      }
      value *= group.length;
    } else if (position === 'MIDDLE') {
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        value += battler.cameraPosY() - battler.spriteHeight() / 2;
      }
    } else if (position === 'TOP') {
      value = Graphics.boxHeight;
      for (var i = 0; i < group.length; ++i) {
        var battler = group[i];
        if (!battler) continue;
        value = Math.min(battler.cameraPosY() - battler.spriteHeight(), value);
      }
      value *= group.length;
    }
    value /= group.length;
    return value;
};

//=============================================================================
// Spriteset_Battle
//=============================================================================

Spriteset_Battle.prototype.updatePosition = function() {
    var zoom = $gameScreen.zoomScale();
    var clamp = BattleManager.cameraClamp();
    this.scale.x = zoom;
    this.scale.y = zoom;
    var screenX = -1 * $gameScreen.zoomX() * zoom + Graphics.boxWidth / 2;
    var screenY = -1 * $gameScreen.zoomY() * zoom + Graphics.boxHeight / 2;
    if (clamp && zoom >= 1.0) {
      var clampX1 = -Graphics.boxWidth * zoom + Graphics.boxWidth;
      var clampY2 = -Graphics.boxHeight * zoom + Graphics.boxHeight;
      this.x = Math.round(screenX.clamp(clampX1, 0));
      this.y = Math.round(screenY.clamp(clampY2, 0));
    } else if (clamp && zoom < 1.0) {
      this.x = Math.round((Graphics.boxWidth - Graphics.boxWidth * zoom) / 2);
      this.y = Math.round((Graphics.boxHeight - Graphics.boxHeight * zoom) / 2);
    } else {
      this.x = Math.round(screenX);
      this.y = Math.round(screenY);
    }
};

//=============================================================================
// Game_Battler
//=============================================================================

Game_Battler.prototype.cameraPosX = function() {
    var value = this.spritePosX();
    return value;
};

Game_Battler.prototype.cameraPosY = function() {
    var value = this.spritePosY();
    if (Imported.YEP_X_ActSeqPack2) {
      value -= this.battler().getFloatHeight() * this.spriteHeight();
      value -= this.battler().getJumpHeight() * this.spriteHeight();
    }
    return value;
};

//=============================================================================
// Game_Screen
//=============================================================================

Yanfly.ASP3.Game_Screen_clearZoom = Game_Screen.prototype.clearZoom;
Game_Screen.prototype.clearZoom = function() {
    Yanfly.ASP3.Game_Screen_clearZoom.call(this);
    this._cameraDuration = 0;
};

Yanfly.ASP3.Game_Screen_update = Game_Screen.prototype.update;
Game_Screen.prototype.update = function() {
    Yanfly.ASP3.Game_Screen_update.call(this);
    this.updateBattleCamera();
};

Game_Screen.prototype.startBattleZoom = function(scale, duration) {
    this._zoomScaleTarget = scale;
    this._zoomDuration = duration;
};

Game_Screen.prototype.isZooming = function() {
    return this._zoomDuration > 0;
};

Game_Screen.prototype.setCameraDuration = function(duration) {
    this._cameraDuration = duration;
};

Game_Screen.prototype.updateBattleCamera = function() {
    if (!$gameParty.inBattle()) return;
    if (this._cameraDuration > 0) {
      var d = this._cameraDuration;
      var tx = BattleManager.cameraX();
      var ty = BattleManager.cameraY();
      this._zoomX = (this._zoomX * (d - 1) + tx) / d;
      this._zoomY = (this._zoomY * (d - 1) + ty) / d;
      this._cameraDuration--;
    } else {
      this._zoomX = BattleManager.cameraX();
      this._zoomY = BattleManager.cameraY();
    }
};

Game_Screen.prototype.isBattleCameraPanning = function() {
    if ($gameParty.inBattle()) return this._cameraDuration > 0;
    return false;
};

//=============================================================================
// ConfigManager
//=============================================================================

ConfigManager.battleCamera = true;

Yanfly.ASP3.ConfigManager_makeData = ConfigManager.makeData;
ConfigManager.makeData = function() {
    var config = Yanfly.ASP3.ConfigManager_makeData.call(this);
    config.battleCamera = this.battleCamera;
    return config;
};

Yanfly.ASP3.ConfigManager_applyData = ConfigManager.applyData;
ConfigManager.applyData = function(config) {
    Yanfly.ASP3.ConfigManager_applyData.call(this, config);
    this.battleCamera = this.readConfigBattleCamera(config, 'battleCamera');
};

ConfigManager.readConfigBattleCamera = function(config, name) {
    var value = config[name];
    if (value !== undefined) {
        return value;
    } else {
        return true;
    }
};

//=============================================================================
// Window_Options
//=============================================================================

Yanfly.ASP3.Window_Options_addGeneralOptions =
    Window_Options.prototype.addGeneralOptions;
Window_Options.prototype.addGeneralOptions = function() {
    Yanfly.ASP3.Window_Options_addGeneralOptions.call(this);
    if (!Imported.YEP_OptionsCore) {
      this.addCommand(Yanfly.Param.ASP3CameraOption, 'battleCamera');
    }
};

//=============================================================================
// Window_BattleLog
//=============================================================================

Yanfly.ASP3.Window_BattleLog_updateWaitMode =
    Window_BattleLog.prototype.updateWaitMode;
Window_BattleLog.prototype.updateWaitMode = function() {
    if (this._waitMode === 'camera') {
      if ($gameScreen.isBattleCameraPanning()) return true;
    } else if (this._waitMode === 'zoom') {
      if ($gameScreen.isZooming()) return true;
    }
    return Yanfly.ASP3.Window_BattleLog_updateWaitMode.call(this);
};

Window_BattleLog.prototype.waitForCamera = function() {
    this.setWaitMode('camera');
};

Window_BattleLog.prototype.waitForZoom = function() {
    this.setWaitMode('zoom');
};

//=============================================================================
// Scene_Map
//=============================================================================

Yanfly.ASP3.Scene_Map_onMapLoaded = Scene_Map.prototype.onMapLoaded;
Scene_Map.prototype.onMapLoaded = function() {
    Yanfly.ASP3.Scene_Map_onMapLoaded.call(this);
    $gameScreen.clearZoom();
};

//=============================================================================
// End of File
//=============================================================================
};
