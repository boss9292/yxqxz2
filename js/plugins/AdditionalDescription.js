//=============================================================================
// AdditionalDescription.js
// ----------------------------------------------------------------------------
// Copyright (c) 2015 Triacontane
// This software is released under the MIT License.
// http://opensource.org/licenses/mit-license.php
// ----------------------------------------------------------------------------
// Version
// 1.1.7 2024/01/01 增强对锻造大师插件的支持，修复锻造信息显示问题
// 1.1.6 2024/01/01 修复setParentWindow方法不存在错误，添加更多安全检查
// 1.1.5 2024/01/01 修复undefined对象访问错误，添加安全检查
// 1.1.4 2017/01/12 メモ欄の値が空で設定された場合にエラーが発生するかもしれない問題を修正
// 1.1.3 2016/09/20 説明文の文字に「>」「<」を表示できるようエスケープ処理を追加
// 1.1.2 2016/09/07 同じ説明文のアイテムが連続していたときに切り替えメッセージが表示されない問題を修正
// 1.1.1 2016/09/06 親のウィンドウがアクティブなときのみ操作できるよう修正
// 1.1.0 2016/09/01 マウス操作、タッチ操作でも切り替えられる機能を追加
//                  切り替え中にキャンセルしたときに描画内容が一部残ってしまう不具合を修正
// 1.0.0 2016/09/01 初版
// ----------------------------------------------------------------------------
// [Blog]   : http://triacontane.blogspot.jp/
// [Twitter]: https://twitter.com/triacontane/
// [GitHub] : https://github.com/triacontane/
//=============================================================================

/*:
 * @plugindesc 附加描述
 * @author triacontane
 *
 * @param ButtonName
 * @text 切换按钮名称
 * @desc 切换帮助按钮名称(shift/control/tab)
 * @default shift
 *
 * @param KeyCode
 * @text 键码
 * @desc 想要使用按钮名中指定以外的按钮时，请在这里直接记述键码。
 * @default 0
 *
 * @param ChangePage
 * @text 右下角显示名
 * @desc 窗口右下角显示的页面切换签名字符串。控制字符可用
 * @default Shift键翻页
 *
 * @param ValidTouch
 * @text 左键单击也可切换
 * @desc 触摸帮助窗口or 左键单击也可以切换窗口。
 * @default ON
 *
 * @param EnableForgingInfo
 * @text 启用锻造信息显示
 * @desc 是否启用锻造大师插件的锻造信息显示
 * @type boolean
 * @default ON
 *
 * @help 
 这个插件可以在RPG Maker MV帮助窗口中添加第二页内容，
 用于显示额外的描述信息。

 基本功能
 在物品/技能/装备等的帮助窗口中添加第二页描述
 通过按键切换主描述和附加描述
 支持静态文本和动态脚本两种附加描述方式
 *
 静态文本描述
 在物品、技能等的备注栏中添加以下任意一种标签：
 
  <ADDescription:此处为附加说明文本>
 

 动态脚本示例
 在脚本中可以使用item变量引用当前物品对象：
 
  <ADScript:示例脚本>
 
 锻造大师插件支持
 当启用锻造信息显示时，会自动显示锻造大师强化的详细信息，
 包括锻造大师名称、强化属性和数值等信息。
 
 *
 *想在文章、脚本中使用不等号时，请记述如下。
 * < → &lt;
 * > → &gt;
 *
 *此插件没有插件命令。
 *
 *使用条款：
 *可擅自修改、再分发给作者，使用形式（商用、18禁使用等）
 *不受限制。
 *此插件已属于您。
 */
/*:ja
 * @plugindesc ヘルプ説明追加プラグイン
 * @author トリアコンタン
 *
 * @param ボタン名
 * @desc ヘルプを切り替えるボタン名です。(shift/control/tab)
 * @default shift
 *
 * @param キーコード
 * @desc ボタン名に指定された以外のボタンを使いたい場合はここにキーコードを直接記述してください。
 * @default 0
 *
 * @param ページ切り替え
 * @desc ウィンドウの右下に表示されるページ切り替えサイン文字列です。制御文字が使用できます。
 * @default Push Shift
 *
 * @param タッチ操作有効
 * @desc ヘルプウィンドウをタッチ or 左クリックすることでもウィンドウを切り替えることができます。
 * @default ON
 *
 * @param 鍛造情報表示有効
 * @desc 鍛造マスタープラグインの鍛造情報表示を有効にします。
 * @type boolean
 * @default ON
 *
 * @help ヘルプウィンドウに2ページ目を追加して好きな情報を表示できます。
 * 指定されたキーで入れ替えます。
 *
 * アイテム・スキルのデータベースのメモ欄に以下の通り記述してください。
 * <AD説明:sampleText>         # 文字列「sampleText」が表示されます。
 * <ADDescription:sampleText>  # 同上
 * <ADスクリプト:sampleScript> #「sampleScript」の評価結果が表示されます。
 * <ADScript:sampleScript>     # 同上
 *
 * いずれも制御文字が一通り使用できます。
 * また、スクリプト中では「item」というローカル変数で対象データを参照できます。
 * 消費MPや価格などのデータベース情報を動的に表示できます。
 *
 * 文章、スクリプト中で不等号を使いたい場合、以下のように記述してください。
 * < → &lt;
 * > → &gt;
 *
 * このプラグインにはプラグインコマンドはありません。
 *
 * 利用規約：
 *  作者に無断で改変、再配布が可能で、利用形態（商用、18禁利用等）
 *  についても制限はありません。
 *  このプラグインはもうあなたのものです。
 */

(function() {
    'use strict';
    var pluginName    = 'AdditionalDescription';
    var metaTagPrefix = 'AD';

    var getParamOther = function(paramNames) {
        if (!Array.isArray(paramNames)) paramNames = [paramNames];
        for (var i = 0; i < paramNames.length; i++) {
            var name = PluginManager.parameters(pluginName)[paramNames[i]];
            if (name) return name;
        }
        return null;
    };

    var getParamString = function(paramNames) {
        var value = getParamOther(paramNames);
        return value === null ? '' : value;
    };

    var getParamNumber = function(paramNames, min, max) {
        var value = getParamOther(paramNames);
        if (arguments.length < 2) min = -Infinity;
        if (arguments.length < 3) max = Infinity;
        return (parseInt(value, 10) || 0).clamp(min, max);
    };

    var getParamBoolean = function(paramNames) {
        var value = getParamOther(paramNames);
        return (value || '').toUpperCase() === 'ON';
    };

    var getArgString = function(arg, upperFlg) {
        arg = convertEscapeCharacters(arg);
        return upperFlg ? arg.toUpperCase() : arg;
    };

    var getMetaValue = function(object, name) {
        // 添加安全检查，防止访问undefined对象的属性
        if (!object || !object.meta) {
            return undefined;
        }
        var metaTagName = metaTagPrefix + (name ? name : '');
        return object.meta.hasOwnProperty(metaTagName) ? object.meta[metaTagName] : undefined;
    };

    var getMetaValues = function(object, names) {
        if (!Array.isArray(names)) return getMetaValue(object, names);
        for (var i = 0, n = names.length; i < n; i++) {
            var value = getMetaValue(object, names[i]);
            if (value !== undefined) return value;
        }
        return undefined;
    };

    var convertEscapeCharacters = function(text) {
        if (text == null || text === true) text = '';
        text = text.replace(/&gt;?/gi, '>');
        text = text.replace(/&lt;?/gi, '<');
        var windowLayer = SceneManager._scene._windowLayer;
        return windowLayer ? windowLayer.children[0].convertEscapeCharacters(text) : text;
    };

    //=============================================================================
    // パラメータの取得と整形
    //=============================================================================
    var paramButtonName = getParamString(['ButtonName', 'ボタン名']);
    var paramKeyCode    = getParamNumber(['KeyCode', 'キーコード']);
    if (paramKeyCode) Input.keyMapper[paramKeyCode] = pluginName;
    var paramChangePage = getParamString(['ChangePage', 'ページ切り替え']);
    var paramValidTouch = getParamBoolean(['ValidTouch', 'タッチ操作有効']);
    var paramEnableForgingInfo = getParamBoolean(['EnableForgingInfo', '鍛造情報表示有効']);

    // 调试降噪：仅测试模式输出，并对重复/高频日志限流
    var DEBUG_LOGS = (typeof Utils !== 'undefined' && Utils.isOptionValid) ? Utils.isOptionValid('test') : false;
    var AD_Logger = (function(){
        var lastKey = '';
        var lastTs = 0;
        var count = 0;
        var cooldownMs = 2000; // 2秒内同类只打一次
        var maxPerSession = 8; // 单次会话最多输出8条
        function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
        function key(args){
            try { return Array.prototype.slice.call(args).map(function(a){ return (a && a.message) ? a.message : String(a); }).join('|').slice(0,160); }
            catch(_) { return 'AD_logger_key'; }
        }
        function ok(args){
            if (!DEBUG_LOGS) return false;
            var k = key(args), t = now();
            if (k === lastKey && (t - lastTs) < cooldownMs) return false;
            if (count >= maxPerSession) return false;
            lastKey = k; lastTs = t; count++;
            return true;
        }
        return {
            log: function(){ if (ok(arguments)) console.log.apply(console, arguments); },
            warn: function(){ if (ok(arguments)) console.warn.apply(console, arguments); },
            error:function(){ if (ok(arguments)) console.error.apply(console, arguments); }
        };
    })();

    //=============================================================================
    // Window_Selectable
    //  自分自身への参照をヘルプウィンドウに渡します。
    //=============================================================================
    var _Window_Selectable_setHelpWindow = Window_Selectable.prototype.setHelpWindow;
    Window_Selectable.prototype.setHelpWindow = function(helpWindow) {
        _Window_Selectable_setHelpWindow.apply(this, arguments);
        // 添加安全检查，确保helpWindow存在且setParentWindow方法可用
        if (this._helpWindow && typeof this._helpWindow.setParentWindow === 'function') {
            this._helpWindow.setParentWindow(this);
        }
    };

    //=============================================================================
    // Window_Help
    //  追加ヘルプ情報の保持と表示
    //=============================================================================
    var _Window_Help_initialize = Window_Help.prototype.initialize;
    Window_Help.prototype.initialize = function(numLines) {
        _Window_Help_initialize.apply(this, arguments);
        this._parentWindows = [];
    };

    var _Window_Help_setItem      = Window_Help.prototype.setItem;
    Window_Help.prototype.setItem = function(item) {
        this._anotherText = null;
        this._item        = item;
        this._itemExist   = true;
        if (item) {
            try {
                this.setAnother();
            } catch (e) {
                AD_Logger.error('AdditionalDescription.js: setAnother() 执行错误:', e && e.stack ? e.stack : e);
                this._anotherText = null;
            }
        }
        _Window_Help_setItem.apply(this, arguments);
        this._originalText       = this._text;
        this._anotherTextVisible = false;
        this._item               = null;
        this._itemExist          = false;
    };

    var _Window_Help_setText = Window_Help.prototype.setText;
    Window_Help.prototype.setText = function(text) {
        if (this._text === text) {
            this.refresh();
        }
        _Window_Help_setText.apply(this, arguments);
    };

    Window_Help.prototype.setParentWindow = function(parentWindow) {
        // 添加安全检查
        if (!parentWindow || !this._parentWindows) {
            return;
        }
        if (!this._parentWindows.contains(parentWindow)) {
            this._parentWindows.push(parentWindow);
        }
    };

    Window_Help.prototype.setAnother = function() {
        this.setAnotherDescription();
        if (this._anotherText === null) this.setAnotherScript();
        // 增强：如果没有找到ADScript，检查锻造信息
        if (this._anotherText === null && paramEnableForgingInfo) {
            this.setForgingDescription();
        }
    };

    Window_Help.prototype.setAnotherScript = function() {
        var item  = this._item;
        // 添加安全检查
        if (!item) {
            return;
        }
        var value = getMetaValues(item, ['スクリプト', 'Script']);
        if (value) {
            try {
                this._anotherText = String(eval(getArgString(value)));
            } catch (e) {
                AD_Logger.error('AdditionalDescription.js: 脚本执行错误:', e && e.stack ? e.stack : e);
                this._anotherText = null;
            }
        }
    };

    Window_Help.prototype.setAnotherDescription = function() {
        var item  = this._item;
        // 添加安全检查
        if (!item) {
            return;
        }
        var value = getMetaValues(item, ['説明', 'Description']);
        if (value) {
            this._anotherText = getArgString(value);
        }
    };

    // 新增：设置锻造描述功能
    Window_Help.prototype.setForgingDescription = function() {
        var item = this._item;
        if (!item || !paramEnableForgingInfo) {
            return;
        }

        try {
            // 检查是否有锻造历史
            if (!item._forgingHistory || item._forgingHistory.length === 0) {
                return;
            }

            var desc = "";
            var history = item._forgingHistory[item._forgingHistory.length - 1];
            
            if (history) {
                var randomSum = history.randomSum || 0;
                var bonusValue = randomSum < 600 ? 600 : randomSum;
                
                desc += "\\c[6]【锻造大师：" + (history.masterName || "未知") + "】\\c[0]\\n";
                desc += "\\c[3]" + (history.targetAttribute || "未知属性") + "\\c[0] +" + bonusValue;
                
                // 如果有基础提升，添加简短说明
                if (history.boostedAttributes && history.boostedAttributes.length > 0) {
                    desc += " (基础300)";
                }

                // 如果有多个锻造历史，显示历史数量
                if (item._forgingHistory.length > 1) {
                    desc += "\\n\\c[2]锻造次数：" + item._forgingHistory.length + "\\c[0]";
                }
            }

            if (desc) {
                this._anotherText = desc;
            }
        } catch (error) {
            AD_Logger.error('AdditionalDescription.js: 设置锻造描述失败:', error);
        }
    };

    var _Window_Help_refresh      = Window_Help.prototype.refresh;
    Window_Help.prototype.refresh = function() {
        _Window_Help_refresh.apply(this, arguments);
        this.refreshChangePage();
    };

    Window_Help.prototype.refreshChangePage = function() {
        if (paramChangePage && this._anotherText && this._itemExist) {
            var width = this.drawTextEx(paramChangePage, 0, this.contents.height);
            this.drawTextEx(paramChangePage, this.contentsWidth() - width, this.contentsHeight() - this.lineHeight());
        } else {
            this._anotherText  = null;
            this._originalText = null;
        }
    };

    var _Window_Help_update      = Window_Help.prototype.update;
    Window_Help.prototype.update = function() {
        // 修复update方法的调用
        if (_Window_Help_update) {
            _Window_Help_update.apply(this, arguments);
        } else {
            Window_Base.prototype.update.call(this);
        }
        if (this.isOpen() && this.visible) {
            this.updateAnotherDesc();
        }
    };

    Window_Help.prototype.updateAnotherDesc = function() {
        if (this._anotherText && this.isAnotherTriggered() && this.isAnyParentActive()) {
            SoundManager.playCursor();
            this._anotherTextVisible = !this._anotherTextVisible;
            this._itemExist = true;
            this.setText(this._anotherTextVisible ? this._anotherText : this._originalText);
            this._itemExist = false;
        }
    };

    Window_Help.prototype.isAnotherTriggered = function() {
        return Input.isTriggered(this.getToggleDescButtonName()) ||
            (this.isTouchedInsideFrame() && TouchInput.isTriggered() && paramValidTouch);
    };

    Window_Help.prototype.isAnyParentActive = function() {
        // 添加安全检查
        if (!this._parentWindows || !Array.isArray(this._parentWindows)) {
            return false;
        }
        return this._parentWindows.some(function(win) {
            return win && win.active;
        });
    };

    Window_Help.prototype.getToggleDescButtonName = function() {
        return paramKeyCode ? pluginName : paramButtonName;
    };

    Window_Help.prototype.isTouchedInsideFrame = function() {
        // 安全检查，确保Window_Selectable.prototype.isTouchedInsideFrame存在
        if (typeof Window_Selectable.prototype.isTouchedInsideFrame === 'function') {
            return Window_Selectable.prototype.isTouchedInsideFrame.call(this);
        }
        return false;
    };

    // 增强：添加调试功能
    Window_Help.prototype.debugForgingInfo = function() {
        if (!DEBUG_LOGS) return; // 生产环境静默
        if (this._item) {
            AD_Logger.log('当前物品名称:', this._item && this._item.name);
            var hist = this._item._forgingHistory || [];
            AD_Logger.log('锻造历史条数:', hist.length);
            AD_Logger.log('启用锻造信息:', paramEnableForgingInfo);
        }
    };

    // 全局调试函数
    window.debugForgingDescription = function() {
        if (!DEBUG_LOGS) return; // 仅测试模式可用
        if (SceneManager._scene && SceneManager._scene._helpWindow) {
            SceneManager._scene._helpWindow.debugForgingInfo();
        }
    };

    // 测试锻造信息显示功能
    window.testForgingDescription = function() {
        if (!DEBUG_LOGS) return; // 仅测试模式可用
        AD_Logger.log('=== 🔨 测试锻造信息显示功能 ===');
        
        // 检查插件是否启用
        AD_Logger.log('1. 检查AdditionalDescription插件状态...');
        AD_Logger.log('插件启用状态:', paramEnableForgingInfo);
        
        // 检查锻造大师插件
        AD_Logger.log('2. 检查锻造大师插件...');
        if (typeof isForgingMaster === 'function') {
            AD_Logger.log('✅ 锻造大师插件已加载');
        } else {
            AD_Logger.log('❌ 锻造大师插件未加载');
        }
        
        // 创建测试物品
        AD_Logger.log('3. 创建测试锻造物品...');
        var testItem = {
            name: "测试锻造武器",
            description: "这是一个测试锻造的武器",
            _forgingHistory: [{
                masterName: "精工大师",
                targetAttribute: "攻击",
                randomSum: 750,
                boostedAttributes: ["攻击", "防御"]
            }]
        };
        
        // 测试锻造描述功能
        AD_Logger.log('4. 测试锻造描述生成...');
        if (typeof Window_Help.prototype.setForgingDescription === 'function') {
            var helpWindow = new Window_Help();
            helpWindow._item = testItem;
            helpWindow.setForgingDescription();
            AD_Logger.log('生成的锻造描述:', helpWindow._anotherText);
        } else {
            AD_Logger.log('❌ setForgingDescription方法不存在');
        }
        AD_Logger.log('✅ 锻造信息显示功能测试完成！');
        AD_Logger.log('💡 在物品菜单中按Shift键查看锻造信息');
    };

    // 快速测试函数
    window.quickTestForging = function() {
        if (!DEBUG_LOGS) return; // 仅测试模式可用
        AD_Logger.log('=== ⚡ 快速锻造信息测试 ===');
        
        // 检查当前场景的帮助窗口
        if (SceneManager._scene && SceneManager._scene._helpWindow) {
            var helpWindow = SceneManager._scene._helpWindow;
            AD_Logger.log('当前帮助窗口存在:', !!helpWindow);
            AD_Logger.log('当前物品名称:', helpWindow._item && helpWindow._item.name);
            
            if (helpWindow._item && helpWindow._item._forgingHistory) {
                AD_Logger.log('锻造历史条数:', helpWindow._item._forgingHistory.length);
                helpWindow.debugForgingInfo();
            } else {
                AD_Logger.log('当前物品没有锻造历史');
            }
        } else {
            AD_Logger.log('当前场景没有帮助窗口');
        }
    };

    // 输出测试信息
    if (DEBUG_LOGS) {
        AD_Logger.log('🔨 锻造信息显示测试函数已加载：');
        AD_Logger.log('  testForgingDescription() - 完整锻造信息测试');
        AD_Logger.log('  quickTestForging()      - 快速锻造信息测试');
        AD_Logger.log('  debugForgingDescription() - 调试锻造信息');
    }

})();

