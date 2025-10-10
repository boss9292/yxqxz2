/*:
 * @plugindesc 状态保护系统 v1.0 (兼容YEP_BuffsStatesCore)
 * @author hcx
 * 
 * @param Protection State ID
 * @desc 用作保护标记的状态ID
 * @default 451
 * 
 * @help
 * 指定状态存在时，阻止其他所有状态（包括buff）的回合倒计时
 */

(function() {
    
    var parameters = PluginManager.parameters('StateProtection');
    var PROTECTION_STATE_ID = Number(parameters['Protection State ID'] || 451);
    
    // 拦截YEP的状态倒计时处理（包括buff）
    var _Game_BattlerBase_updateStateTurnTiming = Game_BattlerBase.prototype.updateStateTurnTiming;
    Game_BattlerBase.prototype.updateStateTurnTiming = function(timing) {
        // 如果有保护状态
        if (this.isStateAffected(PROTECTION_STATE_ID)) {
            // 只处理保护状态自身
            var state = $dataStates[PROTECTION_STATE_ID];
            if (state && state.autoRemovalTiming === timing) {
                if (this._stateTurns[PROTECTION_STATE_ID] > 0) {
                    this._stateTurns[PROTECTION_STATE_ID]--;
                    if (this._stateTurns[PROTECTION_STATE_ID] <= 0) {
                        this.removeState(PROTECTION_STATE_ID);
                    }
                }
            }
            // 跳过其他所有状态和buff的处理
            return;
        }
        
        // 正常处理
        _Game_BattlerBase_updateStateTurnTiming.call(this, timing);
    };
    
})();