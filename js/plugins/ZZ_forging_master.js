//=============================================================================
// ZZ_ForgingMaster.js
//=============================================================================

/*:
 * @target MV
 * @plugindesc [v4.1.0] 锻造大师系统 - 合成场景内嵌选择
 * @author ZZ
 * @url
 * @help ZZ_ForgingMaster.js
 *
 * @param forgingSkillVar
 * @text 锻造技艺变量ID
 * @desc 存储锻造技艺等级的变量ID
 * @type variable
 * @default 93
 *
 * @param masterLevel
 * @text 锻造大师等级
 * @desc 达到此等级即可成为锻造大师
 * @type number
 * @min 1
 * @default 100
 *
 * @param useActorName
 * @text 使用主角名称
 * @desc 是否使用主角名称作为锻造大师前缀
 * @type boolean
 * @default true
 *
 * @param masterPrefix
 * @text 锻造大师前缀
 * @desc 当不使用主角名称时的固定前缀
 * @type string
 * @default 精工
 *
 * @param showMessage
 * @text 显示完成消息
 * @desc 是否显示锻造完成的消息
 * @type boolean
 * @default true
 *
 * @param choiceTimeout
 * @text 选择超时时间
 * @desc 选择框的超时时间（秒），0为不超时
 * @type number
 * @min 0
 * @default 15
 *
 * @help ZZ_ForgingMaster.js
 *
 * ============================================================================
 * 锻造大师系统 v4.1.0
 * ============================================================================
 *
 * 这个插件为游戏添加了锻造大师系统，当玩家的锻造技艺达到指定等级时，
 * 在合成武器/防具时会触发锻造大师技艺，允许玩家选择要强化的属性。
 *
 * 特点：
 * - 在合成场景内直接显示选择框，无需场景切换
 * - 美观的模态对话框界面
 * - 支持键盘快捷键操作（1-6数字键）
 * - 完善的错误处理和超时机制
 * - 流畅的动画效果
 * - 通过AdditionalDescription插件显示锻造信息
 *
 * 使用方法：
 * 1. 设置锻造技艺变量ID和所需等级
 * 2. 合成具有randomVariance属性的武器/防具
 * 3. 达到锻造大师等级后会自动触发选择界面
 * 4. 锻造后的物品可通过AdditionalDescription插件查看详细信息
 *
 * 依赖插件：
 * - YEP_ItemCore.js
 * - YEP_ItemSynthesis.js
 * - AdditionalDescription.js
 *
 * ============================================================================
 * 更新日志
 * ============================================================================
 *
 * v4.1.0 - 锻造信息显示优化
 * - 移除物品列表中的锻造信息显示
 * - 集成AdditionalDescription插件显示锻造信息
 * - 优化锻造信息的显示格式和内容
 * - 提升用户体验，避免界面混乱
 *
 * v4.0.0 - 完全重构
 * - 重新设计为合成场景内嵌选择系统
 * - 添加模态对话框界面
 * - 优化用户体验和错误处理
 * - 添加动画效果和音效
 *
 * ============================================================================
 */

(() => {
    'use strict';

    // 插件参数
    const parameters = PluginManager.parameters('ZZ_ForgingMaster');
    const forgingSkillVar = Number(parameters['forgingSkillVar'] || 93);
    const masterLevel = Number(parameters['masterLevel'] || 100);
    const useActorName = String(parameters['useActorName'] || 'true').toLowerCase() === 'true';
    const masterPrefix = String(parameters['masterPrefix'] || '精工');
    const showMessage = String(parameters['showMessage'] || 'true').toLowerCase() === 'true';
    const choiceTimeout = Number(parameters['choiceTimeout'] || 15);

    // 调试降噪：仅测试模式输出，并对重复/高频日志限流
    const FM_DEBUG_LOGS = (typeof Utils !== 'undefined' && Utils.isOptionValid) ? Utils.isOptionValid('test') : false;
    const FM_Logger = (() => {
        let lastKey = '';
        let lastTs = 0;
        let count = 0;
        const cooldownMs = 2000; // 同类2秒内只打一条
        const maxPerSession = 10; // 单会话最多输出10条
        function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
        function key(args) {
            try {
                return Array.prototype.slice.call(args)
                    .map(a => (a && a.message) ? a.message : String(a))
                    .join('|')
                    .slice(0, 200);
            } catch (_) { return 'FM_logger_key'; }
        }
        function ok(args) {
            if (!FM_DEBUG_LOGS) return false; // 生产环境静默
            const k = key(args), t = now();
            if (k === lastKey && (t - lastTs) < cooldownMs) return false;
            if (count >= maxPerSession) return false;
            lastKey = k; lastTs = t; count++;
            return true;
        }
        return {
            error: function() { if (ok(arguments)) console.error.apply(console, arguments); },
            warn:  function() { if (ok(arguments)) console.warn.apply(console, arguments); },
            log:   function() { if (ok(arguments)) console.log.apply(console, arguments); }
        };
    })();

    // 检查是否为锻造大师
    function isForgingMaster() {
        return $gameVariables.value(forgingSkillVar) >= masterLevel;
    }

    // 获取锻造大师前缀
    function getMasterPrefix() {
        if (useActorName && $gameParty.leader()) {
            return $gameParty.leader().name() + '·';
        }
        return masterPrefix + '·';
    }

    //=============================================================================
    // Sprite_ForgingModalBackground
    // 锻造大师模态背景精灵
    //=============================================================================

    function Sprite_ForgingModalBackground() {
        this.initialize.apply(this, arguments);
    }

    Sprite_ForgingModalBackground.prototype = Object.create(Sprite.prototype);
    Sprite_ForgingModalBackground.prototype.constructor = Sprite_ForgingModalBackground;

    Sprite_ForgingModalBackground.prototype.initialize = function() {
        Sprite.prototype.initialize.call(this);
        this.createBitmap();
        this.opacity = 0;
        this.visible = false;
    };

    Sprite_ForgingModalBackground.prototype.createBitmap = function() {
        this.bitmap = new Bitmap(Graphics.width, Graphics.height);
        const context = this.bitmap._context;

        // 左右布局的暗淡效果设计
        const windowWidth = 380;
        const windowHeight = 300;

        // 左侧信息窗口区域
        const infoWindowX = 50;
        const infoWindowY = (Graphics.height - windowHeight) / 2;

        // 右侧选择窗口区域
        const choiceWindowX = Graphics.width - windowWidth - 50;
        const choiceWindowY = (Graphics.height - windowHeight) / 2;

        // 设置暗淡颜色
        context.fillStyle = 'rgba(0, 0, 0, 0.5)';

        // 上方区域暗淡
        context.fillRect(0, 0, Graphics.width, infoWindowY);

        // 左侧信息窗口左边区域暗淡
        context.fillRect(0, infoWindowY, infoWindowX, windowHeight);

        // 中间区域暗淡（两个窗口之间）
        const middleX = infoWindowX + windowWidth;
        const middleWidth = choiceWindowX - middleX;
        context.fillRect(middleX, infoWindowY, middleWidth, windowHeight);

        // 右侧选择窗口右边区域暗淡
        context.fillRect(choiceWindowX + windowWidth, infoWindowY, Graphics.width - choiceWindowX - windowWidth, windowHeight);

        // 下方区域暗淡
        const bottomY = infoWindowY + windowHeight;
        context.fillRect(0, bottomY, Graphics.width, Graphics.height - bottomY);
    };

    Sprite_ForgingModalBackground.prototype.show = function() {
        this.visible = true;
        this.fadeIn(300);
    };

    Sprite_ForgingModalBackground.prototype.hide = function() {
        this.fadeOut(200);
    };

    Sprite_ForgingModalBackground.prototype.fadeIn = function(duration) {
        this.opacity = 0;
        const frames = duration / 16.67;
        const deltaOpacity = 255 / frames;

        const animate = () => {
            this.opacity += deltaOpacity;
            if (this.opacity >= 255) {
                this.opacity = 255;
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    };

    Sprite_ForgingModalBackground.prototype.fadeOut = function(duration) {
        const frames = duration / 16.67;
        const deltaOpacity = -255 / frames;

        const animate = () => {
            this.opacity += deltaOpacity;
            if (this.opacity <= 0) {
                this.opacity = 0;
                this.visible = false;
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    };

    //=============================================================================
    // Window_ForgingInfo
    // 锻造大师信息窗口
    //=============================================================================

    function Window_ForgingInfo() {
        this.initialize.apply(this, arguments);
    }

    Window_ForgingInfo.prototype = Object.create(Window_Selectable.prototype);
    Window_ForgingInfo.prototype.constructor = Window_ForgingInfo;

    Window_ForgingInfo.prototype.initialize = function() {
        const width = 380;  // 减小宽度以适应左右布局
        const height = 300; // 增加高度以容纳更多信息
        const x = 50;       // 左侧位置
        const y = (Graphics.boxHeight - height) / 2; // 垂直居中
        Window_Selectable.prototype.initialize.call(this, x, y, width, height);
        this._forgingData = null;
        this._scrollY = 0;
        this._maxScrollY = 0;
        this.setupWindowAppearance();
        this.hide();
    };

    Window_ForgingInfo.prototype.setupWindowAppearance = function() {
        this.opacity = 255;
        this.backOpacity = 240; // 增加背景不透明度，突出显示
        this.contentsOpacity = 255;
        this.activate(); // 激活以支持滚轮操作
    };

    // 重写maxItems方法以支持滚动
    Window_ForgingInfo.prototype.maxItems = function() {
        return 1; // 只有一个虚拟项目，用于支持滚动
    };

    // 重写itemHeight方法
    Window_ForgingInfo.prototype.itemHeight = function() {
        return this.lineHeight();
    };

    // 重写isCurrentItemEnabled方法
    Window_ForgingInfo.prototype.isCurrentItemEnabled = function() {
        return false; // 不允许选择，只用于滚动
    };

    // 重写processWheel方法以支持滚轮
    Window_ForgingInfo.prototype.processWheel = function() {
        if (this.isOpenAndActive()) {
            const threshold = 20;
            if (TouchInput.wheelY >= threshold) {
                this.scrollDown();
            }
            if (TouchInput.wheelY <= -threshold) {
                this.scrollUp();
            }
        }
    };

    // 向上滚动
    Window_ForgingInfo.prototype.scrollUp = function() {
        if (this._scrollY > 0) {
            this._scrollY = Math.max(0, this._scrollY - this.lineHeight());
            this.refresh();
        }
    };

    // 向下滚动
    Window_ForgingInfo.prototype.scrollDown = function() {
        if (this._scrollY < this._maxScrollY) {
            this._scrollY = Math.min(this._maxScrollY, this._scrollY + this.lineHeight());
            this.refresh();
        }
    };

    Window_ForgingInfo.prototype.setForgingData = function(data) {
        this._forgingData = data;
        this.refresh();
    };

    Window_ForgingInfo.prototype.refresh = function() {
        this.contents.clear();
        if (!this._forgingData) return;

        // 计算总内容高度
        const totalContentHeight = this.calculateTotalContentHeight();
        const visibleHeight = this.contents.height;
        this._maxScrollY = Math.max(0, totalContentHeight - visibleHeight);

        // 应用滚动偏移
        let y = -this._scrollY;
        const lineHeight = this.lineHeight();

        // 显示标题
        this.drawText('\\c[6]锻造大师技艺发挥！\\c[0]', 0, y, this.contents.width, 'center');
        y += lineHeight * 1.5;

        // 显示物品信息
        const item = this._forgingData.item;
        this.drawText('\\c[4]锻造物品：\\c[0]', 0, y, this.contents.width);
        y += lineHeight;
        this.drawItemName(item, 20, y);
        y += lineHeight * 1.5;

        // 显示当前属性
        this.drawText('\\c[3]当前属性：\\c[0]', 0, y, this.contents.width);
        y += lineHeight;

        const attributes = ['攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
        for (let i = 0; i < attributes.length; i++) {
            const value = item.params[i + 2] || 0;
            this.drawText(attributes[i] + ': ' + value, 20, y, this.contents.width - 20);
            y += lineHeight;
        }

        y += lineHeight * 0.5;

        // 显示强化预览
        this.drawText('\\c[2]强化效果预览：\\c[0]', 0, y, this.contents.width);
        y += lineHeight;

        const bonus = this.calculateBonus(item);
        this.drawText('• 所有属性最低提升至 300', 10, y, this.contents.width - 10);
        y += lineHeight;
        this.drawText('• 选择属性额外获得 ' + bonus + ' 点强化', 10, y, this.contents.width - 10);
        y += lineHeight;
        this.drawText('• 物品名称将获得锻造大师前缀', 10, y, this.contents.width - 10);
        y += lineHeight;

        // 显示锻造历史（如果存在）
        if (item._forgingHistory && item._forgingHistory.length > 0) {
            y += lineHeight * 0.5;
            this.drawText('\\c[5]锻造历史：\\c[0]', 0, y, this.contents.width);
            y += lineHeight;

            for (let i = 0; i < item._forgingHistory.length; i++) {
                const history = item._forgingHistory[i];
                const date = new Date(history.timestamp).toLocaleString();

                // 显示锻造大师信息
                this.drawText('\\c[6]【' + history.masterName + '】\\c[0]', 10, y, this.contents.width - 10);
                y += lineHeight;

                // 显示强化详情
                const randomSum = history.randomSum || 0;
                const bonusText = randomSum < 600 ? '600（随机数和小于600时）' : randomSum + '（随机数和）';
                this.drawText('\\c[2]' + history.targetAttribute + '\\c[0]侧重增加\\c[3]' + bonusText + '\\c[0]', 20, y, this.contents.width - 20);
                y += lineHeight;

                this.drawText('时间: ' + date, 20, y, this.contents.width - 20);
                y += lineHeight;
                y += lineHeight * 0.3; // 间距
            }
        }

        // 显示滚动提示
        if (this._maxScrollY > 0) {
            const scrollText = '滚轮滚动查看更多信息 (' + Math.round((this._scrollY / this._maxScrollY) * 100) + '%)';
            this.drawText('\\c[8]' + scrollText + '\\c[0]', 0, this.contents.height - lineHeight, this.contents.width, 'center');
        }
    };

    // 计算总内容高度
    Window_ForgingInfo.prototype.calculateTotalContentHeight = function() {
        if (!this._forgingData) return 0;

        const lineHeight = this.lineHeight();
        let totalHeight = 0;

        // 标题
        totalHeight += lineHeight * 1.5;
        // 物品信息
        totalHeight += lineHeight * 2.5;
        // 当前属性标题
        totalHeight += lineHeight;
        // 6个属性
        totalHeight += lineHeight * 6;
        // 间距
        totalHeight += lineHeight * 0.5;
        // 强化预览标题
        totalHeight += lineHeight;
        // 3行预览信息
        totalHeight += lineHeight * 3;

        // 锻造历史
        const item = this._forgingData.item;
        if (item._forgingHistory && item._forgingHistory.length > 0) {
            totalHeight += lineHeight * 1.5; // 标题和间距
            totalHeight += lineHeight * item._forgingHistory.length * 2; // 每个历史记录2行
        }

        // 滚动提示
        totalHeight += lineHeight;

        return totalHeight;
    };

    Window_ForgingInfo.prototype.calculateBonus = function(item) {
        if (!item || !item.randomVariance) return 600;

        const randomValue = item.randomVariance * 2 + 1;
        let totalBonus = 0;

        // 模拟原始的随机数生成
        for (let i = 2; i < 8; ++i) {
            const randomBonus = Math.floor(Math.random() * randomValue - item.randomVariance);
            totalBonus += randomBonus;
        }

        return Math.max(600, totalBonus);
    };

    Window_ForgingInfo.prototype.slideInFromLeft = function(duration) {
        // 从左侧滑入
        this.x = -this.width; // 从屏幕左侧外开始
        this.opacity = 0;

        const targetX = 50; // 目标位置
        const frames = duration / 16.67;
        const deltaX = (targetX - (-this.width)) / frames;
        const deltaOpacity = 255 / frames;

        const animate = () => {
            this.x += deltaX;
            this.opacity += deltaOpacity;

            if (this.x >= targetX) {
                this.x = targetX;
                this.opacity = 255;
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    };

    //=============================================================================
    // Window_ForgingChoice
    // 锻造大师选择窗口
    //=============================================================================

    function Window_ForgingChoice() {
        this.initialize.apply(this, arguments);
    }

    Window_ForgingChoice.prototype = Object.create(Window_Command.prototype);
    Window_ForgingChoice.prototype.constructor = Window_ForgingChoice;

    Window_ForgingChoice.prototype.initialize = function() {
        this._forgingData = null;
        const width = this.windowWidth();
        const height = this.windowHeight();
        const x = Graphics.boxWidth - width - 50; // 右侧位置，与信息窗口左右对称
        const y = (Graphics.boxHeight - height) / 2; // 垂直居中，与信息窗口对齐
        Window_Command.prototype.initialize.call(this, x, y);
        this.setupWindowAppearance();
        this.hide();
        this.deactivate();
    };

    Window_ForgingChoice.prototype.windowWidth = function() {
        return 380; // 与信息窗口保持相同宽度
    };

    Window_ForgingChoice.prototype.windowHeight = function() {
        return this.fittingHeight(10); // 标题 + 6个选项 + 分隔线 + 取消
    };

    Window_ForgingChoice.prototype.setupWindowAppearance = function() {
        this.opacity = 255;
        this.backOpacity = 240; // 增加背景不透明度，突出显示
        this.contentsOpacity = 255;
    };

    Window_ForgingChoice.prototype.setForgingData = function(data) {
        this._forgingData = data;
        this.refresh();
    };

    Window_ForgingChoice.prototype.makeCommandList = function() {
        if (!this._forgingData) return;

        // 添加标题说明
        this.addCommand('\\c[6]锻造大师技艺发挥！\\c[0]', 'title', false);
        this.addCommand('请选择要重点强化的属性：', 'subtitle', false);
        this.addCommand('', 'separator', false); // 分隔线

        // 添加属性选择
        const attributes = ['攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
        for (let i = 0; i < attributes.length; i++) {
            const symbol = 'attr_' + (i + 2); // 对应params[2-7]
            let name = attributes[i];
            const enabled = true;

            // 显示当前属性值
            if (this._forgingData && this._forgingData.item) {
                const currentValue = this._forgingData.item.params[i + 2] || 0;
                name += ' (当前: ' + currentValue + ')';
            }

            this.addCommand(name, symbol, enabled);
        }

        // 添加取消选项
        this.addCommand('', 'separator2', false);
        this.addCommand('\\c[8]取消 (将使用默认敏捷强化)\\c[0]', 'cancel', true);
    };

    Window_ForgingChoice.prototype.processOk = function() {
        const symbol = this.currentSymbol();
        if (symbol && (symbol.startsWith('attr_') || symbol === 'cancel')) {
            Window_Command.prototype.processOk.call(this);
        }
    };

    Window_ForgingChoice.prototype.processCancel = function() {
        // ESC键直接选择默认选项
        this.callHandler('cancel');
    };

    Window_ForgingChoice.prototype.slideInFromRight = function(duration) {
        // 从右侧滑入
        this.x = Graphics.width; // 从屏幕右侧外开始
        this.opacity = 0;

        const targetX = Graphics.boxWidth - this.width - 50; // 目标位置
        const frames = duration / 16.67; // 60fps
        const deltaX = (targetX - Graphics.width) / frames;
        const deltaOpacity = 255 / frames;

        const animate = () => {
            this.x += deltaX;
            this.opacity += deltaOpacity;

            if (this.x <= targetX) {
                this.x = targetX;
                this.opacity = 255;
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    };

    Window_ForgingChoice.prototype.slideOutToRight = function(duration) {
        const targetX = Graphics.width;
        const frames = duration / 16.67;
        const deltaX = (targetX - this.x) / frames;
        const deltaOpacity = -255 / frames;

        const animate = () => {
            this.x += deltaX;
            this.opacity += deltaOpacity;

            if (this.x >= targetX) {
                this.x = targetX;
                this.opacity = 0;
                this.visible = false;
            } else {
                requestAnimationFrame(animate);
            }
        };

        animate();
    };

    //=============================================================================
    // Scene_Synthesis 扩展
    // 合成场景锻造大师功能扩展
    //=============================================================================

    // 扩展Scene_Synthesis的初始化
    const _Scene_Synthesis_initialize = Scene_Synthesis.prototype.initialize;
    Scene_Synthesis.prototype.initialize = function() {
        _Scene_Synthesis_initialize.call(this);
        this._forgingMasterData = null;
        this._forgingMasterActive = false;
        this._originalWindowStates = {};
        this._forgingTimeoutId = null;
    };

    // 扩展Scene_Synthesis的创建方法
    const _Scene_Synthesis_create = Scene_Synthesis.prototype.create;
    Scene_Synthesis.prototype.create = function() {
        _Scene_Synthesis_create.call(this);
        this.createForgingMasterWindows();
        this.preloadForgingResources();
    };

    // 创建锻造大师相关窗口
    Scene_Synthesis.prototype.createForgingMasterWindows = function() {
        this.createForgingModalBackground();
        this.createForgingInfoWindow();
        this.createForgingChoiceWindow();
    };

    // 创建模态背景
    Scene_Synthesis.prototype.createForgingModalBackground = function() {
        this._forgingModalBackground = new Sprite_ForgingModalBackground();
        // 将背景添加到较低的层级，确保不覆盖锻造窗口
        this.addChildAt(this._forgingModalBackground, 0);
    };

    // 创建信息窗口
    Scene_Synthesis.prototype.createForgingInfoWindow = function() {
        this._forgingInfoWindow = new Window_ForgingInfo();
        this.addWindow(this._forgingInfoWindow);
    };

    // 创建选择窗口
    Scene_Synthesis.prototype.createForgingChoiceWindow = function() {
        this._forgingChoiceWindow = new Window_ForgingChoice();
        this._forgingChoiceWindow.setHandler('ok', this.onForgingChoiceOk.bind(this));
        this._forgingChoiceWindow.setHandler('cancel', this.onForgingChoiceCancel.bind(this));
        this.addWindow(this._forgingChoiceWindow);
    };

    // 预加载资源
    Scene_Synthesis.prototype.preloadForgingResources = function() {
        // 预加载音效
        if (typeof AudioManager.loadStaticSe === 'function') {
            AudioManager.loadStaticSe({name: '67_Heal02'});
            AudioManager.loadStaticSe({name: '41_Skill06'});
        }

        // 预创建bitmap缓存
        this._forgingBitmapCache = new Map();
    };

    // 扩展doBuy方法以触发锻造大师
    const _Scene_Synthesis_doBuy = Scene_Synthesis.prototype.doBuy;
    Scene_Synthesis.prototype.doBuy = function(number) {
        // 执行原始合成逻辑
        _Scene_Synthesis_doBuy.call(this, number);

        // 检查锻造大师触发条件
        if (this.shouldTriggerForgingMaster(this._item, number)) {
            // 延迟少量时间确保合成动画完成
            setTimeout(() => {
                this.triggerForgingMaster(this._item, number);
            }, 300);
        }
    };

    // 检查是否应该触发锻造大师
    Scene_Synthesis.prototype.shouldTriggerForgingMaster = function(item, number) {
        // 基础条件检查
        if (!isForgingMaster()) return false;
        if (!item) return false;
        if (!DataManager.isWeapon(item) && !DataManager.isArmor(item)) return false;
        if (item.randomVariance <= 0) return false;

        return true;
    };

    // 触发锻造大师界面
    Scene_Synthesis.prototype.triggerForgingMaster = function(item, number) {
        try {
            // 保存当前窗口状态
            this.saveForgingWindowStates();

            // 准备锻造数据
            this._forgingMasterData = {
                item: item,
                number: number,
                timestamp: Date.now(),
                targetItems: this.findTargetItems(item, number)
            };

            // 显示锻造界面
            this.showForgingMasterInterface();
        } catch (error) {
            FM_Logger.error('锻造大师触发失败:', error);
            this.emergencyRestore();
        }
    };

    // 保存窗口状态
    Scene_Synthesis.prototype.saveForgingWindowStates = function() {
        this._originalWindowStates = {
            commandActive: this._commandWindow.active,
            listActive: this._listWindow.active,
            numberActive: this._numberWindow.active,
            numberVisible: this._numberWindow.visible,
            ingredientsVisible: this._ingredientsWindow.visible
        };
    };

    // 查找目标物品
    Scene_Synthesis.prototype.findTargetItems = function(item, number) {
        const targetItems = [];

        // 查找最近获得的物品
        const allItems = $gameParty.allItems();
        for (let i = allItems.length - 1; i >= 0 && targetItems.length < number; i--) {
            const currentItem = allItems[i];
            if (currentItem && currentItem.baseItemId === item.id) {
                targetItems.push(currentItem);
            }
        }

        return targetItems;
    };

    // 显示锻造大师界面
    Scene_Synthesis.prototype.showForgingMasterInterface = function() {
        try {
            // 禁用所有原始窗口
            this.deactivateAllOriginalWindows();

            // 显示模态背景
            this._forgingModalBackground.show();

            // 显示信息窗口（从左侧滑入）
            this._forgingInfoWindow.setForgingData(this._forgingMasterData);
            this._forgingInfoWindow.show();
            this._forgingInfoWindow.activate(); // 激活以支持滚轮
            this._forgingInfoWindow.slideInFromLeft(400);

            // 延迟显示选择窗口（从右侧滑入）
            setTimeout(() => {
                this._forgingChoiceWindow.setForgingData(this._forgingMasterData);
                this._forgingChoiceWindow.show();
                this._forgingChoiceWindow.activate();
                this._forgingChoiceWindow.slideInFromRight(500);
            }, 200);

            // 设置超时自动选择
            this.setForgingTimeout();

            // 标记锻造大师状态为激活
            this._forgingMasterActive = true;
        } catch (error) {
            FM_Logger.error('显示锻造大师界面失败:', error);
            this.emergencyRestore();
        }
    };

    // 禁用所有原始窗口
    Scene_Synthesis.prototype.deactivateAllOriginalWindows = function() {
        this._commandWindow.deactivate();
        this._listWindow.deactivate();
        this._numberWindow.deactivate();
        this._numberWindow.hide();
        this._ingredientsWindow.hide();
    };

    // 设置超时自动选择
    Scene_Synthesis.prototype.setForgingTimeout = function() {
        if (choiceTimeout > 0) {
            this._forgingTimeoutId = setTimeout(() => {
                // 超时自动选择敏捷
                this.executeForgingChoice(6);

                // 显示超时提示
                this.showTimeoutMessage();
            }, choiceTimeout * 1000);
        }
    };

    // 显示超时提示
    Scene_Synthesis.prototype.showTimeoutMessage = function() {
        if (this._forgingInfoWindow && this._forgingInfoWindow.visible) {
            // 在信息窗口显示超时提示
            const originalRefresh = this._forgingInfoWindow.refresh;
            this._forgingInfoWindow.refresh = function() {
                originalRefresh.call(this);
                this.drawText('\\c[8]选择超时，已自动强化敏捷属性\\c[0]', 0, this.contents.height - this.lineHeight(), this.contents.width, 'center');
            };
            this._forgingInfoWindow.refresh();
        }
    };

    // 清除超时
    Scene_Synthesis.prototype.clearForgingTimeout = function() {
        if (this._forgingTimeoutId) {
            clearTimeout(this._forgingTimeoutId);
            this._forgingTimeoutId = null;
        }
    };

    // 处理选择确认
    Scene_Synthesis.prototype.onForgingChoiceOk = function() {
        const symbol = this._forgingChoiceWindow.currentSymbol();

        if (symbol.startsWith('attr_')) {
            const attrIndex = parseInt(symbol.split('_')[1]);
            this.executeForgingChoice(attrIndex);
        } else if (symbol === 'cancel') {
            this.executeForgingChoice(6); // 默认敏捷
        }
    };

    // 处理选择取消
    Scene_Synthesis.prototype.onForgingChoiceCancel = function() {
        // 取消选择，使用默认敏捷强化
        this.executeForgingChoice(6);
    };

    // 执行锻造选择
    Scene_Synthesis.prototype.executeForgingChoice = function(attrIndex) {
        try {
            // 清除超时
            this.clearForgingTimeout();

            // 执行锻造强化
            this.applyForgingEnhancement(attrIndex);

            // 播放成功音效
            this.playForgingSuccessSound();

            // 显示结果动画
            this.showForgingResult(attrIndex);

            // 延迟关闭界面
            setTimeout(() => {
                this.closeForgingMasterInterface();
            }, 2000);
        } catch (error) {
            FM_Logger.error('执行锻造选择失败:', error);
            this.emergencyRestore();
        }
    };

    // 应用锻造强化
    Scene_Synthesis.prototype.applyForgingEnhancement = function(attrIndex) {
        if (!this._forgingMasterData || !this._forgingMasterData.targetItems) return;

        const targetItems = this._forgingMasterData.targetItems;

        for (let i = 0; i < targetItems.length; i++) {
            const item = targetItems[i];
            if (item) {
                this.enhanceItem(item, attrIndex);
            }
        }
    };

    // 强化单个物品
    Scene_Synthesis.prototype.enhanceItem = function(item, targetAttr) {
        try {
            // 检查是否已经被锻造大师处理过
            if (item._forgingMasterProcessed) {
                return;
            }

            // 确保物品有完整的8个属性参数
            if (!item.params || item.params.length < 8) {
                item.params = [0, 0, 0, 0, 0, 0, 0, 0];
            }

            // 计算随机数总和或使用固定值600
            const totalBonus = this.calculateRandomBonus(item);
            const finalBonus = Math.max(600, totalBonus);

            // 首先确保所有6个属性都至少为300（如果为0则设为300）
            const attributeNames = ['攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
            const boostedAttrs = [];

            for (let i = 2; i < 8; i++) {
                if (item.params[i] === 0) {
                    // 如果属性为0，设置为300
                    item.params[i] = 300;
                    boostedAttrs.push(attributeNames[i - 2] + '(0→300)');
                } else if (item.params[i] < 300) {
                    // 如果属性小于300，提升到300
                    const oldValue = item.params[i];
                    item.params[i] = 300;
                    boostedAttrs.push(attributeNames[i - 2] + '(' + oldValue + '→300)');
                }
            }

            // 然后将额外加成应用到目标属性
            item.params[targetAttr] += finalBonus;

            // 添加锻造大师标记
            this.addMasterMark(item, targetAttr, finalBonus, boostedAttrs);

        } catch (error) {
            FM_Logger.error('强化物品失败:', error);
        }
    };

    // 计算随机数加成
    Scene_Synthesis.prototype.calculateRandomBonus = function(item) {
        try {
            const randomValue = item.randomVariance * 2 + 1;
            const offset = item.randomVariance;
            let totalBonus = 0;
            const individualBonuses = [];

            // 模拟原始的随机数生成，为所有6个武器属性生成随机数
            for (let i = 2; i < 8; ++i) {
                // 为每个属性生成随机数，不管当前值是否为0
                const randomBonus = Math.floor(Math.random() * randomValue - offset);
                totalBonus += randomBonus;
                individualBonuses.push(randomBonus);
            }

            // 保存详细信息以供后续使用
            this._lastRandomCalculation = {
                totalBonus: totalBonus,
                individualBonuses: individualBonuses,
                randomValue: randomValue,
                offset: offset
            };

            return totalBonus;
        } catch (error) {
            return 600; // 默认值
        }
    };

    // 添加锻造大师标记
    Scene_Synthesis.prototype.addMasterMark = function(item, targetAttr, bonus, boostedAttrs) {
        try {
            // 标记为已处理
            item._forgingMasterProcessed = true;

            // 添加锻造大师前缀
            const prefix = getMasterPrefix();
            if (item.namePrefix) {
                item.namePrefix = prefix + item.namePrefix;
            } else {
                item.namePrefix = prefix;
            }

            // 更新物品名称
            if (typeof ItemManager !== 'undefined' && ItemManager.updateItemName) {
                ItemManager.updateItemName(item);
            }

            // 记录强化信息
            if (!item._forgingHistory) {
                item._forgingHistory = [];
            }

            const attributeNames = ['攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
            const targetAttrName = attributeNames[targetAttr - 2];

            // 获取随机数计算结果
            const randomCalc = this._lastRandomCalculation || {};
            const actualRandomSum = randomCalc.totalBonus || 0;
            const finalBonus = Math.max(600, actualRandomSum);

            item._forgingHistory.push({
                timestamp: Date.now(),
                masterName: getMasterPrefix().slice(0, -1), // 去掉最后的·
                targetAttribute: targetAttrName,
                bonus: bonus,
                actualBonus: finalBonus,
                randomSum: actualRandomSum,
                boostedAttributes: boostedAttrs,
                individualBonuses: randomCalc.individualBonuses || []
            });

        } catch (error) {
            // console.error('添加锻造大师标记失败:', error);
        }
    };

    // 播放成功音效
    Scene_Synthesis.prototype.playForgingSuccessSound = function() {
        try {
            // 锻造成功音效
            AudioManager.playSe({
                name: '67_Heal02',
                volume: 90,
                pitch: 120,
                pan: 0
            });

            // 延迟播放强化音效
            setTimeout(() => {
                AudioManager.playSe({
                    name: '41_Skill06',
                    volume: 80,
                    pitch: 110,
                    pan: 0
                });
            }, 500);
        } catch (error) {
            FM_Logger.error('播放音效失败:', error);
        }
    };

    // 显示锻造结果
    Scene_Synthesis.prototype.showForgingResult = function(attrIndex) {
        try {
            const attributeNames = ['攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
            const attrName = attributeNames[attrIndex - 2];

            // 在信息窗口显示结果
            if (this._forgingInfoWindow && this._forgingInfoWindow.visible) {
                const originalRefresh = this._forgingInfoWindow.refresh;
                this._forgingInfoWindow.refresh = function() {
                    this.contents.clear();
                    let y = 0;
                    const lineHeight = this.lineHeight();

                    this.drawText('\\c[3]锻造大师技艺完成！\\c[0]', 0, y, this.contents.width, 'center');
                    y += lineHeight * 2;

                    this.drawText('\\c[6]' + attrName + '\\c[0] 属性已获得重点强化！', 0, y, this.contents.width, 'center');
                    y += lineHeight;

                    this.drawText('所有属性已提升至最低300点', 0, y, this.contents.width, 'center');
                    y += lineHeight;

                    this.drawText('物品已获得锻造大师前缀', 0, y, this.contents.width, 'center');
                };
                this._forgingInfoWindow.refresh();
            }
        } catch (error) {
            FM_Logger.error('显示锻造结果失败:', error);
        }
    };

    // 关闭锻造大师界面
    Scene_Synthesis.prototype.closeForgingMasterInterface = function() {
        try {
            // 隐藏锻造窗口
            this.hideForgingMasterInterface();

            // 恢复原始窗口状态
            this.restoreForgingWindowStates();

            // 清理数据
            this._forgingMasterData = null;
            this._forgingMasterActive = false;

            // 显示完成消息
            if (showMessage) {
                this.showCompletionMessage();
            }
        } catch (error) {
            FM_Logger.error('关闭锻造大师界面失败:', error);
            this.emergencyRestore();
        }
    };

    // 隐藏锻造大师界面
    Scene_Synthesis.prototype.hideForgingMasterInterface = function() {
        if (this._forgingChoiceWindow) {
            this._forgingChoiceWindow.slideOutToRight(300);
        }

        setTimeout(() => {
            if (this._forgingInfoWindow) {
                this._forgingInfoWindow.hide();
            }
            if (this._forgingModalBackground) {
                this._forgingModalBackground.hide();
            }
        }, 200);
    };

    // 恢复原始窗口状态
    Scene_Synthesis.prototype.restoreForgingWindowStates = function() {
        if (this._originalWindowStates) {
            if (this._originalWindowStates.numberVisible) {
                this._numberWindow.show();
            }
            if (this._originalWindowStates.ingredientsVisible) {
                this._ingredientsWindow.show();
            }
            if (this._originalWindowStates.listActive) {
                this._listWindow.activate();
            }
        }
    };

    // 显示完成消息
    Scene_Synthesis.prototype.showCompletionMessage = function() {
        // 这里可以添加完成消息的显示逻辑
        // 例如使用$gameMessage或其他消息系统
    };

    // 紧急恢复机制
    Scene_Synthesis.prototype.emergencyRestore = function() {
        try {
            // 清除所有锻造相关窗口
            this.hideForgingMasterInterface();

            // 恢复原始窗口状态
            this.restoreForgingWindowStates();

            // 清理数据
            this._forgingMasterData = null;
            this._forgingMasterActive = false;

            // 清理定时器
            this.clearForgingTimeout();

            // 重新激活合成界面
            this._listWindow.activate();

        } catch (error) {
            FM_Logger.error('锻造大师紧急恢复失败:', error);
            // 最后的保险措施：重新加载合成场景
            SceneManager.goto(Scene_Synthesis);
        }
    };

    // 扩展Scene_Synthesis的update方法以支持快捷键
    const _Scene_Synthesis_update = Scene_Synthesis.prototype.update;
    Scene_Synthesis.prototype.update = function() {
        _Scene_Synthesis_update.call(this);

        if (this._forgingMasterActive) {
            this.updateForgingInput();
        }
    };

    // 更新锻造输入
    Scene_Synthesis.prototype.updateForgingInput = function() {
        // 数字键1-6快速选择属性
        for (let i = 1; i <= 6; i++) {
            if (Input.isTriggered(i.toString())) {
                this.executeForgingChoice(i + 1);
                break;
            }
        }
    };

    // 扩展Scene_Synthesis的terminate方法以清理资源
    const _Scene_Synthesis_terminate = Scene_Synthesis.prototype.terminate;
    Scene_Synthesis.prototype.terminate = function() {
        this.cleanupForgingResources();
        _Scene_Synthesis_terminate.call(this);
    };

    // 清理锻造资源
    Scene_Synthesis.prototype.cleanupForgingResources = function() {
        // 清理bitmap缓存
        if (this._forgingBitmapCache) {
            this._forgingBitmapCache.forEach(bitmap => {
                if (bitmap && bitmap.destroy) {
                    bitmap.destroy();
                }
            });
            this._forgingBitmapCache.clear();
        }

        // 清理定时器
        this.clearForgingTimeout();

        // 清理锻造数据
        this._forgingMasterData = null;
        this._forgingMasterActive = false;
    };

    //=============================================================================
    // 物品描述扩展 - 通过AdditionalDescription插件显示锻造大师强化信息
    //=============================================================================

    // 扩展Window_Help，为锻造物品动态添加ADScript标签
    const _Window_Help_setAnotherScript = Window_Help.prototype.setAnotherScript;
    Window_Help.prototype.setAnotherScript = function() {
        // 先调用原始方法
        _Window_Help_setAnotherScript.call(this);
        
        // 如果没有找到ADScript，检查是否为锻造物品
        if (!this._anotherText && this._item) {
            this.setForgingDescription();
        }
    };

    // 设置锻造描述
    Window_Help.prototype.setForgingDescription = function() {
        const item = this._item;
        if (!item || !item._forgingHistory || item._forgingHistory.length === 0) {
            return;
        }

        try {
            const history = item._forgingHistory[item._forgingHistory.length - 1];
            const randomSum = history.randomSum || 0;
            const bonusValue = randomSum < 600 ? 600 : randomSum;
            
            let desc = "\\c[6]【锻造大师：" + history.masterName + "】\\c[0]\\n";
            desc += "\\c[3]" + history.targetAttribute + "\\c[0] +" + bonusValue;
            
            // 如果有基础提升，添加简短说明
            if (history.boostedAttributes && history.boostedAttributes.length > 0) {
                desc += " (基础300)";
            }
            
            this._anotherText = desc;
        } catch (error) {
            FM_Logger.error('设置锻造描述失败:', error);
        }
    };

})();
