/*:
 * ======================================================================
 * 插件描述
 * ----------------------------------------------------------------------
 * @plugindesc Lagomoro任务系统 V14.0.1 正式版
 * @author Lagomoro
 * ======================================================================
 * 插件参数
 * ----------------------------------------------------------------------
 * @param 数据库存储路径
 * @type text
 * @desc 数据库的存储路径，支持.xls .xlsx .xlsm .xlsb .json格式
 * @default data/Lagomoro_Mission.xlsx
 * 
 * @param 是否推送任务信息
 * @type boolean
 * @off 不推送
 * @on 推送
 * @desc 在任务状态发生变动时是否向玩家推送变动消息。（V13.0.0 Build 该功能禁用）
 * @default true
 * 
 * @param 推送文字设置
 * @type text
 * @desc 推送文字相关设置列表。
 * @default
 * 
 * @param 获得任务时的文字（禁用）
 * @parent 推送文字设置
 * @type text
 * @desc 获得任务时推送的文字，%1表示任务名字。【触发：重置或者注册一个非隐藏任务，或者任务解除隐藏时】
 * @default 获得任务：“%1”
 *
 * @param 完成任务时的文字
 * @parent 推送文字设置
 * @type text
 * @desc 完成任务时推送的文字，%1表示任务名字。【触发：任务完成】
 * @default 完成任务：“%1”
 *
 * @param 任务步骤改变时的文字(禁用)
 * @parent 推送文字设置
 * @type text
 * @desc 改变任务步骤时推送的文字，%1表示任务步骤名字，%2表示进度。【触发：任务步骤改变】
 * @default %1(%2)
 * 
 * @param 获得奖励时的文字
 * @parent 推送文字设置
 * @type text
 * @desc 获得任务奖励时推送的文字，%1表示奖励名字，%2表示数量。【触发：任务步骤改变】
 * @default 获得 %1 * %2
 *
 * @param 金币单位
 * @parent 推送文字设置
 * @type text
 * @desc 推送的金币单位
 * @default 金币
 *
 * @param 经验单位
 * @parent 推送文字设置
 * @type text
 * @desc 推送的经验单位
 * @default 经验
 *
 * @param 困难度文字列表
 * @type text[]
 * @desc 多种困难度的文字列表，与数据库中 difficulty 的数字对应。
 * @default ["简单","一般","中等","困难","超困难！"]
 * 
 * @param 任务菜单设置
 * @type text
 * @desc 任务菜单相关设置列表。
 * @default
 * 
 * @param 上边距
 * @parent 任务菜单设置
 * @type number
 * @min 0
 * @max 50
 * @desc 任务菜单的上边距，填写范围为0-50。
 * @default 20
 * 
 * @param 下边距
 * @parent 任务菜单设置
 * @type number
 * @min 0
 * @max 50
 * @desc 任务菜单的下边距，填写范围为0-50。
 * @default 20
 * 
 * @param 左边距
 * @parent 任务菜单设置
 * @type number
 * @min 0
 * @max 50
 * @desc 任务菜单的左边距，填写范围为0-50。
 * @default 50
 * 
 * @param 右边距
 * @parent 任务菜单设置
 * @type number
 * @min 0
 * @max 50
 * @desc 任务菜单的右边距，填写范围为0-50。
 * @default 50
 * 
 * @param 章节列表宽度
 * @parent 任务菜单设置
 * @type number
 * @min 200
 * @max 300
 * @desc 章节列表的宽度，填写范围为200-300。
 * @default 240
 * 
 * @param 菜单显示名称
 * @parent 任务菜单设置
 * @type text
 * @desc 在菜单中显示的名称
 * @default 任务
 * 
 * @param 地图任务窗口设置
 * @type text
 * @desc 地图任务窗口相关设置列表。
 * @default
 *
 * @param 左右位置初始状态
 * @parent 地图任务窗口设置
 * @type boolean
 * @off 靠右
 * @on 靠左
 * @desc 地图任务窗口左右位置初始状态，是紧靠窗口左侧还是右侧。该选项可以在游戏中由玩家设置。
 * @default true
 * 
 * @param 上下位置初始状态
 * @parent 地图任务窗口设置
 * @type number
 * @min 0
 * @max 10
 * @desc 地图任务窗口上下位置初始状态，将屏幕纵向分成10份,填写范围为0-10。该选项可以在游戏中由玩家设置。
 * @default 5
 *
 * @param 窗口宽度
 * @parent 地图任务窗口设置
 * @type number
 * @min 200
 * @max 300
 * @desc 地图任务窗口的宽度数值，填写范围为200-300。
 * @default 260
 * 
 * @param 窗口背景颜色
 * @parent 地图任务窗口设置
 * @type text
 * @desc 地图任务窗口的背景颜色，请以rgba(0-255,0-255,0-255,0-1)的格式填写。
 * @default rgba(0,0,0,0.4)
 * 
 * @param 系统皮肤透明度
 * @parent 地图任务窗口设置
 * @type number
 * @min 0
 * @max 255
 * @desc 决定任务窗口系统皮肤透明度，填写范围为0-255，如果为0，不会加载皮肤。
 * @default 0
 * 
 * @help 
 * ======================================================================
 * Lagomoro新版任务系统 功能最强大的任务系统！
 * https://github.com/Lagomoro/Lagomoro-Mission-MV
 * ----------------------------------------------------------------------
 * 帮助详情请参阅chm使用手册
 * ======================================================================
 * 本插件须遵守的规约：
 * ----------------------------------------------------------------------
 * 本插件的唯一作者为 Lagomoro。作者拥有著作权、及其他一切合法权益。您只拥有使用权。
 * 在遵守本使用规约的前提下，本插件允许用于商业发布和非商业用途的游戏。
 * 您不可以以任何形式将本插件、二次修改后的本插件以您的名义单独发布到任何平台上。
 * Lagomoro仅允许插件转载（需注明作者 Lagomoro，并将插件本体和该帮助文档一起转载）
 * 以及将二次修改后的插件用在您自己的游戏中。
 * 如果您的游戏中使用了此插件，该游戏必须包含感谢名单，
 * 且其中的醒目位置必须包含Lagomoro，或者注明使用了Lagomoro任务系统。
 * 该列表中未说明的其他使用条例，Lagomoro任务系统遵守 Apache 2.0 License 使用规约。
 * 有关于Apache 2.0 License，请参考http://www.apache.org/licenses/LICENSE-2.0.html。
 * ======================================================================
 * 外部库引用声明
 * ----------------------------------------------------------------------
 * Lagomoro_Mission.js 引用了外部库 js-xlsx。
 * 有关于该外部库的相关信息，请参考 Github 上的 js-xlsx。
 * 网页链接：http://github.com/SheetJS/js-xlsx
 * js-xlsx 遵守 Apache 2.0 License 使用规约。
 * 有关于Apache 2.0 License，请参考http://www.apache.org/licenses/LICENSE-2.0.html。
 * ======================================================================
 */

// ======================================================================
// * 注册变量
// ----------------------------------------------------------------------
var Lagomoro = Lagomoro || {};
Lagomoro.Mission = Lagomoro.Mission || {};
Lagomoro.Mission.Parameters = PluginManager.parameters('Lagomoro_Mission');

// ======================================================================
// * 全局错误处理器 - 处理任务ID相关的ReferenceError
// ----------------------------------------------------------------------
(function() {
    'use strict';
    
    // 方案一：强力全局错误处理器
    var originalConsoleError = console.error;
    var originalWindowOnError = window.onerror;
    
    // 全局错误捕获
    window.onerror = function(message, source, lineno, colno, error) {
        if (error instanceof ReferenceError && 
            error.message.includes('is not defined') &&
            source && source.includes('rpg_objects.js')) {
            
            var match = error.message.match(/(\S+) is not defined/);
            if (match && match[1]) {
                var undefinedVar = match[1];
                if (/[\u4e00-\u9fa5]/.test(undefinedVar) && undefinedVar.length <= 10) {
                    console.warn('Lagomoro_Mission: 全局捕获未定义的任务ID "' + undefinedVar + '"');
                    Lagomoro.Mission.handleMissingMissionGlobal(undefinedVar);
                    return true; // 阻止错误传播
                }
            }
        }
        
        // 如果不是任务相关错误，调用原始处理器
        if (originalWindowOnError) {
            return originalWindowOnError.call(this, message, source, lineno, colno, error);
        }
        return false;
    };
    
    // 保存原始的Game_Interpreter.command111方法（作为备用方案）
    var _Game_Interpreter_command111 = Game_Interpreter.prototype.command111;
    
    // 延迟重写，确保在其他插件之后执行
    // 暂时禁用以测试是否影响敌群事件页触发
    /*
    setTimeout(function() {
        // 保存当前的command111方法（可能已被其他插件修改）
        var _Current_Game_Interpreter_command111 = Game_Interpreter.prototype.command111;
        
        // 重写条件分歧方法以添加错误处理
        Game_Interpreter.prototype.command111 = function(params) {
            try {
                return _Current_Game_Interpreter_command111.call(this, params);
            } catch (error) {
                // 处理ReferenceError
                if (error instanceof ReferenceError && error.message.includes('is not defined')) {
                    var match = error.message.match(/(\S+) is not defined/);
                    if (match && match[1]) {
                        var undefinedVar = match[1];
                        // 检查是否为中文字符（可能的任务ID）
                        if (/[\u4e00-\u9fa5]/.test(undefinedVar) && undefinedVar.length <= 10) {
                            console.warn('Lagomoro_Mission: 条件分歧中检测到未注册的任务ID "' + undefinedVar + '"');
                            return Lagomoro.Mission.handleMissingMission(undefinedVar);
                        }
                    }
                }
                // 如果不是任务相关的错误，重新抛出
                throw error;
            }
        };
        
        console.log('Lagomoro_Mission: 延迟错误处理器已安装');
    }, 100);
    */
    console.log('Lagomoro_Mission: command111修改已暂时禁用（测试敌群事件页问题）');
    
    // 错误缓存，避免重复提示
    Lagomoro.Mission._errorCache = {};
    Lagomoro.Mission._lastErrorTime = 0;
    
    // 全局任务缺失处理器（用于全局错误捕获）
    Lagomoro.Mission.handleMissingMissionGlobal = function(missionId) {
        var currentTime = Date.now();
        var cacheKey = missionId;
        
        // 防止重复提示（5秒内相同错误只提示一次）
        if (Lagomoro.Mission._errorCache[cacheKey] && 
            currentTime - Lagomoro.Mission._errorCache[cacheKey] < 5000) {
            return;
        }
        
        Lagomoro.Mission._errorCache[cacheKey] = currentTime;
        
        // 显示带选择的提示
        setTimeout(function() {
            try {
                Lagomoro.Mission.showMissionErrorDialog(missionId);
            } catch(e) {
                console.warn('Lagomoro_Mission: 无法显示任务错误对话框');
            }
        }, 200);
    };
    
    // 显示任务错误对话框
    Lagomoro.Mission.showMissionErrorDialog = function(missionId) {
        // 暂停事件处理
        if ($gameMap && $gameMap._interpreter) {
            $gameMap._interpreter._waitCount = 1;
        }
        
        // 清除消息队列
        $gameMessage.clear();
        
        // 显示错误消息
        $gameMessage.add('\\C[1]还未接到这个任务：' + missionId + '\\C[0]');
        $gameMessage.add('\\C[6]该任务可能尚未开放或需要完成前置条件\\C[0]');
        $gameMessage.add('\\C[7]点击确定返回地图\\C[0]');
        
        // 设置确定按钮，点击后直接返回地图
        $gameMessage.setChoices(['确定'], 0, -1);
        $gameMessage.setChoiceCallback(function(n) {
            // 直接强制返回地图场景
            Lagomoro.Mission.forceReturnToMap();
        });
    };
    
    // 停止当前事件
    Lagomoro.Mission.stopCurrentEvent = function() {
        try {
            // 停止所有解释器
            if ($gameMap && $gameMap._interpreter) {
                $gameMap._interpreter.clear();
                $gameMap._interpreter._index = 9999; // 强制跳到事件末尾
            }
            
            // 清除等待状态
            if ($gamePlayer) {
                $gamePlayer._moveRouteForcing = false;
                $gamePlayer.setThrough(false);
            }
            
            console.log('Lagomoro_Mission: 已停止当前事件');
        } catch (e) {
            console.warn('Lagomoro_Mission: 停止事件时出错:', e);
        }
    };
    
    // 强制返回地图场景
    Lagomoro.Mission.forceReturnToMap = function() {
        try {
            // 停止当前事件
            this.stopCurrentEvent();
            
            // 如果不在地图场景，强制切换
            if (SceneManager._scene && !(SceneManager._scene instanceof Scene_Map)) {
                SceneManager.goto(Scene_Map);
            }
            
            // 清除所有窗口和对话
            if (SceneManager._scene && SceneManager._scene._messageWindow) {
                SceneManager._scene._messageWindow.close();
            }
            
            console.log('Lagomoro_Mission: 已强制返回地图');
        } catch (e) {
            console.warn('Lagomoro_Mission: 返回地图时出错:', e);
        }
    };
    
    // 任务缺失处理器
    Lagomoro.Mission.handleMissingMission = function(missionId) {
        var currentTime = Date.now();
        var cacheKey = missionId + '_smart';
        
        // 防止重复处理（3秒内相同错误只处理一次）
        if (Lagomoro.Mission._errorCache[cacheKey] && 
            currentTime - Lagomoro.Mission._errorCache[cacheKey] < 3000) {
            return false; // 直接返回false，让条件分歧走else分支
        }
        
        Lagomoro.Mission._errorCache[cacheKey] = currentTime;
        
        // 1. 检查是否为已知的任务类别
        var knownCategories = ['限定武学', '主线任务', '支线任务', '特殊任务', '隐藏任务'];
        if (knownCategories.indexOf(missionId) !== -1) {
            // 2. 尝试查找相关任务
            var relatedMissions = Lagomoro.Mission.findRelatedMissions(missionId);
            
            if (relatedMissions.length > 0) {
                // 3a. 如果找到相关任务，检查是否有可用的
                var availableMission = relatedMissions.find(function(mission) {
                    return $gameSystem.missionExist(mission) && !$gameSystem.isMissionHide(mission);
                });
                
                if (availableMission) {
                    // 有可用任务，返回true
                    return true;
                } else {
                    // 3b. 没有可用任务，显示选择对话
                    setTimeout(function() {
                        Lagomoro.Mission.showSmartMissionDialog(missionId, '相关任务暂未开放');
                    }, 100);
                    return false;
                }
            } else {
                // 4. 没有找到相关任务，显示选择对话
                setTimeout(function() {
                    Lagomoro.Mission.showSmartMissionDialog(missionId, '相关任务暂未接到');
                }, 100);
                return false;
            }
        } else {
            // 5. 未知任务类别，显示选择对话
            setTimeout(function() {
                Lagomoro.Mission.showSmartMissionDialog(missionId, '未知任务类型');
            }, 100);
            return false;
        }
    };
    
    // 智能任务错误对话框
    Lagomoro.Mission.showSmartMissionDialog = function(missionId, reason) {
        // 暂停事件处理
        if ($gameMap && $gameMap._interpreter) {
            $gameMap._interpreter._waitCount = 1;
        }
        
        // 清除消息队列
        $gameMessage.clear();
        
        // 显示智能分析结果
        $gameMessage.add('\\C[3]任务分析：' + missionId + '\\C[0]');
        $gameMessage.add('\\C[6]状态：' + reason + '\\C[0]');
        $gameMessage.add('\\C[7]建议：完成前置任务或稍后再试\\C[0]');
        $gameMessage.add('\\C[7]点击确定返回地图\\C[0]');
        
        // 设置确定按钮，点击后直接返回地图
        $gameMessage.setChoices(['确定'], 0, -1);
        $gameMessage.setChoiceCallback(function(n) {
            // 直接强制返回地图场景
            Lagomoro.Mission.forceReturnToMap();
        });
    };
    
    // 查找相关任务的辅助方法
    Lagomoro.Mission.findRelatedMissions = function(categoryName) {
        var relatedMissions = [];
        try {
            // 遍历所有已加载的任务数据
            if (Lagomoro_Xlsx._data && Lagomoro_Xlsx._data.length > 0) {
                for (var i = 0; i < Lagomoro_Xlsx._data.length; i++) {
                    var mission = Lagomoro_Xlsx._data[i];
                    if (mission && mission.name && mission.name.indexOf(categoryName) !== -1) {
                        relatedMissions.push(mission.chapter + '.' + mission.id);
                    }
                }
            }
        } catch (e) {
            console.warn('Lagomoro_Mission: 查找相关任务时出错:', e);
        }
        return relatedMissions;
    };
    
    // 移除全局eval拦截，因为它会影响其他插件的正常功能
    // 只在Game_Interpreter的条件分歧中处理任务相关错误就足够了
    
    console.log('Lagomoro_Mission: 任务系统错误处理器已加载');
})();
// ----------------------------------------------------------------------
Lagomoro.Mission.PATH               = String(Lagomoro.Mission.Parameters['数据库存储路径']        || 'data/Lagomoro_Mission.xlsx');
Lagomoro.Mission.CANTOAST           = Boolean(Lagomoro.Mission.Parameters['是否推送任务信息']     || true);
Lagomoro.Mission.TOAST              = Lagomoro.Mission.TOAST                                     || {};
Lagomoro.Mission.TOAST.GETMIS       = String(Lagomoro.Mission.Parameters['获得任务时的文字']        || '获得任务：“%1”');
Lagomoro.Mission.TOAST.COMPLETEMIS  = String(Lagomoro.Mission.Parameters['完成任务时的文字']        || '完成任务：“%1”');
Lagomoro.Mission.TOAST.CHANGEMIS    = String(Lagomoro.Mission.Parameters['任务步骤改变时的文字']    || '%1(%2)');
Lagomoro.Mission.TOAST.REWARDMIS    = String(Lagomoro.Mission.Parameters['获得奖励时的文字']       || '获得 %1 * %2');
Lagomoro.Mission.TOAST.GOLD         = String(Lagomoro.Mission.Parameters['金币单位']              || '金币');
Lagomoro.Mission.TOAST.EXP          = String(Lagomoro.Mission.Parameters['经验单位']              || '经验');
Lagomoro.Mission.DIFFICULTY         = JSON.parse(Lagomoro.Mission.Parameters['困难度文字列表']    || "[\"简单\",\"一般\",\"中等\",\"困难\",\"超困难！\"]");
Lagomoro.Mission.MENU               = Lagomoro.Mission.MENU                                     || {};
Lagomoro.Mission.MENU.MENUNAME      = String(Lagomoro.Mission.Parameters['菜单显示名称']         || '任务');
Lagomoro.Mission.MENU.MARGIN        = Lagomoro.Mission.MENU.MARGIN                              || {};
Lagomoro.Mission.MENU.MARGIN.TOP    = Number(Lagomoro.Mission.Parameters['上边距']               || 20);
Lagomoro.Mission.MENU.MARGIN.BOTTOM = Number(Lagomoro.Mission.Parameters['下边距']               || 20);
Lagomoro.Mission.MENU.MARGIN.LEFT   = Number(Lagomoro.Mission.Parameters['左边距']               || 50);
Lagomoro.Mission.MENU.MARGIN.RIGHT  = Number(Lagomoro.Mission.Parameters['右边距']               || 50);
Lagomoro.Mission.MENU.LISTWIDTH     = Number(Lagomoro.Mission.Parameters['章节列表宽度']          || 240);
Lagomoro.Mission.MAP                = Lagomoro.Mission.MAP                                      || {};
Lagomoro.Mission.MAP.LR             = Boolean((Lagomoro.Mission.Parameters['左右位置初始状态']    === 'true' ? true : false));
Lagomoro.Mission.MAP.UD             = Number(Lagomoro.Mission.Parameters['上下位置初始状态']      || 5);
Lagomoro.Mission.MAP.WIDTH          = Number(Lagomoro.Mission.Parameters['窗口宽度']             || 260);
Lagomoro.Mission.MAP.COLOR          = String(Lagomoro.Mission.Parameters['窗口背景颜色']         || 'rgba(0,0,0,0.4)');
Lagomoro.Mission.MAP.ALPHA          = Number(Lagomoro.Mission.Parameters['系统皮肤透明度']        || 0);
// ======================================================================
// ======================================================================
// * Lagomoro_Mission数据库：xlsx数据库管理器
// ======================================================================
function Lagomoro_Xlsx() {throw new Error('This is a static class');};
Lagomoro_Xlsx._category = [];
Lagomoro_Xlsx._chapter = [];
Lagomoro_Xlsx._listener = [];
Lagomoro_Xlsx._data = [];
Lagomoro_Xlsx._isDataLoaded = false; // 添加数据加载状态标记
Lagomoro_Xlsx.isLocalMode = function(){
    return StorageManager.isLocalMode();
};
Lagomoro_Xlsx.load = function(){
    var filetype = Lagomoro.Mission.PATH.split('.').pop();
    if(filetype === 'xlsx'||filetype === 'xls'||filetype === 'xlsm'||filetype === 'xlsb'){
        if(this.isLocalMode()){
            this.loadLocalXlsx();
        }else{
            this.loadWebXlsx();
        }
    }else if(filetype === 'json'){
        this.loadJson(base);
    }
};
Lagomoro_Xlsx.loadLocalXlsx = function(){
	var path = require('path');
    var base = path.join(path.dirname(process.mainModule.filename), Lagomoro.Mission.PATH);
    if(!require('fs').existsSync(base)) {
        console.warn('Lagomoro_Mission: 任务数据文件不存在:', base);
        return;
    }

    try {
        var workbook = XLSX.readFile(base,{cellStyles:true});
        this.loadCategory(workbook.Sheets[workbook.SheetNames[0]]);
        this.loadChapter(workbook.Sheets[workbook.SheetNames[1]]);
        this.loadListener(workbook.Sheets[workbook.SheetNames[2]]);
        for(var i = 3;i < workbook.SheetNames.length;i++){
            this.loadData(workbook.Sheets[workbook.SheetNames[i]]);
        }
        this._isDataLoaded = true; // 标记数据加载完成
        console.log('Lagomoro_Mission: 本地任务数据加载完成');
    } catch (error) {
        console.error('Lagomoro_Mission: 加载本地任务数据时出错:', error);
        this._isDataLoaded = false;
    }
};
Lagomoro_Xlsx.loadWebXlsx = function(){
    var xhr = new XMLHttpRequest();
    xhr.open('GET', Lagomoro.Mission.PATH);
    xhr.overrideMimeType('application/vnd.ms-excel');
    xhr.onload = function() {
        if (xhr.status < 400) {
            var xhr2 = new XMLHttpRequest();
            xhr2.open('GET', xhr.responseURL, true);
            xhr2.responseType = 'arraybuffer';
            xhr2.onload = function() {
                if(xhr2.status < 400) {
                    try {
                        console.log(new Uint8Array(xhr2.response))
                        var workbook = XLSX.read(new Uint8Array(xhr2.response),{type:'array',cellStyles:true});
                        Lagomoro_Xlsx.loadCategory(workbook.Sheets[workbook.SheetNames[0]]);
                        Lagomoro_Xlsx.loadChapter(workbook.Sheets[workbook.SheetNames[1]]);
                        Lagomoro_Xlsx.loadListener(workbook.Sheets[workbook.SheetNames[2]]);
                        for(var i = 3;i < workbook.SheetNames.length;i++){
                            Lagomoro_Xlsx.loadData(workbook.Sheets[workbook.SheetNames[i]]);
                        }
                        Lagomoro_Xlsx._isDataLoaded = true; // 标记数据加载完成
                        console.log('Lagomoro_Mission: Web任务数据加载完成');
                    } catch (error) {
                        console.error('Lagomoro_Mission: 加载Web任务数据时出错:', error);
                        Lagomoro_Xlsx._isDataLoaded = false;
                    }
                }
            };
            xhr2.send();
        }
    };
    xhr.send();
};
Lagomoro_Xlsx.loadJson = function(){
    var xhr = new XMLHttpRequest();
    xhr.open('GET', Lagomoro.Mission.PATH);
    xhr.overrideMimeType('application/json');
    xhr.onload = function() {
        if (xhr.status < 400) {
            try {
                var data = JSON.parse(xhr.responseText || '{"category":[],"chapter":[],"data":[]}');
                Lagomoro_Xlsx._category = data.category || [];
                Lagomoro_Xlsx._chapter = data.chapter || [];
                Lagomoro_Xlsx._data = data.data || [];
                Lagomoro_Xlsx._isDataLoaded = true; // 标记数据加载完成
                console.log('Lagomoro_Mission: JSON任务数据加载完成');
            } catch (error) {
                console.error('Lagomoro_Mission: 加载JSON任务数据时出错:', error);
                Lagomoro_Xlsx._isDataLoaded = false;
            }
        } else {
            console.error('Lagomoro_Mission: 无法加载任务数据文件，HTTP状态:', xhr.status);
            Lagomoro_Xlsx._isDataLoaded = false;
        }
    };
    xhr.onerror = function() {
        console.error('Lagomoro_Mission: 加载任务数据文件时网络错误');
        Lagomoro_Xlsx._isDataLoaded = false;
    };
    xhr.send();
};
Lagomoro_Xlsx.loadCategory = function(worksheet){
    var linenumber = 2;
    while(!this.isXlsxEnd(worksheet,linenumber)){
        this._category.push({
            "id":this.readXlsxCellValue(worksheet,'A'+linenumber,'string'),
            "name":this.readXlsxCellValue(worksheet,'B'+linenumber,'string'),
            "color":this.readXlsxCellColor(worksheet,'C'+linenumber),
            "display":this.readXlsxCellValue(worksheet,'D'+linenumber,'boolean')
        })
        linenumber ++;
    }
};
Lagomoro_Xlsx.loadChapter = function(worksheet){
    var linenumber = 2;
    while(!this.isXlsxEnd(worksheet,linenumber)){
        this._chapter.push({
            "id":this.readXlsxCellValue(worksheet,'A'+linenumber,'string'),
            "category":this.readXlsxCellValue(worksheet,'B'+linenumber,'string'),
            "name":this.readXlsxCellValue(worksheet,'C'+linenumber,'string'),
            "description":this.readXlsxCellValue(worksheet,'D'+linenumber,'string'),
            "color":this.readXlsxCellColor(worksheet,'E'+linenumber)
        })
        linenumber ++;
    }
};
Lagomoro_Xlsx.loadListener = function(worksheet){
    var linenumber = 2;
    while(!this.isXlsxEnd(worksheet,linenumber)){
        this._listener.push({
            "id":this.readXlsxCellValue(worksheet,'A'+linenumber,'string'),
            "formula":this.readXlsxCellValue(worksheet,'B'+linenumber,'string'),
            "value":this.readXlsxCellValue(worksheet,'C'+linenumber,'string'),
        })
        linenumber ++;
    }
};
Lagomoro_Xlsx.loadData = function(worksheet){
    var linenumber = 3;
    var temp = {};
    while(!this.isXlsxEnd(worksheet,linenumber)){
        if(this.haveXlsxCell(worksheet,'A'+linenumber)){
            if(temp.id) this._data.push(temp);
            temp = {
                "id":this.readXlsxCellValue(worksheet,'A'+linenumber,'string'),
                "chapter":this.readXlsxCellValue(worksheet,'B'+linenumber,'string'),
                "upfront":this.readXlsxCellValue(worksheet,'C'+linenumber,'string'),
                "name":this.readXlsxCellValue(worksheet,'D'+linenumber,'string'),
                "description":this.readXlsxCellValue(worksheet,'E'+linenumber,'string'),
                "reward":this.translateReward(worksheet,'F'+linenumber),
                "color":this.readXlsxCellColor(worksheet,'G'+linenumber),
                "difficulty":this.readXlsxCellValue(worksheet,'H'+linenumber,'number'),
                "auto":this.readXlsxCellValue(worksheet,'I'+linenumber,'boolean'),
                "hidden":this.readXlsxCellValue(worksheet,'J'+linenumber,'boolean'),
                "autoget":this.readXlsxCellValue(worksheet,'K'+linenumber,'boolean'),
                "childs":[]
            };
        }else{
            temp.childs.push({
                "upfront":this.readXlsxCellValue(worksheet,'C'+linenumber,'string'),
                "id":this.readXlsxCellValue(worksheet,'D'+linenumber,'string'),
                "name":this.readXlsxCellValue(worksheet,'E'+linenumber,'string'),
                "variable":this.readXlsxCellValue(worksheet,'F'+linenumber,'data'),
                "standard":this.readXlsxCellValue(worksheet,'G'+linenumber,'data'),
                "limit":this.readXlsxCellValue(worksheet,'H'+linenumber,'boolean'),
                "auto":this.readXlsxCellValue(worksheet,'I'+linenumber,'boolean'),
                "hidden":this.readXlsxCellValue(worksheet,'J'+linenumber,'boolean'),
                "event":this.readXlsxCellValue(worksheet,'K'+linenumber,'number'),
            });
        }
        linenumber ++;
    }
    if(temp.id) this._data.push(temp);
};
Lagomoro_Xlsx.translateReward = function(worksheet,address) {
    var value = this.readXlsxCellValue(worksheet,address,'string');
    if(!value) return [];
    if(value.contains('\r\n')){
        var temp = value.split('\r\n');
    }else if(value.contains('\n')){
        var temp = value.split('\n');
    }else{
        var temp = value.split('\r');
    }
    for(var i = 0;i < temp.length;i++){
        temp[i] = temp[i].split(' ');
        if(temp[i][0] !== 'EVAL' && temp[i][0] !== 'MISSION'){
            for(var a = 1;a < temp[i].length;a++){
                temp[i][a] = Number(temp[i][a]);
            }
        }
    }
    return temp;
};
Lagomoro_Xlsx.readXlsxCellColor = function(worksheet,address) {
    var cell = worksheet[address];
    if(cell && cell.s && cell.s.fgColor && cell.s.fgColor.rgb){
        return '#' + cell.s.fgColor.rgb;
    }
    return '#FFFFFF';
}
Lagomoro_Xlsx.readXlsxCellValue = function(worksheet,address,type) {
    if(this.haveXlsxCell(worksheet,address)){
        var cell = worksheet[address];
        switch(type){
            case 'boolean':return !!cell.v;
            case 'number':return Number(cell.v);
            case 'string':return String(cell.v);
            case 'data':return cell.v;
            default: return '';
        }
    }else{
        switch(type){
            case 'boolean':return false;
            case 'number':return 0;
            case 'string':return '';
            case 'data':return null;
            default: return '';
        }
    }
};
Lagomoro_Xlsx.haveXlsxCell = function(worksheet,address) {
    var cell = worksheet[address];
    return cell && (cell.v !== null);
};
Lagomoro_Xlsx.isXlsxEnd = function(worksheet,linenumber) {
    var linename = ['A','B','C','D','E'];
    for(var i = 0;i < linename.length;i++){
        if(this.haveXlsxCell(worksheet,linename[i]+linenumber))return false;
    }
    return true;
};
// ======================================================================
// * 运行数据库
// ----------------------------------------------------------------------
Lagomoro_Xlsx.load();
// ======================================================================
//获取指定数据
Lagomoro_Xlsx.getData = function(dataclass) {
    // 安全检查：确保数据已加载
    if (!this._isDataLoaded || !this._data || !Array.isArray(this._data) || this._data.length === 0) {
        console.warn('Lagomoro_Mission: 任务数据未加载或为空，请求的数据类:', dataclass);
        return null;
    }

    var data = dataclass.split('.');
    var temparray = null;

    try {
        for(var i = 0;i < this._data.length;i++){
            if(data.length === 1 && this._data[i].chapter === data[0]){
                if(!temparray)temparray = [];
                temparray.push(this._data[i]);
            }
            if(data.length === 2 && this._data[i].chapter === data[0] && this._data[i].id === data[1]){
                return this._data[i];
            }
            if(data.length === 3 && this._data[i].chapter === data[0] && this._data[i].id === data[1]){
                if(this._data[i].childs && Array.isArray(this._data[i].childs)){
                    for(var a = 0;a < this._data[i].childs.length;a++){
                        if(this._data[i].childs[a].id === data[2]){
                            return this._data[i].childs[a];
                        }
                    }
                }
            }
        }
    } catch (error) {
        console.error('Lagomoro_Mission: 获取数据时出错:', error, '请求的数据类:', dataclass);
        return null;
    }

    return temparray;
};
//获取任务类型
Lagomoro_Xlsx.getCategory = function() {
    var temparray = [];
    for(var i = 0;i < Lagomoro_Xlsx._category.length;i++){
        if(Lagomoro_Xlsx._category[i].display){
            temparray.push(Lagomoro_Xlsx._category[i]);
        }
    }
    return temparray;
};
// ======================================================================
// * Lagomoro_Mission核心：核心交互模块
// ======================================================================
// ======================================================================
// * Scene_Base
// ======================================================================
Scene_Base.prototype.Lagomoro_Mission_initialize = Scene_Base.prototype.initialize;
Scene_Base.prototype.initialize = function() {
    this.Lagomoro_Mission_initialize();
    //this._missiontime = 0;
};
Scene_Base.prototype.Lagomoro_Mission_updateChildren = Scene_Base.prototype.updateChildren;
Scene_Base.prototype.updateChildren = function() {
    this.Lagomoro_Mission_updateChildren();

    // 初始化任务检查计时器
    if (this._missionCheckTimer === undefined) {
        this._missionCheckTimer = 0;
    }

    // 使用计时器延迟检查，减少频率
    this._missionCheckTimer++;
    if (this._missionCheckTimer >= 30) { // 每30帧检查一次
        this._missionCheckTimer = 0;

        if ($gameSystem) {
            // 确保数据已加载后再检查任务
            if (Lagomoro_Xlsx._isDataLoaded) {
                $gameSystem.testmission();
            } else {
                console.log('Lagomoro_Mission: 等待任务数据加载完成...');
            }
        }
    }
};
// ======================================================================
// * Game_System
// ======================================================================
Game_System.prototype.Lagomoro_Mission_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
    this.Lagomoro_Mission_initialize();
    this._Lagomoro_Mission_Data = {};
};
Game_System.prototype.registerMission = function(dataClass) {
    var data = dataClass.split('.');
    if(data.length > 2) return;
    var readData = Lagomoro_Xlsx.getData(dataClass);
    var isNewMission = false; // 标记是否为新任务

    if(readData){
        if(!this._Lagomoro_Mission_Data[data[0]]){
            this._Lagomoro_Mission_Data[data[0]] = {};
        }
        if(data.length < 2) return;
        if(!this._Lagomoro_Mission_Data[data[0]][data[1]]){
            // 这是一个新任务
            isNewMission = true;
            this._Lagomoro_Mission_Data[data[0]][data[1]] = {
                "hide" : readData.hidden,
                "completed" : false
            }
            for(var i = 0;i < readData.childs.length;i++){
                this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id] = {
                    "hide" : readData.childs[i].hidden,
                    "variable" : (parseInt(readData.childs[i].variable).toString() === readData.childs[i].variable ? readData.childs[i].variable : 0),
                    "completed" : false
                }
            }
        }else{
            for(var i = 0;i < readData.childs.length;i++){
                if(!this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id]){
                    this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id] = {
                        "hide" : readData.childs[i].hidden,
                        "variable" : (parseInt(readData.childs[i].variable).toString() === readData.childs[i].variable ? readData.childs[i].variable : 0),
                        "completed" : false
                    }
                }
            }
        }

        // 如果是新任务且不是隐藏任务，自动追踪该任务
        if(isNewMission && !readData.hidden) {
            this.mission_trace(dataClass);
        }
    }
};
Game_System.prototype.resetMission = function(dataClass) {
    var data = dataClass.split('.');
    if(data.length !== 2) return;
    var readData = Lagomoro_Xlsx.getData(dataClass);
    if(readData){
        if(this._Lagomoro_Mission_Data[data[0]] && this._Lagomoro_Mission_Data[data[0]][data[1]]){
            this._Lagomoro_Mission_Data[data[0]][data[1]]["hide"] = readData.hidden;
            this._Lagomoro_Mission_Data[data[0]][data[1]]["completed"] = false;
            for(var i = 0;i < readData.childs.length;i++){
                if(this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id]){
                    this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id]["hide"] = readData.childs[i].hidden;
                    this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id]["variable"] = (parseInt(readData.childs[i].variable).toString() === readData.childs[i].variable ? readData.childs[i].variable : 0);
                    this._Lagomoro_Mission_Data[data[0]][data[1]][readData.childs[i].id]["completed"] = false;
                }
            }
        }
    }
};
Game_System.prototype.registerChapter = function(dataClass) {
    var data = dataClass.split('.');
    if(data.length > 1) return;
    var readData = Lagomoro_Xlsx.getData(dataClass);
    var isNewChapter = false;

    if(readData){
        if(!this._Lagomoro_Mission_Data[data[0]]){
            this._Lagomoro_Mission_Data[data[0]] = {};
            isNewChapter = true;
        }

        for(var i = 0;i < readData.length;i++){
            this.registerMission(dataClass + '.' + readData[i].id);
        }

        // 如果是新章节，自动追踪第一个可见的任务
        if(isNewChapter) {
            this.autoTrackFirstMissionInChapter(dataClass);
        }
    }
};

// 自动追踪章节中第一个可见的任务
Game_System.prototype.autoTrackFirstMissionInChapter = function(chapterClass) {
    var readData = Lagomoro_Xlsx.getData(chapterClass);
    if(!readData) return;

    for(var i = 0; i < readData.length; i++){
        var missionClass = chapterClass + '.' + readData[i].id;
        if(this.missionExist(missionClass) && !this.isMissionHide(missionClass)) {
            this.mission_trace(missionClass);
            break; // 只追踪第一个可见的任务
        }
    }
};
Game_System.prototype.missionExist = function(dataClass){
    var data = dataClass.split('.');
    if(data.length > 2 && (data[2] === 'hide' || data[2] === 'completed')) return false;
    var temp = this._Lagomoro_Mission_Data;
    while(data.length > 0){
        temp = temp[data.shift()];
        if(temp === null || temp === undefined) return false;
    }
    return true;
};
Game_System.prototype.missionData = function(dataClass){
    if(this.missionExist(dataClass)){
        var data = dataClass.split('.')
        var temp = this._Lagomoro_Mission_Data;
        while(data.length > 0){
            temp = temp[data.shift()];
        }
        return temp;
    }else{
        return null;
    }
};
Game_System.prototype.missionIsVariable = function(dataClass){
    if(dataClass.split('.').length !== 3) return false;
    var data = this.missionExist(dataClass) ? Lagomoro_Xlsx.getData(dataClass) : null;
    return data ? (parseInt(data.variable).toString() === data.variable ? true : false) : false;
};
Game_System.prototype.missionVariable = function(dataClass){
    var data = this.missionExist(dataClass) ? Lagomoro_Xlsx.getData(dataClass) : null;
    return data ? (this.missionIsVariable(dataClass) ? this.missionEvalParse(this.missionData(dataClass).variable, data.variable) : this.missionData(dataClass).variable) : 0;
};
Game_System.prototype.missionStandard = function(dataClass){
    var data = Lagomoro_Xlsx.getData(dataClass);
    return data ? (parseInt(data.standard).toString() === data.standard ? this.missionEvalParse(this.missionData(dataClass).variable, data.standard) : data.standard) : 1;
};
Game_System.prototype.isMissionHide = function(dataClass){
    if(this.missionExist(dataClass) && (dataClass.split('.').length === 2 || dataClass.split('.').length === 3)){
        return this.missionData(dataClass).hide;
    }
};
Game_System.prototype.isMissionComplete = function(dataClass){
    if(this.missionExist(dataClass)){
        var data = dataClass.split('.');
        if(data.length === 1){
            var temp = Lagomoro_Xlsx.getData(dataClass);
            for(var i = 0;i < temp.length;i++){
                if(!this.isMissionComplete(dataClass + '.' + temp[i].id) && !this.isMissionCompleted(dataClass + '.' + temp[i].id)){
                    return false;
                }
            }
            return true;
        }else if(data.length === 2){
            var temp = Lagomoro_Xlsx.getData(dataClass);
            for(var i = 0;i < temp.childs.length;i++){
                if(!this.isMissionComplete(dataClass + '.' + temp.childs[i].id) && !this.isMissionCompleted(dataClass + '.' + temp.childs[i].id)){
                    return false;
                }
            }
            return true;
        }else if(data.length === 3){
            return (this.missionVariable(dataClass) >= this.missionStandard(dataClass) || this.isMissionCompleted(dataClass));
        }else{
            return false;
        }
    }
    return false;
};
Game_System.prototype.isMissionCompleted = function(dataClass){
    if(this.missionExist(dataClass)){
        var data = dataClass.split('.');
        if(data.length === 1){
            var temp = Lagomoro_Xlsx.getData(dataClass);
            for(var i = 0;i < temp.length;i++){
                if(!this.isMissionCompleted(dataClass + '.' + temp[i].id)){
                    return false;
                }
            }
            return true;
        }else if(data.length === 2){
            return this.missionData(dataClass).completed;
        }else if(data.length === 3){
            return this.missionData(dataClass).completed;
        }else{
            return false;
        }
    }
    return false;
};
Game_System.prototype.missionReward = function(dataClass){
    if(this.missionExist(dataClass) && (dataClass.split('.').length === 2)){
        var reward = Lagomoro_Xlsx.getData(dataClass).reward;

        // 标记正在处理任务奖励，防止MOG_TreasurePopup重复显示
        $gameTemp._lagomoroMissionRewardActive = true;

        for(var i = 0;i < reward.length;i++){
            if(reward[i][0] === 'EXP'){
                $gameParty.members().forEach(function(actor) {
                    actor.changeExp(actor.currentExp() + reward[i][1], true);
                    $gameTemp.toast(actor.name() + " " + Lagomoro.Mission.TOAST.REWARDMIS.format(Lagomoro.Mission.TOAST.EXP, reward[i][1]), '#ffff00', 'EXP');
                }.bind(this));
            }else if(reward[i][0] === 'MONEY'){
                $gameParty.gainGold(reward[i][1]);
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format(Lagomoro.Mission.TOAST.GOLD, reward[i][1]), '#ffff00', 'MONEY');
            }else if(reward[i][0] === 'EVAL'){
                eval(reward[i][1]);
            }else if(reward[i][0] === 'MISSION'){
                this.missionHidden(reward[i][1],false);
            }else if(reward[i][0] === 'EVENT'){
                this.missionEvent(reward[i][1]);
            }else if(reward[i][0] === 'ITEM'){
                //调整使得显示物品获取数量提示正确
                $gameParty.gainItem($dataItems[reward[i][1]], reward[i][2]);
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format($dataItems[reward[i][1]].name, reward[i][2]), '#ffff00', 'ITEM', $dataItems[reward[i][1]]);
            }else if(reward[i][0] === 'WEAPON'){
                $gameParty.gainItem($dataWeapons[reward[i][1]], reward[i][2]);
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format($dataWeapons[reward[i][1]].name, reward[i][2]), '#ffff00', 'WEAPON', $dataWeapons[reward[i][1]]);
            }else if(reward[i][0] === 'ARMOR'){
                $gameParty.gainItem($dataArmors[reward[i][1]], reward[i][2]);
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format($dataArmors[reward[i][1]].name, reward[i][2]), '#ffff00', 'ARMOR', $dataArmors[reward[i][1]]);
            }else if(reward[i][0] === 'POTENTIAL'){
                // 武艺潜能奖励：固定使用变量5和物品ID 100
                var amount = parseInt(reward[i][1]); // 只需要传入增加数量
                var variableId = 5;   // 固定使用变量5
                var itemId = 100;     // 固定使用物品ID 100

                // 增加变量值
                var currentValue = $gameVariables.value(variableId);
                $gameVariables.setValue(variableId, currentValue + amount);

                // 给予1个形式物品（如果玩家还没有的话）
                if ($gameParty.numItems($dataItems[itemId]) === 0) {
                    $gameParty.gainItem($dataItems[itemId], 1);
                }

                // 显示提示（使用物品图标）
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format($dataItems[itemId].name, amount), '#ffff00', 'POTENTIAL', $dataItems[itemId]);
            }else if(reward[i][0] === 'LIFEEXP'){
                // 生活经验奖励：固定使用变量6和物品ID 99
                var amount = parseInt(reward[i][1]); // 只需要传入增加数量
                var variableId = 6;  // 固定使用变量6
                var itemId = 99;     // 固定使用物品ID 99

                // 增加变量值
                var currentValue = $gameVariables.value(variableId);
                $gameVariables.setValue(variableId, currentValue + amount);

                // 给予1个形式物品（如果玩家还没有的话）
                if ($gameParty.numItems($dataItems[itemId]) === 0) {
                    $gameParty.gainItem($dataItems[itemId], 1);
                }

                // 显示提示（使用物品图标）
                $gameTemp.toast(Lagomoro.Mission.TOAST.REWARDMIS.format($dataItems[itemId].name, amount), '#ffff00', 'LIFEEXP', $dataItems[itemId]);
            }
        }

        // 清除任务奖励处理标志
        $gameTemp._lagomoroMissionRewardActive = false;
    }
};
Game_System.prototype.missionEvent = function(eventID){
    $gameTemp.reserveCommonEvent(eventID);
};
Game_System.prototype.missionComplete = function(dataClass){
    var data = dataClass.split('.')
    if(this.missionExist(dataClass)){
        if(dataClass.split('.').length === 2){
            if(!this.missionData(dataClass).completed){
                this.missionReward(dataClass);
                $gameTemp.toast(Lagomoro.Mission.TOAST.COMPLETEMIS.format(Lagomoro_Xlsx.getData(dataClass).name));
            }
            this._Lagomoro_Mission_Data[data[0]][data[1]].completed = true;
        }
        if(dataClass.split('.').length === 3){
            if(Lagomoro_Xlsx.getData(dataClass).event){
                this.missionEvent(Lagomoro_Xlsx.getData(dataClass).event);
                $gameTemp.toast(Lagomoro.Mission.TOAST.COMPLETEMIS.format(Lagomoro_Xlsx.getData(dataClass).name));
            }
            this._Lagomoro_Mission_Data[data[0]][data[1]][data[2]].completed = true;
        }
    }
};
Game_System.prototype.missionCompleteWithTest = function(dataClass) {
    if(this.isMissionComplete(dataClass)){
        this.missionComplete(dataClass);
    }
};
Game_System.prototype.missionHidden = function(dataClass,hidden){
    var data = dataClass.split('.')
    if(this.missionExist(dataClass)){
        var wasHidden = false;

        if(dataClass.split('.').length === 2){
            wasHidden = this._Lagomoro_Mission_Data[data[0]][data[1]].hide;
            this._Lagomoro_Mission_Data[data[0]][data[1]].hide = hidden;
        }
        if(dataClass.split('.').length === 3){
            wasHidden = this._Lagomoro_Mission_Data[data[0]][data[1]][data[2]].hide;
            this._Lagomoro_Mission_Data[data[0]][data[1]][data[2]].hide = hidden;
        }

        // 如果任务从隐藏状态变为可见状态，自动追踪
        if(wasHidden && !hidden) {
            this.autoTrackNewVisibleMission(dataClass);
        }
    }
};
Game_System.prototype.missionRate = function(dataClass){
    if((Lagomoro_Xlsx.getData(dataClass).limit && this.isMissionComplete(dataClass)) || (this.isMissionCompleted(dataClass) && this.missionVariable(dataClass))){
        return this.missionStandard(dataClass) + '/' + this.missionStandard(dataClass);
    }
    return this.missionVariable(dataClass) + '/' + this.missionStandard(dataClass);
};
Game_System.prototype.isMissionUpfrontComplete = function(dataClass){
    if(this.missionExist(dataClass)){
        if(dataClass.split('.').length === 2){
            var front = Lagomoro_Xlsx.getData(dataClass).upfront;
            if(!front) return true;
            front = front.split(';');
            var setting = true;
            for(var i = 0;i < front.length;i++){
                if(!this.isMissionComplete(front[i])){
                    setting = false;
                }
            }
            return setting;
        }else if (dataClass.split('.').length === 3){
            var front = Lagomoro_Xlsx.getData(dataClass).upfront;
            if(!front) return true;
            front = front.split(';');
            var data = dataClass.split('.');
            var setting = true;
            for(var i = 0;i < front.length;i++){
                if(!this.isMissionComplete(data[0]+'.'+data[1]+'.'+front[i])){
                    setting = false;
                }
            }
            return setting;
        }
    }
    return false;
};
Game_System.prototype.isMissionUpfrontCompleted = function(dataClass){
    if(this.missionExist(dataClass)){
        if(dataClass.split('.').length === 2){
            var missionData = Lagomoro_Xlsx.getData(dataClass);
            // 安全检查：确保数据存在
            if (!missionData) {
                console.warn('Lagomoro_Mission: 任务数据未找到:', dataClass);
                return false;
            }
            var front = missionData.upfront;
            if(!front) return true;
            front = front.split(';');
            var setting = true;
            for(var i = 0;i < front.length;i++){
                if(!this.isMissionCompleted(front[i])){
                    setting = false;
                }
            }
            return setting;
        }else if (dataClass.split('.').length === 3){
            var missionData = Lagomoro_Xlsx.getData(dataClass);
            // 安全检查：确保数据存在
            if (!missionData) {
                console.warn('Lagomoro_Mission: 任务数据未找到:', dataClass);
                return false;
            }
            var front = missionData.upfront;
            if(!front) return true;
            front = front.split(';');
            var data = dataClass.split('.');
            var setting = true;
            for(var i = 0;i < front.length;i++){
                if(!this.isMissionCompleted(data[0]+'.'+data[1]+'.'+front[i])){
                    setting = false;
                }
            }
            return setting;
        }
    }
    return false;
};
Game_System.prototype.testAllChild = function() {
    for(var key_a in this._Lagomoro_Mission_Data){
        for(var key_b in this._Lagomoro_Mission_Data[key_a]){
            for(var key_c in this._Lagomoro_Mission_Data[key_a][key_b]){
                if(this.isMissionHide(key_a+'.'+key_b+'.'+key_c) && this.isMissionUpfrontCompleted(key_a+'.'+key_b+'.'+key_c)){
                    this.missionHidden(key_a+'.'+key_b+'.'+key_c,false);
                }
                if(!this.isMissionCompleted(key_a+'.'+key_b+'.'+key_c) && this.isMissionComplete(key_a+'.'+key_b+'.'+key_c)){
                    var missionData = Lagomoro_Xlsx.getData(key_a+'.'+key_b+'.'+key_c);
                    if(missionData && missionData.auto && !this.isMissionHide(key_a+'.'+key_b+'.'+key_c) && this.isMissionUpfrontCompleted(key_a+'.'+key_b+'.'+key_c)){
                        this.missionComplete(key_a+'.'+key_b+'.'+key_c);
                    }
                }
            }
        }
    }
};
Game_System.prototype.testAllMission = function() {
    var pass = true;
    for(var key_a in this._Lagomoro_Mission_Data){
        for(var key_b in this._Lagomoro_Mission_Data[key_a]){
            var missionData = Lagomoro_Xlsx.getData(key_a+'.'+key_b);
            if(this.isMissionHide(key_a+'.'+key_b) && this.isMissionUpfrontCompleted(key_a+'.'+key_b) && missionData && missionData.autoget){
                this.missionHidden(key_a+'.'+key_b,false);
            }
            if(!this.isMissionCompleted(key_a+'.'+key_b)){
                pass = true;
                for(var key_c in this._Lagomoro_Mission_Data[key_a][key_b]){
                    if((key_c !== 'hide' && key_c !== 'completed') && !this.isMissionCompleted(key_a+'.'+key_b+'.'+key_c)){
                        pass = false;
						// console.log('key_a+'.'+key_b+'.'+key_c');//add by Aragorn on 20200825
                        break;//return 改为 break 两个任务交叉注册无法完成后者任务的bug.
                    }
                }
                if(pass && !this.isMissionHide(key_a+'.'+key_b+'.'+key_c) && this.isMissionUpfrontCompleted(key_a+'.'+key_b+'.'+key_c)){
                    this.missionComplete(key_a+'.'+key_b);
                }
            }
        }
    }
};
Game_System.prototype.testmission = function() {
    // 安全检查：确保任务数据已加载
    if (!Lagomoro_Xlsx._isDataLoaded) {
        // 数据未加载时，静默返回，避免错误
        return;
    }

    try {
        this.testAllChild();
        this.testAllMission();
    } catch (error) {
        console.error('Lagomoro_Mission: 测试任务时出错:', error);
    }
};
Game_System.prototype.getmissionStatus = function(dataClass) {
    var havmis = this.missionExist(dataClass);
    var misfro = this.isMissionUpfrontCompleted(dataClass);
    var miscod = this.isMissionCompleted(dataClass);

    var mishide = this.isMissionHide(dataClass);
    var miscop = this.isMissionComplete(dataClass);
    
    if(miscod){return 5;}//已完成
    if(miscop && !miscod){return 4;}//已达成
    
    if(!havmis){return 0;}//未注册
    if(havmis && !misfro){return 1;}//前置未完成
    if(havmis && misfro && mishide){return 2;}//隐藏中
    if(havmis && misfro && !miscop){return 3;}//进行中

    return 0
};
// ======================================================================
// * 任务监听处理
// ======================================================================
Game_System.prototype.appendListener = function(formula, count) {
    var listener;
    var status;
    count = count || 1;
    for(i = 0; i < Lagomoro_Xlsx._listener.length; i++){
        listener = Lagomoro_Xlsx._listener[i];
        status = this.getmissionStatus(listener.id);
        if((status === 3 || status === 4) && formula === listener.formula){
            //文本形式，以文本的返回值来作为增加值，数字形式，以数字的值来作为增加值
            this.mission_addrate(listener.id, (parseInt(listener.value).toString() === listener.value ? this.missionEvalParse(this.missionData(listener.id).variable, listener.value) : listener.value) * count);
        }
    }
}
// ======================================================================
// * 任务公式处理
// ======================================================================
Game_System.prototype.missionEvalParse = function(value, formula) {
    var G = $gameParty.gold();
    var V = function(variableId){return $gameVariables.value(variableId)};
    var S = function(switchId){return $gameSwitches.value(switchId) ? 1 : 0};
    var Gold = G,Variable = V,Switch = S,GOLD = G,VARIABLE = V, SWITCH = S;
    var I = function(itemId){return $gameParty.numItems($dataItems[itemId])};
    var W = function(weaponId){return $gameParty.numItems($dataWeapons[weaponId])};
    var A = function(armorId){return $gameParty.numItems($dataArmors[armorId])};
    var Item = I,Weapon = W,Armor = A,ITEM = I,WEAPON = W,ARMOR = A;
    var LV = function(actorId){return $gameActors.actor(actorId)._level};
    var Level = LV,LEVEL = LV;
    var T = value;
    var Temp = T,TEMP = T;
    //使用 eval() 执行传入的公式字符串,在上面创建的局部变量环境中执行
    return eval(formula);
}
// ======================================================================
// * 任务相关接口
// ======================================================================
//增加任务完成度（仅对任务步骤有效）
Game_System.prototype.mission_addrate = function(dataClass,rate){
    if(this.missionExist(dataClass)){
        var data = dataClass.split('.');
        this._Lagomoro_Mission_Data[data[0]][data[1]][data[2]].variable += (rate ? rate : 1);
    }
};
//设置任务完成度（仅对任务步骤有效）
Game_System.prototype.mission_setrate = function(dataClass,rate){
    if(this.missionExist(dataClass)){
        var data = dataClass.split('.');
        this._Lagomoro_Mission_Data[data[0]][data[1]][data[2]].variable = rate;
    }
};
//检测完成任务（仅对任务、任务步骤有效）
Game_System.prototype.mission_complete = function(dataClass,without){
    if(without === 'true' || without === '强制' || without === 'without'){
        this.missionComplete(dataClass);
    }else{
        this.missionCompleteWithTest(dataClass);
    }
};
//设置隐藏性（仅对任务、任务步骤有效）
Game_System.prototype.mission_setHideen = function(dataClass,hidden){
    this.missionHidden(dataClass,hidden);
};
//注册任务
Game_System.prototype.mission_register = function(dataClass,all){
    if(dataClass.split('.').length === 1 && (all === 'true' || all === '全部' || all === 'all')){
        this.registerChapter(dataClass);
    }else{
        this.registerMission(dataClass);
    }
};
//重置任务
Game_System.prototype.mission_reset = function(dataClass){
    this.resetMission(dataClass);
};
//检测任务是否达成（包含完成）
Game_System.prototype.mission_iscomplete = function(dataClass){
    return this.isMissionCompleted(dataClass) || this.isMissionComplete(dataClass);
};
//检测任务是否完成
Game_System.prototype.mission_iscompleted = function(dataClass){
    return this.isMissionCompleted(dataClass);
};
//检测任务是否达成（包含完成）并且自动完成
Game_System.prototype.mission_isdone = function(dataClass){
    var temp = this.isMissionCompleted(dataClass) || this.isMissionComplete(dataClass);
    if(temp) this.missionComplete(dataClass);
    return this.isMissionUpfrontCompleted(dataClass);
};
//检测任务的前置任务是否全部达成
Game_System.prototype.mission_isfrontComplete = function(dataClass){
    return this.isMissionUpfrontComplete(dataClass);
};
//检测任务的前置任务是否全部完成
Game_System.prototype.mission_isfrontCompleted = function(dataClass){
    return this.isMissionUpfrontCompleted(dataClass);
};
//验证任务状态是否匹配
Game_System.prototype.mission_testStatus = function(dataClass,status) {
    var state = this.getmissionStatus(dataClass);
    switch(status){
        case '未注册':     case 'unregistered': case 0:return state === 0;
        case '前置未完成': case 'unupfront':    case 1:return state === 1;
        case '隐藏中':     case 'hidden':       case 2:return state === 2;
        case '进行中':     case 'underway':     case 3:return state === 3;
        case '已达成':     case 'complete':     case 4:return state === 4;
        case '已完成':     case 'completed':    case 5:return state === 5;
        default:return false;
    }
};

// 自动追踪新可见任务的智能逻辑
Game_System.prototype.autoTrackNewVisibleMission = function(dataClass) {
    var data = dataClass.split('.');

    if (data.length === 2) {
        // 这是一个任务变为可见，检查是否应该自动追踪
        this.autoTrackNewMission(dataClass);
    } else if (data.length === 3) {
        // 这是一个任务步骤变为可见，继续追踪当前任务
        var missionClass = data[0] + '.' + data[1];
        if (this._Lagomoro_Mission_Mapshow === missionClass) {
            // 如果当前正在追踪这个任务，继续追踪
            this.mission_trace(missionClass);
        }
    }
};

// 自动追踪新任务的逻辑
Game_System.prototype.autoTrackNewMission = function(dataClass) {
    var data = dataClass.split('.');
    if (data.length !== 2) return;

    var chapterData = Lagomoro_Xlsx.getData(data[0]);
    if (!chapterData) return;

    // 检查这是否是该章节的最新任务
    var isLatestMission = this.isLatestMissionInChapter(dataClass);

    if (isLatestMission) {
        this.mission_trace(dataClass);
    }
};

// 检查是否是章节中的最新任务
Game_System.prototype.isLatestMissionInChapter = function(dataClass) {
    var data = dataClass.split('.');
    if (data.length !== 2) return false;

    var chapterData = Lagomoro_Xlsx.getData(data[0]);
    if (!chapterData) return false;

    // 找到该章节中所有可见且未完成的任务
    var visibleMissions = [];
    for (var i = 0; i < chapterData.length; i++) {
        var missionId = data[0] + '.' + chapterData[i].id;
        if (this.missionExist(missionId) &&
            !this.isMissionHide(missionId) &&
            !this.isMissionCompleted(missionId)) {
            visibleMissions.push({
                id: chapterData[i].id,
                index: i
            });
        }
    }

    // 如果当前任务是最新的可见任务，则追踪它
    if (visibleMissions.length > 0) {
        var latestMission = visibleMissions[visibleMissions.length - 1];
        return latestMission.id === data[1];
    }

    return false;
};

//追踪任务
Game_System.prototype.mission_trace = function(dataClass) {
    if(dataClass === "无" || dataClass === "null"){
        $gameSystem._Lagomoro_Mission_Mapshow = null;
        return;
    }
    if(this.missionExist(dataClass) && dataClass.split('.').length === 2){
        $gameSystem._Lagomoro_Mission_Mapshow = dataClass;
    }
};
// ======================================================================
// * Lagomoro_Toast核心：基础消息推送功能
// ======================================================================
// ======================================================================
// * Scene_Base
// ======================================================================
Scene_Base.prototype.Lagomoro_Toast_updateChildren = Scene_Base.prototype.updateChildren;
Scene_Base.prototype.updateChildren = function() {
    this.Lagomoro_Toast_updateChildren();
    if($gameTemp){
        $gameTemp.updatetoast();
    }
};
// ======================================================================
// * Game_Temp
// ======================================================================
Game_Temp.prototype.Lagomoro_Toast_initialize = Game_Temp.prototype.initialize;
Game_Temp.prototype.initialize = function() {
    this.Lagomoro_Toast_initialize();
    this._toastlist = [];
};
// Game_Temp.prototype.toast = function(text, color) {
//     if(!Lagomoro.Mission.CANTOAST) return;
// 	var sprite = new Sprite();
// 	sprite.bitmap = new Bitmap(Graphics.boxWidth, 36);
// 	sprite.bitmap.textColor = (color ? color : '#ffff00');
// 	sprite.bitmap.fontSize = 24;

// 	var width = sprite.bitmap.measureTextWidth(text) + 12;
// 	var colorm = (PluginManager.parameters('Lagomoro_Mission')['windowcolor']||'rgba(0, 0, 0, 0.4)');
	
//     sprite.bitmap.fillRect(0, 3, width, 30, colorm);
//     sprite.bitmap.fillRect(width, 5, 2, 26, colorm);
//     sprite.bitmap.fillRect(width + 2, 7, 2, 22, colorm);
//     sprite.bitmap.fillRect(width + 4, 9, 2, 18, colorm);
//     sprite.bitmap.fillRect(width + 6, 11, 2, 14, colorm);
//     sprite.bitmap.fillRect(width + 8, 13, 2, 10, colorm);
//     sprite.bitmap.fillRect(width + 10, 15, 2, 6, colorm);
//     sprite.bitmap.fillRect(width + 12, 17, 2, 2, colorm);

// 	sprite.bitmap.drawText(text, 6, 6, Graphics.boxWidth, 24, 'left');

// 	sprite._time = 0;
//     sprite._tempy = 0;
//     sprite.alpha = 0;
// 	this.alltoastmove(32);
// 	this._toastlist.push(sprite);
// 	SceneManager._scene.addChild(this._toastlist[this._toastlist.length - 1]);
// };

Game_Temp.prototype.toast = function(text, color, rewardType, itemData) {
    if(!Lagomoro.Mission.CANTOAST) return;

    // 判断是否为完成任务提示
    var isCompletionToast = text.includes('完成任务');

    // 根据物品的<ici:n>标签获取对应颜色
    var itemColor = this.getItemColorFromICI(itemData, color);

    // 计算文字宽度，确定窗口大小（为图标预留空间）
    var tempBitmap = new Bitmap(1, 1);
    tempBitmap.fontSize = 24;
    var textWidth = tempBitmap.measureTextWidth(text);
    var iconWidth = rewardType ? 44 : 0; // 如果有奖励类型，预留图标空间
    var windowWidth = Math.max(300, textWidth + iconWidth + 80); // 增加边距以容纳图标
    var windowHeight = 100;

    // 创建主容器Sprite
    var container = new Sprite();
    container.width = windowWidth;
    container.height = windowHeight;

    // 标记提示类型
    container._isCompletionToast = isCompletionToast;
    container._isRewardToast = !isCompletionToast;

    // 创建Treasure.png背景
    var backgroundImg = ImageManager.loadSystem("Treasure");
    var background = new Sprite(backgroundImg);
    background.anchor.x = 0.5;
    background.anchor.y = 0.5;
    background.x = windowWidth / 2;
    background.y = windowHeight / 2;
    container.addChild(background);

    // 创建文字内容的Bitmap
    var contentsBitmap = new Bitmap(windowWidth, windowHeight);
    contentsBitmap.textColor = itemColor; // 使用物品对应的颜色
    contentsBitmap.fontSize = 24;
    contentsBitmap.outlineColor = 'rgba(0, 0, 0, 0.8)';
    contentsBitmap.outlineWidth = 4;

    // 创建文字Sprite
    var textSprite = new Sprite(contentsBitmap);
    container.addChild(textSprite);

    // 绘制文字和图标（新的格式：文字【图标】数量）
    var textY = (windowHeight - 24) / 2; // 垂直居中

    if (rewardType && this.drawRewardIcon) {
        this.drawTextWithIconOnBitmap(contentsBitmap, text, rewardType, itemData, textY, windowWidth);
    } else {
        // 没有图标时，正常居中显示文字
        contentsBitmap.drawText(text, 0, textY, windowWidth, 24, 'center');
    }

    // 设置动画属性
    container._time = 0;
    container._tempy = 0;
    container.alpha = 0;

    // 添加到显示列表
    this._toastlist.push(container);
    SceneManager._scene.addChild(this._toastlist[this._toastlist.length - 1]);

    // 使用 alltoastmove 方法重新排列所有提示
    this.alltoastmove(windowHeight);
};

// 根据物品的<ici:n>标签获取对应颜色
Game_Temp.prototype.getItemColorFromICI = function(itemData, defaultColor) {
    // 如果没有物品数据，返回默认颜色
    if (!itemData) {
        return defaultColor || '#ffffff';
    }

    // 检查物品是否有ici标签
    var iciValue = 1; // 默认为1（白色）
    if (itemData.meta && itemData.meta.ici != null) {
        iciValue = Number(itemData.meta.ici);
    }

    // 根据ici值返回对应颜色（参考Xiao_colorto.js的颜色定义）
    switch (iciValue) {
        case 1: return '#ffffff';                    // 一般品质（白色）
        case 2: return 'rgba(128, 255, 128, 1)';    // 平庸品质（绿色）
        case 3: return 'rgba(57, 185, 255, 1)';     // 精良品质（蓝色）
        case 4: return 'rgba(128, 100, 245, 1)';    // 卓越品质（紫色）
        case 5: return 'rgba(255, 40, 255, 1)';     // 专属物品（品红色）
        case 6: return 'rgba(255, 128, 0, 1)';      // 传说品质（橙色）
        case 7: return 'rgba(253, 55, 55, 1)';      // 神秘品质（红色）
        case 8: return 'rgba(255, 255, 128, 1)';    // 特殊品质（黄色）
        default: return defaultColor || '#ffffff';   // 默认颜色
    }
};

// 绘制带图标的文字（格式：获得物品【图标】*数量）
Game_Temp.prototype.drawTextWithIcon = function(window, text, rewardType, itemData, textY) {
    // 解析文字，找到物品名称和数量
    var parts = text.split('*');
    var mainText = parts[0]; // "获得 物品名称"
    var quantity = parts.length > 1 ? '*' + parts[1] : ''; // "*数量"

    // 计算各部分的宽度
    var mainTextWidth = window.contents.measureTextWidth(mainText);
    var quantityWidth = window.contents.measureTextWidth(quantity);
    var iconWidth = 32;
    var totalWidth = mainTextWidth + iconWidth + quantityWidth;

    // 计算起始X坐标（居中）
    var startX = (window.contents.width - totalWidth) / 2;

    // 绘制主文字部分
    window.drawText(mainText, startX, textY, mainTextWidth, 'left');

    // 绘制图标
    var iconX = startX + mainTextWidth;
    var iconY = textY - 4; // 稍微向上调整图标位置
    this.drawRewardIcon(window, rewardType, itemData, iconX, iconY);

    // 绘制数量部分
    if (quantity) {
        var quantityX = iconX + iconWidth;
        window.drawText(quantity, quantityX, textY, quantityWidth, 'left');
    }
};

// 在Bitmap上绘制带图标的文字（新方法）
Game_Temp.prototype.drawTextWithIconOnBitmap = function(bitmap, text, rewardType, itemData, textY, windowWidth) {
    // 解析文字，找到物品名称和数量
    var parts = text.split('*');
    var mainText = parts[0]; // "获得 物品名称"
    var quantity = parts.length > 1 ? '*' + parts[1] : ''; // "*数量"

    // 获取物品对应的颜色
    var itemColor = this.getItemColorFromICI(itemData, bitmap.textColor);

    // 计算各部分的宽度
    var iconWidth = 32;
    var mainTextWidth = bitmap.measureTextWidth(mainText);
    var quantityWidth = quantity ? bitmap.measureTextWidth(quantity) : 0;
    var totalWidth = mainTextWidth + iconWidth + quantityWidth;

    // 计算起始位置（居中）
    var startX = (windowWidth - totalWidth) / 2;

    // 设置物品颜色并绘制主文字部分
    var originalColor = bitmap.textColor;
    bitmap.textColor = itemColor;
    bitmap.drawText(mainText, startX, textY, mainTextWidth, 24, 'left');

    // 绘制图标
    var iconX = startX + mainTextWidth;
    var iconY = textY - 4; // 稍微向上调整图标位置
    this.drawRewardIconOnBitmap(bitmap, rewardType, itemData, iconX, iconY);

    // 绘制数量部分（保持物品颜色）
    if (quantity) {
        var quantityX = iconX + iconWidth;
        bitmap.drawText(quantity, quantityX, textY, quantityWidth, 24, 'left');
    }

    // 恢复原始颜色
    bitmap.textColor = originalColor;
};

// 绘制奖励图标的方法
Game_Temp.prototype.drawRewardIcon = function(window, rewardType, itemData, x, y) {
    switch(rewardType) {
        case 'EXP':
            // 绘制经验值图标（使用系统图标）
            window.drawIcon(164, x, y); // 164是经验值相关的图标ID
            break;
        case 'MONEY':
            // 绘制金钱图标
            window.drawIcon(163, x, y); // 163是金币图标ID
            break;
        case 'ITEM':
            // 绘制物品图标
            if (itemData && itemData.iconIndex) {
                window.drawIcon(itemData.iconIndex, x, y);
            } else {
                window.drawIcon(176, x, y); // 默认物品图标
            }
            break;
        case 'WEAPON':
            // 绘制武器图标
            if (itemData && itemData.iconIndex) {
                window.drawIcon(itemData.iconIndex, x, y);
            } else {
                window.drawIcon(96, x, y); // 默认武器图标
            }
            break;
        case 'ARMOR':
            // 绘制防具图标
            if (itemData && itemData.iconIndex) {
                window.drawIcon(itemData.iconIndex, x, y);
            } else {
                window.drawIcon(135, x, y); // 默认防具图标
            }
            break;
        case 'POTENTIAL':
            // 绘制武艺潜能图标（使用物品的图标）
            if (itemData && itemData.iconIndex) {
                window.drawIcon(itemData.iconIndex, x, y);
            } else {
                window.drawIcon(176, x, y); // 默认物品图标
            }
            break;
        case 'LIFEEXP':
            // 绘制生活经验图标（使用物品的图标）
            if (itemData && itemData.iconIndex) {
                window.drawIcon(itemData.iconIndex, x, y);
            } else {
                window.drawIcon(176, x, y); // 默认物品图标
            }
            break;
        default:
            // 默认奖励图标
            window.drawIcon(164, x, y);
            break;
    }
};

// 在Bitmap上绘制奖励图标的方法
Game_Temp.prototype.drawRewardIconOnBitmap = function(bitmap, rewardType, itemData, x, y) {
    var iconIndex = 164; // 默认图标

    switch(rewardType) {
        case 'EXP':
            iconIndex = 164; // 经验值图标
            break;
        case 'MONEY':
            iconIndex = 163; // 金币图标
            break;
        case 'ITEM':
            iconIndex = (itemData && itemData.iconIndex) ? itemData.iconIndex : 176;
            break;
        case 'WEAPON':
            iconIndex = (itemData && itemData.iconIndex) ? itemData.iconIndex : 96;
            break;
        case 'ARMOR':
            iconIndex = (itemData && itemData.iconIndex) ? itemData.iconIndex : 135;
            break;
        case 'POTENTIAL':
            iconIndex = (itemData && itemData.iconIndex) ? itemData.iconIndex : 176;
            break;
        case 'LIFEEXP':
            iconIndex = (itemData && itemData.iconIndex) ? itemData.iconIndex : 176;
            break;
    }

    // 加载图标集
    var iconset = ImageManager.loadSystem('IconSet');
    var pw = Window_Base._iconWidth;
    var ph = Window_Base._iconHeight;
    var sx = iconIndex % 16 * pw;
    var sy = Math.floor(iconIndex / 16) * ph;

    // 绘制图标到bitmap
    bitmap.blt(iconset, sx, sy, pw, ph, x, y);
};

Game_Temp.prototype.toastShow = function() {
    for(var i = 0;i < this._toastlist.length;i++){
        this._toastlist[i]._time = 0;
        SceneManager._scene.addChild(this._toastlist[i]);
    }
};
// Game_Temp.prototype.alltoastmove = function(height) {
//     for(var i = 0;i < this._toastlist.length;i++){
// 		this._toastlist[i]._tempy += height;
// 	}
// };
Game_Temp.prototype.alltoastmove = function(height) {
    // 重新排列所有 Toast 提示，以屏幕中心为基准上下排布
    this.repositionAllToasts();
};
//分开来也好，后续更改排布方式也方便一些
Game_Temp.prototype.repositionAllToasts = function() {
    if (this._toastlist.length === 0) return;

    // 分离奖励提示和完成任务提示
    var rewardToasts = [];
    var completionToasts = [];

    for (var i = 0; i < this._toastlist.length; i++) {
        if (this._toastlist[i]._isCompletionToast) {
            completionToasts.push(this._toastlist[i]);
        } else {
            rewardToasts.push(this._toastlist[i]);
        }
    }

    // 处理奖励提示的3×3九宫格布局
    this.positionRewardToasts(rewardToasts);

    // 处理完成任务提示
    this.positionCompletionToasts(completionToasts);
};

// 3×3九宫格布局奖励提示
Game_Temp.prototype.positionRewardToasts = function(rewardToasts) {
    if (rewardToasts.length === 0) return;

    var gridCols = 3;
    var gridRows = 3;
    var maxVisible = gridCols * gridRows; // 最多显示9个

    // 只显示前9个奖励，其余的标记为等待状态
    var visibleRewards = rewardToasts.slice(0, maxVisible);
    var waitingRewards = rewardToasts.slice(maxVisible);

    // 标记等待显示的奖励
    for (var i = 0; i < waitingRewards.length; i++) {
        waitingRewards[i].visible = false;
        waitingRewards[i]._isWaiting = true;
    }

    // 保存等待队列到全局变量
    if (!this._waitingRewardQueue) {
        this._waitingRewardQueue = [];
    }
    this._waitingRewardQueue = this._waitingRewardQueue.concat(waitingRewards);

    if (visibleRewards.length === 0) return;

    // 计算奖励框的基本尺寸
    var toastWidth = visibleRewards[0].width || 300;
    var toastHeight = visibleRewards[0].height || 100;
    var spacing = 5; // 格子之间的间距

    // 根据实际奖励数量计算布局
    var actualRows = Math.ceil(visibleRewards.length / gridCols);
    var actualCols = Math.min(visibleRewards.length, gridCols);

    // 计算实际使用的网格尺寸
    var actualGridWidth = actualCols * toastWidth + (actualCols - 1) * spacing;
    var actualGridHeight = actualRows * toastHeight + (actualRows - 1) * spacing;

    // 计算网格的起始位置（屏幕中心）
    var gridStartX = (Graphics.boxWidth - actualGridWidth) / 2;
    var gridStartY = (Graphics.boxHeight - actualGridHeight) / 2;

    // 排列可见的奖励提示
    for (var i = 0; i < visibleRewards.length; i++) {
        var row = Math.floor(i / gridCols);
        var col = i % gridCols;

        // 对于不满一行的情况，居中显示
        var rowItemCount = Math.min(gridCols, visibleRewards.length - row * gridCols);
        var rowWidth = rowItemCount * toastWidth + (rowItemCount - 1) * spacing;
        var rowStartX = (Graphics.boxWidth - rowWidth) / 2;

        var x = rowStartX + col * (toastWidth + spacing);
        var y = gridStartY + row * (toastHeight + spacing);

        visibleRewards[i].x = x;
        visibleRewards[i].y = y;
        visibleRewards[i].visible = true;
        visibleRewards[i]._isWaiting = false;
    }
};

// 根据奖励数量动态布局完成任务提示
Game_Temp.prototype.positionCompletionToasts = function(completionToasts) {
    if (completionToasts.length === 0) return;

    // 计算当前显示的奖励数量
    var rewardCount = 0;
    for (var i = 0; i < this._toastlist.length; i++) {
        if (this._toastlist[i]._isRewardToast && this._toastlist[i].visible) {
            rewardCount++;
        }
    }

    // 计算基础参数
    var gridCols = 3;
    var toastWidth = 300;
    var toastHeight = 100;
    var gridSpacing = 5; // 修改为5px，与奖励九宫格间距保持一致
    var gridCenterX = Graphics.boxWidth / 2;
    var gridCenterY = Graphics.boxHeight / 2;

    var completionMargin = 10; // 距离奖励底部的间距
    var completionSpacing = 10; // 多个完成提示之间的间距
    var referenceBottom;

    if (rewardCount <= 3) {
        // 不超过3个奖励：在第一行奖励下方
        var firstRowHeight = toastHeight;
        referenceBottom = gridCenterY - firstRowHeight / 2 + firstRowHeight;
    } else if (rewardCount <= 6) {
        // 不超过6个奖励：在第二行奖励下方
        var twoRowsHeight = 2 * toastHeight + gridSpacing;
        referenceBottom = gridCenterY - twoRowsHeight / 2 + twoRowsHeight;
    } else {
        // 超过6个奖励：在九宫格下方
        var gridRows = 3;
        var gridHeight = gridRows * toastHeight + (gridRows - 1) * gridSpacing;
        referenceBottom = gridCenterY + gridHeight / 2;
    }

    for (var i = 0; i < completionToasts.length; i++) {
        var toast = completionToasts[i];
        var completionToastWidth = toast.width || 300;

        // 水平居中对齐
        toast.x = gridCenterX - completionToastWidth / 2;
        // 垂直位置在参考底部下方
        toast.y = referenceBottom + completionMargin + i * (toast.height + completionSpacing);
        toast.visible = true;
    }
};

Game_Temp.prototype.updatetoast = function() {
    var needReposition = false;
    var removedRewardToast = false;

    for(var i = 0;i < this._toastlist.length;i++){
		if(this._toastlist[i]._time < 60){
			// 淡入阶段
			this._toastlist[i].alpha += 1/60;
		}else if(this._toastlist[i]._time < 180){
            // 保持显示阶段（延长显示时间）
        }else if(this._toastlist[i]._time < 240){
            // 淡出阶段
            this._toastlist[i].alpha -= 1/60;
        }

        this._toastlist[i]._time ++;

        // 移除已完成动画的窗口
        if(this._toastlist[i]._time >= 240){
            var removedToast = this._toastlist[i];
            SceneManager._scene.removeChild(this._toastlist.splice(i,1)[0]);
            i--;
            needReposition = true; // 标记需要重新排列

            // 如果移除的是奖励提示，标记需要检查等待队列
            if (removedToast._isRewardToast) {
                removedRewardToast = true;
            }
        }
	}

    // 如果有奖励提示被移除，检查等待队列
    if (removedRewardToast) {
        this.processWaitingRewards();
    }

    // 如果有提示被移除，使用 alltoastmove 方法重新排列剩余的提示
    if(needReposition){
        this.alltoastmove(0);
    }
};

// 处理等待队列中的奖励
Game_Temp.prototype.processWaitingRewards = function() {
    if (!this._waitingRewardQueue || this._waitingRewardQueue.length === 0) return;

    // 计算当前显示的奖励提示数量
    var currentRewardCount = 0;
    for (var i = 0; i < this._toastlist.length; i++) {
        if (this._toastlist[i]._isRewardToast && this._toastlist[i].visible) {
            currentRewardCount++;
        }
    }

    // 如果当前显示的奖励少于9个，从等待队列中添加新的
    var maxVisible = 9;
    var canAdd = maxVisible - currentRewardCount;

    for (var i = 0; i < canAdd && this._waitingRewardQueue.length > 0; i++) {
        var waitingToast = this._waitingRewardQueue.shift();
        waitingToast.visible = true;
        waitingToast._isWaiting = false;
        waitingToast._time = 0; // 重置动画时间
        waitingToast.alpha = 0; // 重置透明度

        // 添加到显示列表
        this._toastlist.push(waitingToast);
        SceneManager._scene.addChild(waitingToast);
    }
};

// ======================================================================
// * 定义插件指令
// ======================================================================
// ======================================================================
// * Game_Interpreter
// ======================================================================
Game_Interpreter.prototype.Lagomoro_Mission_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    this.Lagomoro_Mission_pluginCommand(command, args);
    if (command === 'Lagomoro_Mission' || command === 'LA任务系统') {
        switch (args[0]){
            case '增加进度':case 'addrate':$gameSystem.mission_addrate(args[1],Number(args[2]));break;
            case '设置进度':case 'setrate':$gameSystem.mission_setrate(args[1],Number(args[2]));break;
            case '完成任务':case 'complete':$gameSystem.mission_complete(args[1],args[2]);break;
            case '设置隐藏':case 'sethidden':$gameSystem.mission_setHideen(args[1],Boolean(args[2]));break;
            case '注册任务':case 'register':$gameSystem.mission_register(args[1],args[2]);break;
            case '重置任务':case 'reset':$gameSystem.mission_reset(args[1]);break;
            case '推送消息':case 'toast':$gameTemp.toast(args[1],args[2] || '#FFFFFF');break;
            case '追踪任务':case 'trace':$gameSystem.mission_trace(args[1]);break;
            case '打开菜单':case 'menu':SceneManager.push(Scene_Lagomoro_Mission);break;
            default:break;
        }
    }
};


// ======================================================================
// * 地图人物相关
// ======================================================================
// ======================================================================
// * Sprite_Character
// ======================================================================
Sprite_Character.prototype.Lagomoro_Mission_initialize = Sprite_Character.prototype.initialize;
Sprite_Character.prototype.initialize = function(character) {
    this.Lagomoro_Mission_initialize(character);
    if (character instanceof Game_Event) {
        var datas = character.event().note.match(/\<NPC:[^,]*,#[0-9a-f]{6},[-0-9]*,[-0-9]*\>/i);
        if (datas !== null) {
			datas = datas[0].slice(5,datas[0].length-1).split(',');
            this.drawNPC(datas[0].toString(),datas[1].toString(),parseInt(datas[2]),parseInt(datas[3]));
        };
        datas = character.event().note.match(/\<ICO:[0-9]*,[-0-9]*,[-0-9]*\>/i);
        if (datas !== null) {
			datas = datas[0].slice(5,datas[0].length-1).split(',');
            this.drawIco(parseInt(datas[0]),parseInt(datas[1]),parseInt(datas[2]));			    
        };
	    datas = character.event().note.match(/\<MIS:[^,]*,[^,]*,[-0-9]*,[-0-9]*\>/ig);
        if (datas !== null) {
			for(var i = 0;i < datas.length;i++){
			    var data = datas[i].slice(5,datas[i].length-1).split(',');
				var dataClass = data[0].toString();
                var havmis = $gameSystem.missionExist(dataClass);
                var misfro = $gameSystem.isMissionUpfrontCompleted(dataClass);
                var miscod = $gameSystem.isMissionCompleted(dataClass);
                if(havmis && misfro && !miscod){
                    this.drawMis(dataClass,data[1].toString(),parseInt(data[2]),parseInt(data[3]));
                }else if(i === datas.length - 1){
					this.drawMisempty(parseInt(data[2]),parseInt(data[3]));
					break;
				}
			}
        };
    };
};
Sprite_Character.prototype.drawNPC = function(name,color,xadd,yadd) {
    this._NPCname = new Sprite();
    this._NPCname.bitmap = new Bitmap(100, 20);
    this._NPCname.bitmap.fontSize = 18;
    this._NPCname.bitmap.textColor = color;
    this._NPCname.bitmap.drawText(name, 0, 0, 100, 20, 'center');
    this._NPCname.anchor.x = 0.5;
    this._NPCname.anchor.y = 1;
    this._NPCname.x = xadd;
    this._NPCname.y = yadd;
    this.addChild(this._NPCname);
}
Sprite_Character.prototype.drawIco = function(iconIndex,xadd,yadd) {
    this._NPCico = new Sprite();
    this._NPCico.bitmap = new Bitmap(32, 32);
    var icos = ImageManager.loadSystem('IconSet');
    var pw = Window_Base._iconWidth;
    var ph = Window_Base._iconHeight;
    var sx = iconIndex % 16 * pw;
    var sy = Math.floor(iconIndex / 16) * ph;
    this._NPCico.bitmap.blt(icos, sx, sy, pw, ph, 0, 0);
    this._NPCico.anchor.x = 0.5;
    this._NPCico.anchor.y = 1;
    this._NPCico.x = xadd;
    this._NPCico.y = yadd;
    this.addChild(this._NPCico);
}

Sprite_Character.prototype.drawMis = function(dataClass,color,xadd,yadd) {
	var mishide = $gameSystem.isMissionHide(dataClass);
    var miscop = $gameSystem.isMissionComplete(dataClass);
    var data = dataClass.split('.');
    var colour = color ? color : (Lagomoro_Xlsx.getData(data[0] + '.'+ data[1]).color || '#FFFFFF');
	this._NPCmis = new Sprite();
    this._NPCmis.bitmap = new Bitmap(32, 32);
    this._NPCmis.bitmap.fontSize = 32;
    this._NPCmis.bitmap.textColor = (mishide || (!mishide && miscop) ? colour : '#999999');
    this._NPCmis.bitmap.drawText((mishide ? '？' : '！'), 0, 0, 32, 32, 'center');
    this._NPCmis.anchor.x = 0.5;
    this._NPCmis.anchor.y = 1;
    this._NPCmis.x = xadd;
    this._NPCmis.y = yadd;
    this.addChild(this._NPCmis);
};
Sprite_Character.prototype.drawMisempty = function(xadd,yadd) {
	this._NPCmis = new Sprite();
    this._NPCmis.bitmap = new Bitmap(32, 32);
    this._NPCmis.bitmap.fontSize = 32;
    this._NPCmis.anchor.x = 0.5;
    this._NPCmis.anchor.y = 1;
    this._NPCmis.x = xadd;
    this._NPCmis.y = yadd;
    this.addChild(this._NPCmis);
};
Sprite_Character.prototype.Lagomoro_Mission_update = Sprite_Character.prototype.update;
Sprite_Character.prototype.update = function() {
    this.Lagomoro_Mission_update();
	if(this._NPCmis){
        this.updatemis();
	}
};
Sprite_Character.prototype.updatemis = function() {
	this._NPCmis.bitmap.clear();
    var datas = this._character.event().note.match(/\<MIS:[^,]*,[^,]*,[-0-9]*,[-0-9]*\>/ig);
    if (datas !== null) {
        for(var i = 0;i < datas.length;i++){
            var datai = datas[i].slice(5,datas[i].length-1).split(',');
            var dataClass = datai[0].toString();
            var havmis = $gameSystem.missionExist(dataClass);
            var misfro = $gameSystem.isMissionUpfrontCompleted(dataClass);
            var miscod = $gameSystem.isMissionCompleted(dataClass);
            if(havmis && misfro && !miscod){
                var mishide = $gameSystem.isMissionHide(dataClass);
                var miscop = $gameSystem.isMissionComplete(dataClass);
                var data = dataClass.split('.');
                var colour = datai[1].toString() ? datai[1].toString() : (Lagomoro_Xlsx.getData(data[0] + '.'+ data[1]).color || '#FFFFFF');
                this._NPCmis.bitmap.textColor = ((mishide || (!mishide && miscop)) ? colour : '#999999');
                this._NPCmis.bitmap.drawText((mishide ? '？' : '！'), 0, 0, 32, 32, 'center');
            }
        }
    };
};
// ======================================================================
// * 任务菜单显示
// ======================================================================
// ======================================================================
// * Scene_Menu
// ======================================================================
Scene_Menu.prototype.Lagomoro_old_createCommandWindow = Scene_Menu.prototype.createCommandWindow;
Scene_Menu.prototype.createCommandWindow = function() {
	this.Lagomoro_old_createCommandWindow();
    this._commandWindow.setHandler('Lagomoro_Mission',   this.command_Lagomoro_Mission.bind(this));
};
Scene_Menu.prototype.command_Lagomoro_Mission = function() {
    SceneManager.push(Scene_Lagomoro_Mission);
};
// ======================================================================
// * Window_MenuCommand
// ======================================================================
Window_MenuCommand.prototype.Lagomoro_Mission_addOriginalCommands = Window_MenuCommand.prototype.addOriginalCommands;
Window_MenuCommand.prototype.addOriginalCommands = function() {
	this.Lagomoro_Mission_addOriginalCommands();
	this.addCommand(Lagomoro.Mission.MENU.MENUNAME, 'Lagomoro_Mission', this.areMainCommandsEnabled());
};
// ======================================================================
// * Scene_Lagomoro_Mission
// ======================================================================
function Scene_Lagomoro_Mission() {this.initialize.apply(this, arguments);}
Scene_Lagomoro_Mission.prototype = Object.create(Scene_MenuBase.prototype);
Scene_Lagomoro_Mission.prototype.constructor = Scene_Lagomoro_Mission;
Scene_Lagomoro_Mission.prototype.initialize = function() {
    Scene_MenuBase.prototype.initialize.call(this);
};
Scene_Lagomoro_Mission.prototype.create = function() {
    Scene_MenuBase.prototype.create.call(this);
    this.createCatecoryWindow();
    this.createListWindow();
	this.createContentWindow();
};
Scene_Lagomoro_Mission.prototype.createCatecoryWindow = function() {
    this._categoryWindow = new Lagomoro_Mission_Window_Category();
    this._categoryWindow.setHandler('cancel', this.popScene.bind(this));
    this._categoryWindow.setHandler('ok', this.onCategoryOk.bind(this));
    this.addWindow(this._categoryWindow);
};
Scene_Lagomoro_Mission.prototype.createListWindow = function() {
    this._listWindow = new Lagomoro_Mission_Window_List(Lagomoro.Mission.MENU.MARGIN.LEFT, this._categoryWindow.y + this._categoryWindow.height, Lagomoro.Mission.MENU.LISTWIDTH, Graphics.boxHeight - this._categoryWindow.height - this._categoryWindow.y - Lagomoro.Mission.MENU.MARGIN.BOTTOM);
    this._listWindow.setHandler('cancel', this.onListCancel.bind(this));
    //this._listWindow.setHandler('ok', this.onListOk.bind(this));
    this.addWindow(this._listWindow);
    this._categoryWindow.setItemWindow(this._listWindow);
};
Scene_Lagomoro_Mission.prototype.createContentWindow = function() {
    this._contentWindow = new Lagomoro_Mission_Window_Content(this._listWindow.x + this._listWindow.width, this._categoryWindow.y + this._categoryWindow.height, Graphics.boxWidth - this._listWindow.x - this._listWindow.width - Lagomoro.Mission.MENU.MARGIN.RIGHT, Graphics.boxHeight - this._categoryWindow.height - this._categoryWindow.y - Lagomoro.Mission.MENU.MARGIN.BOTTOM);
    this.addWindow(this._contentWindow);
    this._listWindow.setHelpWindow(this._contentWindow);
    this._contentWindow.setListWindow(this._listWindow);
};
Scene_Lagomoro_Mission.prototype.onCategoryOk = function() {
    this._listWindow.activate();
	this._listWindow.selectLast();
};
Scene_Lagomoro_Mission.prototype.onListOk = function() {

};
Scene_Lagomoro_Mission.prototype.onListCancel = function() {
    this._listWindow.deselect();
    this._categoryWindow.activate();
    this._listWindow.clearHelpWindow();
};
// ======================================================================
// * Lagomoro_Mission_Window_Category
// ======================================================================
function Lagomoro_Mission_Window_Category() {
    this.initialize.apply(this, arguments);
}
Lagomoro_Mission_Window_Category.prototype = Object.create(Window_HorzCommand.prototype);
Lagomoro_Mission_Window_Category.prototype.constructor = Lagomoro_Mission_Window_Category;
Lagomoro_Mission_Window_Category.prototype.initialize = function() {
    Window_HorzCommand.prototype.initialize.call(this, Lagomoro.Mission.MENU.MARGIN.LEFT, Lagomoro.Mission.MENU.MARGIN.TOP);
};
Lagomoro_Mission_Window_Category.prototype.windowWidth = function() {
    return Graphics.boxWidth - Lagomoro.Mission.MENU.MARGIN.LEFT - Lagomoro.Mission.MENU.MARGIN.RIGHT;
};
Lagomoro_Mission_Window_Category.prototype.maxCols = function() {
    return Lagomoro_Xlsx.getCategory().length;
};
Lagomoro_Mission_Window_Category.prototype.update = function() {
    Window_HorzCommand.prototype.update.call(this);
    if (this._itemWindow) {
        this._itemWindow.setCategory(this.currentSymbol());
    }
};
Lagomoro_Mission_Window_Category.prototype.makeCommandList = function() {
    var category = Lagomoro_Xlsx.getCategory();
    for(var i = 0;i < category.length;i++){
        this.addCommand(category[i].name, category[i].id, true, category[i].color);
    }
};
Lagomoro_Mission_Window_Category.prototype.drawItem = function(index) {
    var rect = this.itemRectForText(index);
    var align = this.itemTextAlign();
    this.changeTextColor(this._list[index].ext);
    this.changePaintOpacity(this.isCommandEnabled(index));
    this.drawText(this.commandName(index), rect.x, rect.y, rect.width, align);
};
Lagomoro_Mission_Window_Category.prototype.setItemWindow = function(itemWindow) {
    this._itemWindow = itemWindow;
};
// ======================================================================
// * Lagomoro_Mission_Window_List
// ======================================================================
function Lagomoro_Mission_Window_List() {
    this.initialize.apply(this, arguments);
}
Lagomoro_Mission_Window_List.prototype = Object.create(Window_Selectable.prototype);
Lagomoro_Mission_Window_List.prototype.constructor = Lagomoro_Mission_Window_List;
Lagomoro_Mission_Window_List.prototype.initialize = function(x, y, width, height) {
    Window_Selectable.prototype.initialize.call(this, x, y, width, height);
    this._category = 'none';
    this._data = [];
    this._page = 0;
};
Lagomoro_Mission_Window_List.prototype.setCategory = function(category) {
    if (this._category !== category) {
        this._category = category;
        this.refresh();
        this.resetScroll();
    }
};
Lagomoro_Mission_Window_List.prototype.standardFontSize = function() {return 18;};
Lagomoro_Mission_Window_List.prototype.maxItems = function() {
    return this._data ? this._data.length : 1;
};
Lagomoro_Mission_Window_List.prototype.item = function() {
    var index = this.index();
    return this._data && index >= 0 ? this._data[index] : null;
};
Lagomoro_Mission_Window_List.prototype.isCurrentItemEnabled = function() {
    return this.isEnabled(this.item());
};
Lagomoro_Mission_Window_List.prototype.includes = function(item) {
    if(!item) return false;
    return item.category === this._category && $gameSystem.missionExist(item.id);
};
Lagomoro_Mission_Window_List.prototype.isEnabled = function(item) {
    return !$gameSystem.isMissionCompleted(item.id);
};
Lagomoro_Mission_Window_List.prototype.makeItemList = function() {
    this._data = Lagomoro_Xlsx._chapter.filter(function(item) {
        return this.includes(item);
    }, this);
    if (this.includes(null)) {
        this._data.push(null);
    }
};
Lagomoro_Mission_Window_List.prototype.selectLast = function() {
    this.select(0);
};
Lagomoro_Mission_Window_List.prototype.drawItem = function(index) {
    var item = this._data[index];
    if (item) {
        var rect = this.itemRect(index);
        this.changeTextColor(item.color);
        this.changePaintOpacity(this.isEnabled(item));
        this.drawText(item.name, rect.x, rect.y, rect.width, 'left');
        this.changePaintOpacity(1);
    }
};
Lagomoro_Mission_Window_List.prototype.updateHelp = function() {
    this.setHelpWindowItem(this.item());
    this.setHelpWindowPage();
};
Lagomoro_Mission_Window_List.prototype.setHelpWindowItem = function(item) {
    if (this._helpWindow && item) {
        this._helpWindow.setWord(item.description);
    }
};
Lagomoro_Mission_Window_List.prototype.setHelpWindowPage = function() {
    if (this._helpWindow) {
        var list = this.pageList();
        if(list.length === 0){
            this._helpWindow.setPage(0,0);
            this._helpWindow.setItem(null);
            return;
        }
        if(this._page < 0){
            this._page = list.length - 1;
        }else if(this._page >= list.length){
            this._page = 0;
        }
        this._helpWindow.setPage(this._page + 1,list.length);
        this._helpWindow.setItem(list[this._page]);
    }
};
Lagomoro_Mission_Window_List.prototype.clearHelpWindow = function() {
    this._helpWindow.clearItem();
};
Lagomoro_Mission_Window_List.prototype.refresh = function() {
    this.makeItemList();
    this.createContents();
    this.drawAllItems();
};
Lagomoro_Mission_Window_List.prototype.pageList = function() {
    if(this.item()){
        return Lagomoro_Xlsx.getData(this.item().id).filter(function(item) {
            return this.includePages(item);
        }, this);
    }
    return [];
};
Lagomoro_Mission_Window_List.prototype.includePages = function(item) {
    return $gameSystem.missionExist(item.chapter+ '.' + item.id) && !$gameSystem.isMissionHide(item.chapter+ '.' + item.id)
};
Lagomoro_Mission_Window_List.prototype.Lagomoro_Mission_select = Lagomoro_Mission_Window_List.prototype.select;
Lagomoro_Mission_Window_List.prototype.select = function(index) {
    this.Lagomoro_Mission_select(index);
    this._page = 0;
    this.setHelpWindowPage();
};
Lagomoro_Mission_Window_List.prototype.isOkEnabled = function() {
    return true;
};
Lagomoro_Mission_Window_List.prototype.processOk = function() {
    if(this.pageList().length === 0) return;
    var id = this.pageList()[this._page].chapter + '.' + this.pageList()[this._page].id;
    if($gameSystem._Lagomoro_Mission_Mapshow === id){
        $gameSystem._Lagomoro_Mission_Mapshow = null;
        SoundManager.playBuzzer();
    }else{
        $gameSystem._Lagomoro_Mission_Mapshow = id;
        SoundManager.playOk();
    }
    this._helpWindow.refresh();
};
Lagomoro_Mission_Window_List.prototype.Lagomoro_Mission_cursorRight = Lagomoro_Mission_Window_List.prototype.cursorRight;
Lagomoro_Mission_Window_List.prototype.cursorRight = function(wrap) {
    this.Lagomoro_Mission_cursorRight(wrap);
    this._page ++;
    SoundManager.playCursor();
    this.setHelpWindowPage();
};
Lagomoro_Mission_Window_List.prototype.Lagomoro_Mission_cursorLeft = Lagomoro_Mission_Window_List.prototype.cursorLeft;
Lagomoro_Mission_Window_List.prototype.cursorLeft = function(wrap) {
    this.Lagomoro_Mission_cursorLeft(wrap);
    this._page --;
    SoundManager.playCursor();
    this.setHelpWindowPage();
};
// ======================================================================
// * Lagomoro_Mission_Window_Content
// ======================================================================
function Lagomoro_Mission_Window_Content() {this.initialize.apply(this, arguments);}
Lagomoro_Mission_Window_Content.prototype = Object.create(Window_Base.prototype);
Lagomoro_Mission_Window_Content.prototype.constructor = Lagomoro_Mission_Window_Content;
Lagomoro_Mission_Window_Content.prototype.initialize = function(x, y, width, height) {
    Window_Base.prototype.initialize.call(this, x, y, width, height);
    this._word = null;
    this._item = null;
    this._page = [0,0];
    this.createButtons();
    this._listWindow = null;
    this._standardFontSize = this.smallFontSize();
};
Lagomoro_Mission_Window_Content.prototype.textPadding = function() {return 6;};
Lagomoro_Mission_Window_Content.prototype.standardPadding = function() {return 12;};
Lagomoro_Mission_Window_Content.prototype.standardFontSize = function() {return this._standardFontSize;};
Lagomoro_Mission_Window_Content.prototype.MiniPadding = function() {return 6;};
Lagomoro_Mission_Window_Content.prototype.BigPadding = function() {return 20;};
Lagomoro_Mission_Window_Content.prototype.smallFontSize = function() {return 14;};
Lagomoro_Mission_Window_Content.prototype.mediumFontSize = function() {return 16;};
Lagomoro_Mission_Window_Content.prototype.bigFontSize = function() {return 18;};
Lagomoro_Mission_Window_Content.prototype.setListWindow = function(listWindow) {
    this._listWindow = listWindow;
};
Lagomoro_Mission_Window_Content.prototype.setWord = function(word) {
    if (this._word !== word) {
        this._word = word;
	    this.refresh();
	}
};
Lagomoro_Mission_Window_Content.prototype.setItem = function(item) {
    if (this._item !== item) {
	    this._item = item;
	    this.refresh();
	}
};
Lagomoro_Mission_Window_Content.prototype.setPage = function(page0,page1) {
    this._page = [page0,page1];
};
Lagomoro_Mission_Window_Content.prototype.clearItem = function() {
    this._word = null;
    this._item = null;
    this._page = [0,0];
	this.refresh();
};
Lagomoro_Mission_Window_Content.prototype.processNormalCharacter = function(textState) {
    var c = textState.text[textState.index];
    var w = this.textWidth(c);
	if (this.width - 2 * this.standardPadding() - textState.x >= w){
        this.contents.drawText(c, textState.x, textState.y, w * 2, textState.height);
		textState.index++;
        textState.x += w;
    }else{
        this.processNewLine(textState);
		textState.index--;
        this.processNormalCharacter(textState);
	}
};
Lagomoro_Mission_Window_Content.prototype.refresh = function() {
    this.updateButtonsVisiblity();
    this.contents.clear();
    var word = this._word;
    var page = this._page;
    var item = this._item;

    var y = this.MiniPadding();
        
	if(word){
        this._standardFontSize = this.smallFontSize();
        this.drawTextEx('    ' + word, this.MiniPadding(), y);
        this.contents.clear();
        this._standardFontSize = this.smallFontSize();
        y = this.drawTextEx('    ' + word, this.MiniPadding(), y);
    }

    y += this.MiniPadding();

	if(item){
		this.contents.textColor = item.color;
        this.contents.fontSize = this.bigFontSize() + 2;
		this.contents.paintOpacity = $gameSystem.isMissionCompleted(item.chapter + '.' + item.id) ? this.translucentOpacity() : 255;
        var finish = $gameSystem.isMissionCompleted(item.chapter + '.' + item.id) ? '【已完成】' : '';
        var map = $gameSystem._Lagomoro_Mission_Mapshow === item.chapter + '.' + item.id ? '【正在追踪】' : '';
        this.drawText(map + item.name + finish, 0, y, this.width - 2*this.standardPadding(), 'center');

        this.contents.paintOpacity = 255;
        
        this.contents.textColor = ['#00FF00','#88FF00','#FFFF00','#FF8800','#FF0000'][item.difficulty - 1];
        var difficulty = Lagomoro.Mission.DIFFICULTY.length < item.difficulty ? '未定义' : Lagomoro.Mission.DIFFICULTY[item.difficulty - 1];
        this.drawText(difficulty, this.MiniPadding(), y, this.width - 2*this.standardPadding() - this.MiniPadding()*2, 'left');

		y += 36;
		this.contents.textColor = '#FFFFFF';
        
		this._standardFontSize = this.bigFontSize();
        y = this.drawTextEx('    '+item.description, this.MiniPadding(), y);
		
		y += this.MiniPadding();
        
        this.contents.fontSize = this.mediumFontSize();
        this._standardFontSize = this.mediumFontSize();
		for(var i = 0;i < item.childs.length;i++){
            if(!$gameSystem.isMissionHide(item.chapter + '.' + item.id+'.'+item.childs[i].id)){
                this.contents.textColor = ($gameSystem.isMissionCompleted(item.chapter + '.' + item.id+'.'+item.childs[i].id) ? '#999999' : '#FFFFFF');
                this.drawText('▪ ' + item.childs[i].name, this.BigPadding(), y, this.width - 2*this.standardPadding() - this.BigPadding()*2, 'left');
                this.drawText($gameSystem.missionRate(item.chapter +'.'+item.id+'.'+item.childs[i].id), this.BigPadding(), y, this.width - 2*this.standardPadding() - this.BigPadding()*2 - this.MiniPadding(), 'right');
                this.contents.textColor = '#FFFFFF';
                y += this.standardFontSize() + this.textPadding();
            }
	    }
        
        if(item.reward.length !== 0){
            y += this.height/20;
            this.contents.fontSize = this.bigFontSize();
            this._standardFontSize = this.bigFontSize();
            this.contents.paintOpacity = $gameSystem.isMissionCompleted(item.chapter + '.' + item.id) ? this.translucentOpacity() : 255;
            var get = $gameSystem.isMissionCompleted(item.chapter + '.' + item.id) ? '【已领取】' : '';
            this.drawText('任务奖励' + get + '：', this.MiniPadding()+10, y, this.width - 2*this.standardPadding() - this.MiniPadding(), 'left');
            y += this.standardFontSize() + this.textPadding() + 3;
            
            this.contents.fontSize = this.mediumFontSize();
            this._standardFontSize = this.mediumFontSize();
            
            var drawints = [0, 0];
            // 存储物品奖励信息，包含颜色数据
            var itemRewards = [];
            for(var i = 0;i < item.reward.length;i++){
                if(item.reward[i][0] === 'EXP'){
                    drawints[0] = parseInt(item.reward[i][1]);
                }else if(item.reward[i][0] === 'MONEY'){
                    drawints[1] = parseInt(item.reward[i][1]);
                }else if(item.reward[i][0] === 'ITEM'){
                    var itemData = $dataItems[item.reward[i][1]];
                    itemRewards.push({
                        text: itemData.name + '*' + item.reward[i][2],
                        itemData: itemData
                    });
                }else if(item.reward[i][0] === 'WEAPON'){
                    var weaponData = $dataWeapons[item.reward[i][1]];
                    itemRewards.push({
                        text: weaponData.name + '*' + item.reward[i][2],
                        itemData: weaponData
                    });
                }else if(item.reward[i][0] === 'ARMOR'){
                    var armorData = $dataArmors[item.reward[i][1]];
                    itemRewards.push({
                        text: armorData.name + '*' + item.reward[i][2],
                        itemData: armorData
                    });
                }else if(item.reward[i][0] === 'POTENTIAL'){
                    // 武艺潜能奖励显示（固定使用物品ID 100）
                    var potentialData = $dataItems[100];
                    itemRewards.push({
                        text: potentialData.name + '*' + item.reward[i][1],
                        itemData: potentialData
                    });
                }else if(item.reward[i][0] === 'LIFEEXP'){
                    // 生活经验奖励显示（固定使用物品ID 99）
                    var lifeExpData = $dataItems[99];
                    itemRewards.push({
                        text: lifeExpData.name + '*' + item.reward[i][1],
                        itemData: lifeExpData
                    });
                }
            }
            
            var ssl = '';
            if(drawints[0] !== 0){
                ssl += drawints[0] + ' ' + TextManager.expA;
                ssl += '   ';
            }
            if(drawints[1] !== 0){
                ssl += drawints[1] + ' ' + TextManager.currencyUnit;
                ssl += '   ';
            }
            this.drawText(ssl, this.MiniPadding()+14, y, this.width - 2*this.standardPadding() - 6, 'left');
            if(ssl !== ''){
                y += this.standardFontSize() + this.textPadding();
            }
           
            // 绘制物品奖励，使用对应的颜色
            if (itemRewards.length > 0) {
                this.drawItemRewardsWithColor(itemRewards, this.MiniPadding()+14, y, this.width - 2*this.standardPadding() - 6);
            }
        }

        this.contents.fontSize = this.smallFontSize();
        this._standardFontSize = this.smallFontSize();
        this.contents.paintOpacity = 255;
    }
    if(page[1] > 0){
        this.contents.fontSize = this.mediumFontSize();
        this.drawText('Page ' + page[0] + '/' + page[1], 0, this.height - this.standardFontSize()*3 - this.standardPadding()*3 - this.MiniPadding()*2, this.width - this.standardPadding()*2, 'center');
        this.contents.fontSize = this.smallFontSize();
        this.drawText('按下Left/Right翻页  按下确定切换任务追踪模式', 0, this.height - this.standardFontSize() - this.standardPadding()*3 - this.MiniPadding()*2, this.width - this.standardPadding()*2, 'center');
    }else if(word){
        this.contents.fontSize = this.mediumFontSize();
        this.drawText('当前本章节无任务', 0, this.height - this.standardFontSize()*3 - this.standardPadding()*3 - this.MiniPadding()*2, this.width - this.standardPadding()*2, 'center');
        this.contents.fontSize = this.smallFontSize();
        this.drawText('按下Left/Right翻页  按下确定切换任务追踪模式', 0, this.height - this.standardFontSize() - this.standardPadding()*3 - this.MiniPadding()*2, this.width - this.standardPadding()*2, 'center');
    }
};

// 绘制带颜色的物品奖励
Lagomoro_Mission_Window_Content.prototype.drawItemRewardsWithColor = function(itemRewards, x, y, width) {
    if (itemRewards.length === 0) return;

    var currentX = x;
    var originalColor = this.contents.textColor;

    for (var i = 0; i < itemRewards.length; i++) {
        var reward = itemRewards[i];

        // 获取物品对应的颜色
        var itemColor = this.getItemColorFromICI(reward.itemData, originalColor);

        // 设置物品颜色
        this.changeTextColor(itemColor);

        // 绘制物品文字
        this.drawText(reward.text, currentX, y, width, 'left');

        // 计算下一个物品的位置
        var textWidth = this.contents.measureTextWidth(reward.text);
        currentX += textWidth;

        // 如果不是最后一个物品，添加间距
        if (i < itemRewards.length - 1) {
            this.changeTextColor(originalColor);
            this.drawText('   ', currentX, y, width, 'left');
            currentX += this.contents.measureTextWidth('   ');
        }
    }

    // 恢复原始颜色
    this.changeTextColor(originalColor);
};

// 根据物品的<ici:n>标签获取对应颜色
Lagomoro_Mission_Window_Content.prototype.getItemColorFromICI = function(itemData, defaultColor) {
    // 如果没有物品数据，返回默认颜色
    if (!itemData) {
        return defaultColor || '#ffffff';
    }

    // 检查物品是否有ici标签
    var iciValue = 1; // 默认为1（白色）
    if (itemData.meta && itemData.meta.ici != null) {
        iciValue = Number(itemData.meta.ici);
    }

    // 根据ici值返回对应颜色（参考Xiao_colorto.js的颜色定义）
    switch (iciValue) {
        case 1: return '#ffffff';                    // 一般品质（白色）
        case 2: return 'rgba(128, 255, 128, 1)';    // 平庸品质（绿色）
        case 3: return 'rgba(57, 185, 255, 1)';     // 精良品质（蓝色）
        case 4: return 'rgba(128, 100, 245, 1)';    // 卓越品质（紫色）
        case 5: return 'rgba(255, 40, 255, 1)';     // 专属物品（品红色）
        case 6: return 'rgba(255, 128, 0, 1)';      // 传说品质（橙色）
        case 7: return 'rgba(253, 55, 55, 1)';      // 神秘品质（红色）
        case 8: return 'rgba(255, 255, 128, 1)';    // 特殊品质（黄色）
        default: return defaultColor || '#ffffff';   // 默认颜色
    }
};

Lagomoro_Mission_Window_Content.prototype.createButtons = function() {
    var bitmap = ImageManager.loadSystem('ButtonSet');
    var buttonWidth = 48;
    var buttonHeight = 48;
    this._buttons = [];
    for (var i = 0; i < 2; i++) {
        var button = new Sprite_Button();
        var x = buttonWidth * [1, 2][i];
        var w = buttonWidth * (i === 2 ? 2 : 1);
        button.bitmap = bitmap;
        button.setColdFrame(x, 0, w, buttonHeight);
        button.setHotFrame(x, buttonHeight, w, buttonHeight);
        button.visible = false;
        this._buttons.push(button);
        this.addChild(button);

        button.isButtonTouched = function() {
            var x = this.canvasToLocalX(TouchInput.x);
            var y = this.canvasToLocalY(TouchInput.y);
            var sw = this.width * this.scale.x;
            var sh = this.height * this.scale.y;
            var dx = -sh/2;
            var dy = -sw/2;
            return x >= dx && y >= dy && x < sh/2 && y < sw/2;
        };

        button.anchor.x = 0.5;
        button.anchor.y = 0.5;
        button.rotation = Math.PI*0.5;
        button.x = [buttonWidth,this.width - buttonWidth][i];
        button.y = this.height - buttonHeight;
    }
    this._buttons[0].setClickHandler(this.onButtonLeft.bind(this));
    this._buttons[1].setClickHandler(this.onButtonRight.bind(this));
};
Lagomoro_Mission_Window_Content.prototype.onButtonLeft = function() {
    if(this._listWindow){
        this._listWindow._page --;
        SoundManager.playCursor();
        this._listWindow.setHelpWindowPage();
    }
};
Lagomoro_Mission_Window_Content.prototype.onButtonRight = function() {
    if(this._listWindow){
        this._listWindow._page ++;
        SoundManager.playCursor();
        this._listWindow.setHelpWindowPage();
    }
};
Lagomoro_Mission_Window_Content.prototype.updateButtonsVisiblity = function() {
    if (this._item && this._word) {
        this.showButtons();
    } else {
        this.hideButtons();
    }
};
Lagomoro_Mission_Window_Content.prototype.showButtons = function() {
    for (var i = 0; i < this._buttons.length; i++) {
        this._buttons[i].visible = true;
    }
};
Lagomoro_Mission_Window_Content.prototype.hideButtons = function() {
    for (var i = 0; i < this._buttons.length; i++) {
        this._buttons[i].visible = false;
    }
};
Lagomoro_Mission_Window_Content.prototype.drawTextEx = function(text, x, y) {
    if (text) {
        var textState = { index: 0, x: x, y: y, left: x };
        textState.text = this.convertEscapeCharacters(text);
        textState.height = this.calcTextHeight(textState, false);
        this.resetFontSettings();
        while (textState.index < textState.text.length) {
            this.processCharacter(textState);
        }
        return textState.y + textState.height;
    } else {
        return 0;
    }
};
// ======================================================================
// * 地图任务窗口
// ======================================================================
// ======================================================================
// * Game_System
// ======================================================================
Game_System.prototype.Lagomoro_Mission_Map_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
    this.Lagomoro_Mission_Map_initialize();
    this._Lagomoro_Mission_Mapshow = null;
};
// ======================================================================
// * Window_Lagomoro_Mission
// ======================================================================
function Window_Lagomoro_Mission() {this.initialize.apply(this, arguments);}
Window_Lagomoro_Mission.prototype = Object.create(Window_Base.prototype);
Window_Lagomoro_Mission.prototype.constructor = Window_Lagomoro_Mission;
Window_Lagomoro_Mission.prototype.initialize = function() {
    Window_Base.prototype.initialize.call(this, ConfigManager.Lagomoro_Mission_LR ? 0 : Graphics.boxWidth - this.windowWidth(), Graphics.boxHeight * (ConfigManager.Lagomoro_Mission_UD/100), this.windowWidth(), this.windowHeight());
    this.opacity = Lagomoro.Mission.MAP.ALPHA;
    this._updateTime = 0;
    if($gameSystem._Lagomoro_Mission_Mapshow){
        this.refresh();
    }
};
Window_Lagomoro_Mission.prototype.standardFontSize = function() {return 14;};
Window_Lagomoro_Mission.prototype.standardPadding = function() {return Lagomoro.Mission.MAP.ALPHA ? 12 : 0;};
Window_Lagomoro_Mission.prototype.textPadding = function() {return 5;};
Window_Lagomoro_Mission.prototype.miniPadding = function() {return 10;};
Window_Lagomoro_Mission.prototype.windowWidth = function() {return Lagomoro.Mission.MAP.WIDTH;};
Window_Lagomoro_Mission.prototype.windowHeight = function() {return Graphics.boxHeight};
Window_Lagomoro_Mission.prototype.update = function() {
    Window_Base.prototype.update.call(this);
    this._updateTime ++;
    if(this._updateTime === 15 && $gameSystem._Lagomoro_Mission_Mapshow){
        this.refresh();
        this._updateTime = 0;
    }
};
Window_Lagomoro_Mission.prototype.refresh = function() {
    var item = Lagomoro_Xlsx.getData($gameSystem._Lagomoro_Mission_Mapshow);
    var width = this.contentsWidth();
    var height = this.standardPadding();
    height += this.standardFontSize()*2 + this.textPadding();
    height = this.drawTextEx(item.description, this.miniPadding(), height);
    for(var i = 0;i < item.childs.length;i++){
        if(!$gameSystem.isMissionHide($gameSystem._Lagomoro_Mission_Mapshow+'.'+item.childs[i].id)){
            height += this.standardFontSize() + this.textPadding();
        }
    }
    height += this.miniPadding()*1.8;
    height += this.standardPadding();
    
    this.height = height;

    this.contents.clear();
    this.drawBackground(width, height);

    var y = 0;

    this.contents.fontSize += 2;
    this.contents.textColor = item.color;
    this.contents.paintOpacity = $gameSystem.isMissionCompleted($gameSystem._Lagomoro_Mission_Mapshow) ? this.translucentOpacity() : 255;
    var finish = $gameSystem.isMissionCompleted($gameSystem._Lagomoro_Mission_Mapshow) ? '【已完成】' : '';
    this.drawText(item.name + finish, 0, y, this.width - 2*this.standardPadding(), 'center');
    this.contents.fontSize = this.standardFontSize();
    
    y += this.standardFontSize()*2 + this.textPadding();

    this.contents.paintOpacity = 255;
    this.contents.textColor = '#FFFFFF';
    
    y = this.drawTextEx(item.description, this.miniPadding(), y);
    
    for(var i = 0;i < item.childs.length;i++){
        if(!$gameSystem.isMissionHide($gameSystem._Lagomoro_Mission_Mapshow+'.'+item.childs[i].id)){
            this.contents.textColor = ($gameSystem.isMissionCompleted($gameSystem._Lagomoro_Mission_Mapshow+'.'+item.childs[i].id) ? '#999999' : '#FFFFFF');
            this.drawText('▪ ' + item.childs[i].name, this.miniPadding(), y, this.width - 2*this.standardPadding() - this.miniPadding()*2, 'left');
            this.drawText($gameSystem.missionRate($gameSystem._Lagomoro_Mission_Mapshow+'.'+item.childs[i].id), this.miniPadding(), y, this.width - 2*this.standardPadding() - this.miniPadding()*2, 'right');
            this.contents.textColor = '#FFFFFF';
            y += this.standardFontSize() + this.textPadding();
        }
    }
};
Window_Lagomoro_Mission.prototype.drawBackground = function(width, height) {
	this.contents.context.fillStyle = Lagomoro.Mission.MAP.COLOR;
    this.contents.context.fillRect(0, 0, width, height);
};
Window_Lagomoro_Mission.prototype.processNormalCharacter = function(textState) {
    var c = textState.text[textState.index];
    var w = this.textWidth(c);
	if (this.width - 2 * this.standardPadding() - textState.x >= w){
        this.contents.drawText(c, textState.x, textState.y, w * 2, textState.height);
		textState.index++;
        textState.x += w;
    }else{
        this.processNewLine(textState);
		textState.index--;
        this.processNormalCharacter(textState);
	}
};
Window_Lagomoro_Mission.prototype.drawTextEx = function(text, x, y) {
    if (text) {
        var textState = { index: 0, x: x, y: y, left: x };
        textState.text = this.convertEscapeCharacters(text);
        textState.height = this.calcTextHeight(textState, false);
        this.resetFontSettings();
        while (textState.index < textState.text.length) {
            this.processCharacter(textState);
        }
        return textState.y + textState.height;
    } else {
        return 0;
    }
};
// ======================================================================
// * Scene_Map
// ======================================================================
Scene_Map.prototype.Lagomoro_Mission_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
Scene_Map.prototype.createDisplayObjects = function() {
	this.Lagomoro_Mission_createDisplayObjects();
	this.Lagomoro_createMissionWindow();
};
Scene_Map.prototype.Lagomoro_createMissionWindow = function() {
    this._Lagomoro_MissionWindow = new Window_Lagomoro_Mission();
    this._windowLayer.addChildAt(this._Lagomoro_MissionWindow,0);
};
Scene_Map.prototype.Lagomoro_Mission_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function() {
    this.Lagomoro_Mission_update();
    this._Lagomoro_MissionWindow.move(ConfigManager.Lagomoro_Mission_LR ? 0 : Graphics.boxWidth - this._Lagomoro_MissionWindow.windowWidth(), Graphics.boxHeight * (ConfigManager.Lagomoro_Mission_UD/100), this._Lagomoro_MissionWindow.width,this._Lagomoro_MissionWindow.height);
    if($gameMap._interpreter.isRunning()||!$gameSystem._Lagomoro_Mission_Mapshow){
        this._Lagomoro_MissionWindow.close();
    }else{
        this._Lagomoro_MissionWindow.open();  
    }
};

// ======================================================================
// * 玩家设置模块
// ======================================================================
// ======================================================================
// * ConfigManager
// ======================================================================
ConfigManager.Lagomoro_Mission_LR = Lagomoro.Mission.MAP.LR;
ConfigManager.Lagomoro_Mission_UD = Lagomoro.Mission.MAP.UD*10;
ConfigManager.makeData = function() {
    var config = {};
    config.alwaysDash = this.alwaysDash;
    config.commandRemember = this.commandRemember;
    config.bgmVolume = this.bgmVolume;
    config.bgsVolume = this.bgsVolume;
    config.meVolume = this.meVolume;
    config.seVolume = this.seVolume;
    config.Lagomoro_Mission_LR = this.Lagomoro_Mission_LR;
    config.Lagomoro_Mission_UD = this.Lagomoro_Mission_UD;
    return config;
};
ConfigManager.Lagomoro_Mission_applyData = ConfigManager.applyData;
ConfigManager.applyData = function(config) {
    this.Lagomoro_Mission_applyData(config);
    this.Lagomoro_Mission_LR = this.readLagomoro_Mission_LR(config, 'Lagomoro_Mission_LR');
    this.Lagomoro_Mission_UD = this.readLagomoro_Mission_UD(config, 'Lagomoro_Mission_UD');
};
ConfigManager.readLagomoro_Mission_LR = function(config, name) {
    var value = config[name];
    if (value !== undefined) {
        return value;
    } else {
        return Lagomoro.Mission.MAP.LR;
    }
};
ConfigManager.readLagomoro_Mission_UD = function(config, name) {
    var value = config[name];
    if (value !== undefined) {
        return Number(value).clamp(0, 100);
    } else {
        return Lagomoro.Mission.MAP.UD*10;
    }
};
// ======================================================================
// * Window_Options
// ======================================================================
Window_Options.prototype.Lagomoro_Mission_makeCommandList = Window_Options.prototype.makeCommandList
Window_Options.prototype.makeCommandList = function() {
    this.Lagomoro_Mission_makeCommandList();
    this.addMissionOptions();
};
Window_Options.prototype.addMissionOptions = function() {
    this.addCommand('地图任务窗口位置', 'Lagomoro_Mission_LR');
    this.addCommand('地图任务窗口高度', 'Lagomoro_Mission_UD');
};
Window_Options.prototype.Lagomoro_Mission_statusText = Window_Options.prototype.statusText;
Window_Options.prototype.statusText = function(index) {
    var symbol = this.commandSymbol(index);
    var value = this.getConfigValue(symbol);
    if (symbol === 'Lagomoro_Mission_LR') {
        return value ? '左' : '右';
    }
    if (symbol === 'Lagomoro_Mission_UD') {
        return this.volumeStatusText(value);
    }
    return this.Lagomoro_Mission_statusText(index);
};
Window_Options.prototype.Lagomoro_Mission_processOk = Window_Options.prototype.processOk;
Window_Options.prototype.processOk = function() {
    var index = this.index();
    var symbol = this.commandSymbol(index);
    var value = this.getConfigValue(symbol);
    if (symbol === 'Lagomoro_Mission_LR') {
        this.changeValue(symbol, !value);
        return;
    }
    if (symbol === 'Lagomoro_Mission_UD') {
        value += 5;
        if (value > 100) {
            value = 0;
        }
        value = value.clamp(0, 100);
        this.changeValue(symbol, value);
        return;
    }
    this.Lagomoro_Mission_processOk();
};
Window_Options.prototype.Lagomoro_Mission_cursorRight = Window_Options.prototype.cursorRight;
Window_Options.prototype.cursorRight = function(wrap) {
    var index = this.index();
    var symbol = this.commandSymbol(index);
    var value = this.getConfigValue(symbol);
    if (symbol === 'Lagomoro_Mission_LR') {
        this.changeValue(symbol, true);
        return;
    }
    if (symbol === 'Lagomoro_Mission_UD') {
        value += 5;
        value = value.clamp(0, 100);
        this.changeValue(symbol, value);
        return;
    }
    this.Lagomoro_Mission_cursorRight(wrap);
};
Window_Options.prototype.Lagomoro_Mission_cursorLeft = Window_Options.prototype.cursorLeft;
Window_Options.prototype.cursorLeft = function(wrap) {
    var index = this.index();
    var symbol = this.commandSymbol(index);
    var value = this.getConfigValue(symbol);
    if (symbol === 'Lagomoro_Mission_LR') {
        this.changeValue(symbol, false);
        return;
    }
    if (symbol === 'Lagomoro_Mission_UD') {
        value -= 5;
        value = value.clamp(0, 100);
        this.changeValue(symbol, value);
        return;
    }
    this.Lagomoro_Mission_cursorLeft(wrap);
};