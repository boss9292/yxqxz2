/*:
 * @plugindesc 额外行动辅助插件 v1.9 (禁用敌人触发)
 * @author hcx
 *
 * @param Required Skill Level
 * @desc 触发额外行动所需的技能等级
 * @default 9
 *
 * @param Protection State ID
 * @desc 保护状态的ID
 * @default 451
 *
 * @param Common Event ID
 * @desc 触发时执行的公共事件ID
 * @default 1201
 *
 * @param Max Times Variable
 * @desc 存储最大触发次数的变量ID
 * @default 1082
 *
 * @param Current Times Variable
 * @desc 存储当前触发次数的变量ID
 * @default 1083
 *
 * @param Enable For Enemies
 * @desc 是否允许敌人触发即时行动 (true/false)
 * @default false
 *
 * @help
 * 使用方法：在技能备注栏添加
 * <Instant Eval>
 * instant = checkInstantCast.call(user, 0.8, 121, 122, 123);
 * </Instant Eval>
 *
 * v1.9 更新：
 * - 新增"Enable For Enemies"参数控制敌人是否能触发
 * - 默认禁止敌人触发即时行动
 */

(function() {

    // 获取插件参数
    var parameters = PluginManager.parameters('InstantCastHelper');
    var REQUIRED_SKILL_LEVEL = Number(parameters['Required Skill Level'] || 9);
    var PROTECTION_STATE_ID = Number(parameters['Protection State ID'] || 451);
    var COMMON_EVENT_ID = Number(parameters['Common Event ID'] || 1201);
    var MAX_TIMES_VAR = Number(parameters['Max Times Variable'] || 1082);
    var CURRENT_TIMES_VAR = Number(parameters['Current Times Variable'] || 1083);
    var ENABLE_FOR_ENEMIES = String(parameters['Enable For Enemies'] || 'false').toLowerCase() === 'true';

    // 直接挂载到window对象（确保全局可访问）
    window.checkInstantCast = function(chance, levelVarId, profVarId, maxProfVarId) {
        console.log("checkInstantCast called with:", arguments);

        // 获取user对象（从this上下文）
        var user = this;

        // ===== 新增：敌人检测 =====
        if (user && user.isEnemy && user.isEnemy()) {
            if (!ENABLE_FOR_ENEMIES) {
                console.log("🚫 敌人触发被阻止");
                user._instantCastAction = 'remove';
                return false;
            }
            console.log("⚠️ 敌人触发已允许（插件参数开启）");
        }
        // ========================

        // 获取变量值
        var skillLevel = $gameVariables.value(levelVarId);
        var skillProficiency = $gameVariables.value(profVarId);
        var maxProficiency = $gameVariables.value(maxProfVarId);

        console.log("Skill check:", {
            level: skillLevel + "/" + REQUIRED_SKILL_LEVEL,
            proficiency: skillProficiency + "/" + maxProficiency
        });

        // 检查技能条件
        if (skillLevel != REQUIRED_SKILL_LEVEL || skillProficiency != maxProficiency) {
            // 技能条件不满足，标记需要移除状态和清零
            user._instantCastAction = 'remove';
            return false;
        }

        // 检查触发条件
        var maxTimes = $gameVariables.value(MAX_TIMES_VAR);
        var currentTimes = $gameVariables.value(CURRENT_TIMES_VAR);

        if (Math.random() < chance && currentTimes < maxTimes) {
            // 触发成功，标记需要添加状态和增加变量
            user._instantCastAction = 'add';
            // 不立即修改变量，而是保存要增加的值
            user._instantCastCurrentTimes = currentTimes;
            $gameTemp.reserveCommonEvent(COMMON_EVENT_ID);
            console.log("InstantCast触发，将在updateStateActionEnd前增加变量1083");
            return true;
        } else {
            // 触发失败，标记需要移除状态和清零
            user._instantCastAction = 'remove';
            if (currentTimes >= maxTimes) {
                console.log("达到最大次数，将移除状态并清零");
            } else {
                console.log("概率未触发，将移除状态并清零");
            }
            return false;
        }
    };

    // 重写updateStateActionEnd，在原始处理前先处理状态451和变量1083
    var _Game_Battler_updateStateActionEnd = Game_BattlerBase.prototype.updateStateActionEnd;
    Game_Battler.prototype.updateStateActionEnd = function() {
        // 先处理InstantCast的状态451和变量1083逻辑
        if (this._instantCastAction) {
            if (this._instantCastAction === 'add') {
                // 添加状态451并增加变量1083
                this.addState(PROTECTION_STATE_ID);
                var newValue = this._instantCastCurrentTimes + 1;
                $gameVariables.setValue(CURRENT_TIMES_VAR, newValue);
                console.log("updateStateActionEnd前：添加状态" + PROTECTION_STATE_ID);
                console.log("updateStateActionEnd前：变量1083 = " + newValue);

            } else if (this._instantCastAction === 'remove') {
                // 移除状态451并清零变量1083
                if (this.isStateAffected(PROTECTION_STATE_ID)) {
                    this.removeState(PROTECTION_STATE_ID);
                    console.log("updateStateActionEnd前：移除状态" + PROTECTION_STATE_ID);
                }
                $gameVariables.setValue(CURRENT_TIMES_VAR, 0);
                console.log("updateStateActionEnd前：清零变量1083");
            }

            // 清除标记
            this._instantCastAction = null;
            this._instantCastCurrentTimes = null;
        }

        // 然后执行原始的updateStateActionEnd（包括StateProtection等）
        _Game_Battler_updateStateActionEnd.call(this);
    };

})();