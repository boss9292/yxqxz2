/*:
 * @plugindesc 种植系统扩展 v1.0
 * @author ZZ
 * @help
 * 
 * 种植系统扩展
 * ============
 * 
 * 功能说明：
 * 种植系统扩展插件，为种植系统提供物品选择优化功能。
 * 当选择特定变量时，只显示对应的种植系统物品，避免物品过多难以选择的问题。
 * 
 * 工作原理：
 * 1. 检测物品选择时的变量ID
 * 2. 如果是种子/浇水/施肥变量，则只显示对应物品
 * 3. 其他情况使用原生物品类型筛选
 * 
 * 使用方法：
 * 在事件中使用"选择物品"命令，设置对应的变量ID即可：
 * - 变量1072：只显示种子物品
 * - 变量1073：只显示浇水工具
 * - 变量1074：只显示施肥物品
 * 
 * 插件参数说明：
 * - seedVariableId: 种子选择变量ID
 * - waterVariableId: 浇水工具选择变量ID  
 * - fertilizeVariableId: 施肥物品选择变量ID
 * 
 * 版本历史：
 * v1.0 - 初始版本，实现物品选择优化功能，为未来扩展预留空间
 * 
 * @param seedVariableId
 * @desc 种子选择变量ID
 * @type number
 * @default 1072
 * 
 * @param waterVariableId
 * @desc 浇水工具选择变量ID
 * @type number
 * @default 1073
 * 
 * @param fertilizeVariableId
 * @desc 施肥物品选择变量ID
 * @type number
 * @default 1074
 * 
 * @param enableDebug
 * @desc 启用调试日志
 * @type boolean
 * @default false
 */

(function() {
    'use strict';
    
    // 获取插件参数
    var parameters = PluginManager.parameters('ZZ_PlantSystemExtension');
    var seedVariableId = Number(parameters['seedVariableId'] || 1072);
    var waterVariableId = Number(parameters['waterVariableId'] || 1073);
    var fertilizeVariableId = Number(parameters['fertilizeVariableId'] || 1074);
    var enableDebug = parameters['enableDebug'] === 'true';
    
    // 调试日志函数
    function debugLog(message) {
        if (enableDebug) {
            console.log('[PlantSystemExtension] ' + message);
        }
    }
    
    // 种植系统物品ID列表（从Plants_System_5M7.js获取）
    var SEEDS_ITEM_LIST = [981, 982, 983, 984, 985, 986];
    var WATER_ITEM_LIST = [992, 993];
    var FERTILIZE_ITEM_LIST = [998, 999];
    
    // 保存原始的Window_EventItem.includes方法
    var _Window_EventItem_includes = Window_EventItem.prototype.includes;
    
    /**
     * 重写物品筛选逻辑
     * @param {Object} item - 物品对象
     * @returns {boolean} 是否包含该物品
     */
    Window_EventItem.prototype.includes = function(item) {
        var variableId = $gameMessage.itemChoiceVariableId();
        var itypeId = $gameMessage.itemChoiceItypeId();
        
        debugLog('物品选择 - 变量ID: ' + variableId + ', 物品类型ID: ' + itypeId + ', 物品: ' + (item ? item.name : 'null'));
        
        // 检查是否为种植系统专用变量
        if (variableId === seedVariableId) {
            debugLog('种子选择模式 - 物品ID: ' + (item ? item.id : 'null'));
            var isSeed = item && SEEDS_ITEM_LIST.includes(item.id);
            debugLog('是否为种子: ' + isSeed);
            return isSeed;
        } else if (variableId === waterVariableId) {
            debugLog('浇水工具选择模式 - 物品ID: ' + (item ? item.id : 'null'));
            var isWaterTool = item && WATER_ITEM_LIST.includes(item.id);
            debugLog('是否为浇水工具: ' + isWaterTool);
            return isWaterTool;
        } else if (variableId === fertilizeVariableId) {
            debugLog('施肥物品选择模式 - 物品ID: ' + (item ? item.id : 'null'));
            var isFertilize = item && FERTILIZE_ITEM_LIST.includes(item.id);
            debugLog('是否为施肥物品: ' + isFertilize);
            return isFertilize;
        }
        
        // 其他变量使用原始筛选逻辑
        debugLog('使用原始筛选逻辑');
        return _Window_EventItem_includes.call(this, item);
    };
    
    // 插件初始化完成日志
    debugLog('种植系统扩展插件已加载');
    debugLog('种子变量ID: ' + seedVariableId + ', 浇水变量ID: ' + waterVariableId + ', 施肥变量ID: ' + fertilizeVariableId);
    
})();
