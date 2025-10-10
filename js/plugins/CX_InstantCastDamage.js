/*:
 * @plugindesc 额外行动伤害倍率插件 v2.1 Debug
 * @author hcx
 * 
 * @param State ID
 * @desc 触发倍率的状态ID
 * @default 451
 * 
 * @param Times Variable
 * @desc 存储触发次数的变量ID
 * @default 1083
 * 
 * @param Multiplier 1
 * @desc 第1次连击的伤害倍率
 * @default 1.5
 * 
 * @param Multiplier 2
 * @desc 第2次连击的伤害倍率
 * @default 2
 * 
 * @param Multiplier 3
 * @desc 第3次连击的伤害倍率
 * @default 3
 * 
 * @param Multiplier 4
 * @desc 第4次连击的伤害倍率
 * @default 5
 * 
 * @help
 * 调试版本
 */

(function() {
    
    console.log("===== InstantCastDamage 插件开始加载 =====");
    
    // 获取插件参数
    var parameters = PluginManager.parameters('InstantCastDamage');
    console.log("插件参数:", parameters);
    
    var STATE_ID = Number(parameters['State ID'] || 451);
    var TIMES_VAR = Number(parameters['Times Variable'] || 1083);
    
    // 获取倍率参数
    var MULTIPLIERS = {
        1: Number(parameters['Multiplier 1'] || 1.5),
        2: Number(parameters['Multiplier 2'] || 2),
        3: Number(parameters['Multiplier 3'] || 3),
        4: Number(parameters['Multiplier 4'] || 5)
    };
    
    console.log("配置:", {
        STATE_ID: STATE_ID,
        TIMES_VAR: TIMES_VAR,
        MULTIPLIERS: MULTIPLIERS
    });
    
    // 保存原始函数
    var _Game_Action_makeDamageValue = Game_Action.prototype.makeDamageValue;
    
    // 重写函数
    Game_Action.prototype.makeDamageValue = function(target, critical) {
        console.log("===== makeDamageValue 被调用 =====");
        console.log("施放者:", this.subject().name());
        console.log("目标:", target.name());
        console.log("技能:", this.item().name);
        
        // 检查状态
        var hasState = this.subject().isStateAffected(STATE_ID);
        console.log("是否有状态" + STATE_ID + ":", hasState);
        console.log("当前所有状态:", this.subject()._states);
        
        var value = _Game_Action_makeDamageValue.call(this, target, critical);
        console.log("原始伤害值:", value);
        
        if (hasState) {
            console.log("检测到状态，准备应用倍率");
            var times = $gameVariables.value(TIMES_VAR);
            console.log("连击次数(变量" + TIMES_VAR + "):", times);
            
            var multiplier = MULTIPLIERS[times] || 1.0;
            console.log("应用倍率:", multiplier);
            
            var newValue = Math.round(value * multiplier);
            console.log("最终伤害:", newValue);
            
            return newValue;
        }
        
        return value;
    };
       
})();