/*:
 * @plugindesc 在战斗回合结束时重置指定变量。
 * @author hcx
 *
 * @param Variable ID
 * @desc 指定在每个战斗回合结束时，需要被重置为0的变量的ID。
 * @type variable
 * @default 1083
 *
 * @help
 * ============================================================================
 * 使用说明
 * ============================================================================
 * 
 * 它会在每个完整的战斗回合结束时，自动将您在插件参数中
 * 设置的那个变量重置为 0。
 * 
 * 您可以在插件管理器中直接修改“Variable ID”参数，
 * 无需再修改代码。
 * 
 * !! 重要 !!
 * 本插件基于 YEP_BattleEngineCore，
 * 请将此插件放置在 YEP_BattleEngineCore 之下！
 *
 *
 *
 */

(function() {

    // 1. 获取插件参数
    var parameters = PluginManager.parameters('Ciels_TurnEndReset');
    var targetVariableId = Number(parameters['Variable ID'] || 1083);

    // 2. 别名原始的回合结束功能
    var _Ciel_BattleManager_endTurn = BattleManager.endTurn;

    // 3. 重写回合结束功能
    BattleManager.endTurn = function() {
        
        // 首先，调用原始功能，保证游戏正常运转
        _Ciel_BattleManager_endTurn.call(this);
        
        // 然后，执行我们自定义的重置逻辑
        // 检查一下ID是否有效，以防万一
        if (targetVariableId > 0) {
            $gameVariables.setValue(targetVariableId, 0);
            
            // (可选) 调试信息
             console.log('回合结束，变量 #' + targetVariableId + ' 已成功重置！');
        }
    };

})();
