//=============================================================================
// Yanfly Engine Plugins - Buffs & States Extension - Extended Damage Over Time
// YEP_X_ExtDoT.js
//=============================================================================

if (Imported.YEP_BattleEngineCore && Imported.YEP_BuffsStatesCore) {

var Imported = Imported || {};
Imported.YEP_X_ExtDoT = true;

var Yanfly = Yanfly || {};
Yanfly.EDoT = Yanfly.EDoT || {};
Yanfly.EDoT.version = 1.02;

//=============================================================================
 /*:
 * @plugindesc v1.02 (Req YEP_BattleEngineCore & YEP_BuffsStatesCore)
 * 轻松创建自定义的持续伤害（DoT）公式和效果。
 * @author Yanfly Engine Plugins + Tigress Collaboration
 *
 * @param ---Defaults---
 * @default
 *
 * @param Regen Animation
 * @parent ---Defaults---
 * @type animation
 * @desc 当创建一个再生状态时，这将是默认的动画。
 * Leave at 0 to play no animation.
 * @default 46
 *
 * @param DoT Animation
 * @type animation
 * @desc 当创建一个DoT状态时，这将是默认的动画。
 * Leave at 0 to play no animation.
 * @default 59
 *
 * @param Default Variance
 * @type number
 * @desc 这是扩展DoT公式的默认方差值。
 * Leave at 0 for no variance.
 * @default 20
 *
 * @param Default Element
 * @type number
 * @desc 这是扩展DoT公式中使用的默认元素。
 * Leave at 0 for no element.
 * @default 0
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * 此插件需要同时使用YEPBattleEngineCore和YEPBuffsStatesCore。请确保此插件在插件列表中位于YEPBattleEngineCore和YEPBuffsStatesCore下方。
  *
 * RPG Maker MV 不提供使用自定义公式来处理任何伤害或持续治疗状态效果的功能。通过使用 Yanfly 的 Buffs &amp; States Core 插件，此插件将允许使用公式来创建自定义的持续伤害或治疗值，并为其配备动画、控制波动，以及元素属性方面的设置。
  *
 * 这是由Tigress和Yanfly合作开发的插件，旨在确保与Yanfly引擎插件库的兼容性。
  *
 * ============================================================================
 * Notetags
 * ============================================================================
 *
 * 将以下注释标签插入到你的状态中，以实现相应的持续伤害效果。
  *
 * State Notetags:
 *
 *    ---
 *
 *   <Regen Animation: x>
 *   <DoT Animation: x>
 * - 这将使状态在通过下面使用的扩展持续伤害公式造成任何治疗或伤害时，播放动画 x。
     *
 *   Examples:
 *     <Regen Animation: 41>  // Play animation 41 when regen occurs
 *     <DoT Animation: 59>    // Play animation 59 when DoT occurs
 *
 * * 注意：只有当它与下面的某个公式一起使用，并且该公式不返回 0 值时，才会发生动画。
     *
 *   ---
 *
 *   <Regen Formula: x>
 * - 这将使受影响的战斗单位每回合恢复 x 点生命值。您可以使用公式或数字值代替 'x'。
     *
 *   Examples:
 *     <Regen Formula: 100>        // Regen 100 HP exactly each turn
 *     <Regen Formula: a.mdf * 2>  // Regen HP equal to the origin's MDF
 *
 *   ---
 *
 *   <DoT Formula: x>
 * - 这将使受影响的战斗单位每回合受到 x 点生命值伤害。您可以使用公式或数字值代替 'x'。
     *
 *   Examples:
 *     <DoT Formula: 100>        // Damage 100 HP exactly each turn
 *     <DoT Formula: a.mat * 2>  // Damage HP equal to the origin's MAT
 *
 *   ---
 *
 *   <Regen Element: x>
 *   <DoT Element: x>
 * - 这将使该状态所造成的治疗/伤害为元素 'x'。
  - 这将考虑目标对该元素的元素抗性。如果此项为空，则不会有元素修正。
  -  *
 *   Examples:
 *     <Regen Element: 4>   // Healing done will be affected by element 4.
 *     <DoT Element: 5>     // Damage done will be affected by element 5.
 *
 *   ---
 *
 *   <Regen Variance: x%>
 *   <DoT Variance: x%>
 * - 你希望该持续伤害效果有多少变化量。将 x 替换为百分比值。如果此项为空，则会默认使用插件参数中的设置。
     *
 *   Examples:
 *     <Regen Variance: 10%>   // Regen will have 10% healing variance
 *     <DoT Variance: 20%>     // DoT will have 20% damage variance
 *
 * ============================================================================
 * Lunatic Mode - Custom DoT Formula
 * ============================================================================
 *
 * 对于有 JavaScript 经验并希望为自定义的持续伤害/治疗状态创建更复杂公式的用户，可以使用以下的标签。
  *
 * State Notetags:
 *
 *   ---
 *
 *   <Custom DoT Formula>
 *    if (a.isActor()) {
 *      value = a.level * 100;
 *      variance = 20;
 *      element = 1;
 *    } else {
 *      value = a.hp / 50;
 *      variance = 10;
 *      element = 2;
 *    }
 *   </Custom DoT Formula>
 * - 伤害将等于“数值”。这是主要由公式单独决定的基础伤害。最终伤害将受到“波动”和值和“元素”值的影响，这些值也可以在此公式中进行更改。如果公式中未包含“波动”或“元素”，它们将使用默认值。如果您要制作治疗效果，请使用下面的标签。
     *
 *   ---
 *
 *   <Custom Regen Formula>
 *    if (a.isActor()) {
 *      value = a.level * 8;
 *      variance = 15;
 *      element = 3;
 *    } else {
 *      value = a.hp / 2;
 *      variance = 5;
 *      element = 4;
 *    }
 *   </Custom Regen Formula>
 * - 治疗效果将等于“数值”。这是主要由公式单独决定的基础治疗效果。最终的治疗效果将受到“波动”和值和“元素”值的影响，这些值也可以在此公式中进行更改。如果公式中未包含“波动”或“元素”，它们将使用默认值。如果您要制作伤害效果，请使用上面的标签。
     *
 * ============================================================================
 * Changelog
 * ============================================================================
 *
 * Version 1.02:
 * - Made DoT effects battle only to prevent errors and crashes.
 *
 * Version 1.01:
 * - Updated for RPG Maker MV version 1.5.0.
 *
 * Version 1.00:
 * - Finished Plugin!
 */
 //=============================================================================

//=============================================================================
// Parameter Variables
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_X_ExtDoT');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.EDoTRegenAni = Number(Yanfly.Parameters['Regen Animation']);
Yanfly.Param.EDoTDamageAni = Number(Yanfly.Parameters['DoT Animation']);
Yanfly.Param.EDoTDefVariance = Number(Yanfly.Parameters['Default Variance']);
Yanfly.Param.EDoTDefElement = Number(Yanfly.Parameters['Default Element']);

//=============================================================================
// DataManager
// ----------------------------------------------------------------------------
// Notetags added by Yanfly
//=============================================================================

Yanfly.EDoT.DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
DataManager.isDatabaseLoaded = function() {
  if (!Yanfly.EDoT.DataManager_isDatabaseLoaded.call(this)) return false;

  if (!Yanfly._loaded_YEP_X_ExtDoT) {
    this.processEDoTNotetags1($dataStates);
    Yanfly._loaded_YEP_X_ExtDoT = true;
  }

  return true;
};

DataManager.processEDoTNotetags1 = function(group) {
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    var notedata = obj.note.split(/[\r\n]+/);

    obj.dotAnimation = 0;
    obj.dotElement = Yanfly.Param.EDoTDefElement;
    obj.dotVariance = Yanfly.Param.EDoTDefVariance;
    var evalMode = 'none';
    obj.dotFormula = '';
    
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(/<(?:REGEN|DOT) ANIMATION:[ ](\d+)>/i)) {
        obj.dotAnimation = parseInt(RegExp.$1);
      } else if (line.match(/<(?:REGEN|REGENERATE) FORMULA:[ ](.*)>/i)) {
        var formula = String(RegExp.$1);
        obj.dotFormula = 'value = Math.max(0, ' + formula + ');\n';
        obj.dotFormula += 'healing = true;'
        if (obj.dotAnimation === 0) {
          obj.dotAnimation = Yanfly.Param.EDoTRegenAni;
        }
      } else if (line.match(/<(?:DOT|DAMAGE OVER TIME) FORMULA:[ ](.*)>/i)) {
        var formula = String(RegExp.$1);
        obj.dotFormula = 'value = Math.max(0, ' + formula + ');\n';
        obj.dotFormula += 'healing = false;'
        if (obj.dotAnimation === 0) {
          obj.dotAnimation = Yanfly.Param.EDoTDamageAni;
        }
      } else if (line.match(/<(?:REGEN|DOT) VARIANCE:[ ](\d+)([%％])>/i)) {
        obj.dotVariance = parseInt(RegExp.$1);
      } else if (line.match(/<(?:REGEN|DOT) ELEMENT:[ ](\d+)>/i)) {
        obj.dotElement = parseInt(RegExp.$1);
      } else if (line.match(/<(?:CUSTOM REGEN FORMULA)>/i)) {
        evalMode = 'custom dot formula';
      } else if (line.match(/<\/(?:CUSTOM REGEN FORMULA)>/i)) {
        obj.dotFormula += 'healing = true';
        evalMode = 'none';
      } else if (line.match(/<(?:CUSTOM DOT FORMULA)>/i)) {
        evalMode = 'custom dot formula';
      } else if (line.match(/<\/(?:CUSTOM DOT FORMULA)>/i)) {
        obj.dotFormula += 'healing = false';
        evalMode = 'none';
      } else if (evalMode === 'custom dot formula') {
        obj.dotFormula += line + '\n';
      }
    }
  }
};

//=============================================================================
// Game_Battler
// ----------------------------------------------------------------------------
// Compatibility with YEP_BuffsStatesCore
//=============================================================================

Yanfly.EDoT.Game_Battler_regenerateAll = Game_Battler.prototype.regenerateAll;
Game_Battler.prototype.regenerateAll = function() {
  if (this.isAlive()) this.processDamageOverTimeStates();
  Yanfly.EDoT.Game_Battler_regenerateAll.call(this);
};

Game_Battler.prototype.processDamageOverTimeStates = function() {
  if (!$gameParty.inBattle()) return;
  var result = JsonEx.makeDeepCopy(this._result);
  var states = this.states();
  while (states.length > 0) {
    var state = states.shift();
    if (state) {
      this.processDamageOverTimeStateEffect(state);
    }
  }
  this._result = result;
};

Game_Battler.prototype.processDamageOverTimeStateEffect = function(state) {
  var stateId = state.id;
  var state = $dataStates[stateId];
  if (!state) return;
  if (state.dotFormula === '') return;
  var a = this.stateOrigin(stateId);
  var b = this;
  var user = this;
  var target = this;
  var origin = this.stateOrigin(stateId);
  var s = $gameSwitches._data;
  var v = $gameVariables._data;
  var healing = false;
  var variance = state.dotVariance;
  var element = state.dotElement;
  var code = state.dotFormula;
  try {
    eval(code);
    if (healing) {
      value = Math.abs(Math.max(0, value));
    } else {
      value = Math.abs(Math.max(0, value)) * -1;
    }
    value = this.applyDamageOverTimeVariance(value, variance);
    value = this.applyDamageOverTimeElement(value, element);
    value = Math.round(value);
    if (value !== 0) {
      this.clearResult();
      this.gainHp(value);
      this.startDamagePopup();
      if (state.dotAnimation > 0) {
        this.startAnimation(state.dotAnimation);
      }
      if (this.isDead()) {
        this.performCollapse();
      }
      this.clearResult();
    }
  } catch (e) {
    Yanfly.Util.displayError(e, code, 'CUSTOM DOT ' + stateId + ' CODE ERROR');
  }
};

Game_Battler.prototype.applyDamageOverTimeVariance = function(damage, vari) {
  if (vari === 0) return damage;
  var variance = vari;
  var amp = Math.floor(Math.max(Math.abs(damage) * variance / 100, 0));
  var v = Math.randomInt(amp + 1) + Math.randomInt(amp + 1) - amp;
  return damage >= 0 ? damage + v : damage - v;
};

Game_Battler.prototype.applyDamageOverTimeElement = function(damage, element) {
  if (element === 0) return damage;
  return damage * this.elementRate(element);
};

//=============================================================================
// Utilities
// ----------------------------------------------------------------------------
// From Yanfly's Utility Library
//=============================================================================

Yanfly.Util = Yanfly.Util || {};

Yanfly.Util.displayError = function(e, code, message) {
  console.log(message);
  console.log(code || 'NON-EXISTENT');
  console.error(e);
  if (Utils.isNwjs() && Utils.isOptionValid('test')) {
    if (!require('nw.gui').Window.get().isDevToolsOpen()) {
      require('nw.gui').Window.get().showDevTools();
    }
  }
};

//=============================================================================
// End of File
//=============================================================================
} else {

var text = '================================================================\n';
text += 'YEP_X_ExtDoT requires YEP_BattleEngineCore and ';
text += 'YEP_BuffsStatesCoreto be at the latest version to run properly. '
text += '\n\nPlease go to www.yanfly.moe and update to the latest version for ';
text += 'the YEP_BattleEngineCore and YEP_BuffsStatesCore plugins.\n';
text += '================================================================\n';
console.log(text);
require('nw.gui').Window.get().showDevTools();

}; // Imported.YEP_BuffsStatesCore