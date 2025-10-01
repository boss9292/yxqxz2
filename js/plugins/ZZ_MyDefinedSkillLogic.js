//=============================================================================
// ZZ_MyDefinedSkillLogic.js
//=============================================================================

/*:
 * @target MZ MV
 * @plugindesc v3.0.0 ZZ自定义技能逻辑
 * @author ZZ
 * @url
 * @help ZZ_MyDefinedSkillLogic.js
 *
 * =============================================================================
 * ZZ自定义技能逻辑 v3.0.0
 * =============================================================================
 *
 * 这是ZZ自定义的多功能战斗机制插件，包含斩杀和状态附加系统：
 * 支持敌人对玩家角色使用，也支持玩家对敌人使用。
 *
 * ■ 通用斩杀系统
 * 在技能备注栏中添加以下标签：
 *
 * <EXECUTION>                    - 使用默认阈值斩杀
 * <EXECUTION: 25%>               - 25%血量以下斩杀
 * <EXECUTION_SOUND: filename>    - 自定义斩杀音效
 * <EXECUTION_ANIMATION: id>      - 自定义斩杀动画
 * <EXECUTION_MESSAGE: text>      - 自定义斩杀消息
 * <EXECUTION_CHANCE: 80%>        - 斩杀成功率（默认100%）
 *
 * ■ 随机状态附加系统
 * <RANDOM_STATE: stateId>         - 对随机1个敌人附加状态
 * <RANDOM_STATE: stateId, min, max> - 对随机min-max个敌人附加状态
 * <RANDOM_STATE_SOUND: filename>  - 自定义状态附加音效
 * <RANDOM_STATE_MESSAGE: text>    - 自定义状态附加消息
 *
 * ■ 自定义脚本系统（新增）
 * <Custom Effect>
 *  // 方式1：手动判断使用者类型
 *  if (user.isEnemy()) {
 *    // 敌人使用技能，对玩家队伍操作
 *    addRandomStateToActors(4, 1, 2);  // 对1-2个玩家附加状态4
 *    executeAllLowHpActors(0.2);       // 斩杀血量低于20%的玩家
 *  } else {
 *    // 玩家使用技能，对敌人队伍操作
 *    addRandomState(5, 2, 3);          // 对2-3个敌人附加状态5
 *    executeAllLowHpEnemies(0.3);      // 斩杀血量低于30%的敌人
 *  }
 *
 *  // 方式2：使用智能函数（推荐）
 *  smartAddState(user, 6, 1, 2);      // 自动选择目标附加状态6
 *  smartExecute(user, 0.25);          // 自动选择目标进行斩杀
 *
 *  // 方式3：条件判断
 *  var lowHpCount = user.isEnemy() ?
 *    $gameParty.aliveMembers().filter(m => m.hpRate() < 0.5).length :
 *    $gameTroop.aliveMembers().filter(m => m.hpRate() < 0.5).length;
 *  conditionalAddState(user, lowHpCount >= 2, 7, 1, 1);
 * </Custom Effect>
 *
 * 可用变量：user, subject, a(使用者), b(目标), item, skill, s(开关), v(变量)
 * 可用函数：smartAddState, smartExecute, conditionalAddState, conditionalExecute
 *
 * 示例：
 * <EXECUTION: 30%>
 * <EXECUTION_SOUND: ZZ_斩杀>
 * <EXECUTION_CHANCE: 85%>
 * <RANDOM_STATE: 5, 1, 3>         - 对随机1-3个目标附加状态5
 *
 * ■ 抗性设置（在角色、职业、装备备注中使用）
 * <EXECUTION_IMMUNE>             - 完全免疫斩杀
 * <EXECUTION_RESIST>             - 50%斩杀抗性
 *
 * @param defaultThreshold
 * @text 默认斩杀阈值
 * @desc 默认的血量百分比阈值（不带%号）
 * @type number
 * @min 1
 * @max 99
 * @default 30
 *
 * @param defaultSound
 * @text 默认斩杀音效
 * @desc 默认的斩杀音效文件名
 * @type string
 * @default ZZ_斩杀
 *
 * @param showMessage
 * @text 显示斩杀消息
 * @desc 是否显示斩杀消息
 * @type boolean
 * @default true
 *
 * @param enableResistance
 * @text 启用斩杀抗性
 * @desc 是否启用敌人的斩杀抗性系统
 * @type boolean
 * @default true
 *
 * @param defaultStateSound
 * @text 默认状态附加音效
 * @desc 默认的状态附加音效文件名
 * @type string
 * @default ZZ_状态附加
 *
 * @param showStateMessage
 * @text 显示状态附加消息
 * @desc 是否显示状态附加消息
 * @type boolean
 * @default true
 *
 * @param customMartialSkillIdStart
 * @text 自创武学技能ID起始
 * @desc 自创武学技能ID的起始值
 * @type number
 * @min 2000
 * @max 9999
 * @default 3000
 *
 * @param customMartialDefaultAnimation
 * @text 自创武学默认动画
 * @desc 自创武学的默认动画ID
 * @type number
 * @min 1
 * @max 999
 * @default 1
 *
 * @param customMartialDefaultMpCost
 * @text 自创武学默认MP消耗
 * @desc 自创武学的默认MP消耗
 * @type number
 * @min 0
 * @max 999
 * @default 20
 *
 * @param customMartialEnableDebug
 * @text 启用自创武学调试
 * @desc 是否启用自创武学的调试信息
 * @type boolean
 * @default false
 */

(() => {
    'use strict';

    // 立即重写核心方法，防止被其他插件覆盖
    (function() {
        // 重写 states 方法
        if (Game_BattlerBase.prototype.states) {
            var originalStates = Game_BattlerBase.prototype.states;
            Game_BattlerBase.prototype.states = function() {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalStates.call(this);
            };
        }
        
        // 重写 traitObjects 方法
        if (Game_BattlerBase.prototype.traitObjects) {
            var originalTraitObjects = Game_BattlerBase.prototype.traitObjects;
            Game_BattlerBase.prototype.traitObjects = function() {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalTraitObjects.call(this);
            };
        }
        
        // 重写 allTraits 方法
        if (Game_BattlerBase.prototype.allTraits) {
            var originalAllTraits = Game_BattlerBase.prototype.allTraits;
            Game_BattlerBase.prototype.allTraits = function() {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalAllTraits.call(this);
            };
        }
        
        // 重写 traitsWithId 方法
        if (Game_BattlerBase.prototype.traitsWithId) {
            var originalTraitsWithId = Game_BattlerBase.prototype.traitsWithId;
            Game_BattlerBase.prototype.traitsWithId = function(code, id) {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalTraitsWithId.call(this, code, id);
            };
        }
        
        // 重写 traitsSum 方法
        if (Game_BattlerBase.prototype.traitsSum) {
            var originalTraitsSum = Game_BattlerBase.prototype.traitsSum;
            Game_BattlerBase.prototype.traitsSum = function(code, id) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 0;
                }
                return originalTraitsSum.call(this, code, id);
            };
        }
        
        // 重写 xparam 方法
        if (Game_BattlerBase.prototype.xparam) {
            var originalXparam = Game_BattlerBase.prototype.xparam;
            Game_BattlerBase.prototype.xparam = function(xparamId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 0;
                }
                var baseValue = originalXparam.call(this, xparamId);
                
                // 闪避率加成（xparamId = 1 对应 eva）
                if (xparamId === 1) {
                    if (this.isStateAffected && this._states && this.isStateAffected(425)) {
                        baseValue += 0.7; // +70% 闪避率（幻绝）
                    }
                    if (this.isStateAffected && this._states && this.isStateAffected(426)) {
                        baseValue += 0.4; // +40% 闪避率（五绝归一-幻绝部分）
                    }
                }
                
                return baseValue;
            };
        }
        
        // 重写 sparam 方法
        if (Game_BattlerBase.prototype.sparam) {
            var originalSparam = Game_BattlerBase.prototype.sparam;
            Game_BattlerBase.prototype.sparam = function(sparamId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 1;
                }
                return originalSparam.call(this, sparamId);
            };
        }
        
        // 重写 traitsPi 方法
        if (Game_BattlerBase.prototype.traitsPi) {
            var originalTraitsPi = Game_BattlerBase.prototype.traitsPi;
            Game_BattlerBase.prototype.traitsPi = function(code, id) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 1;
                }
                return originalTraitsPi.call(this, code, id);
            };
        }
        
        // 重写 elementRate 方法
        if (Game_BattlerBase.prototype.elementRate) {
            var originalElementRate = Game_BattlerBase.prototype.elementRate;
            Game_BattlerBase.prototype.elementRate = function(elementId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 1;
                }
                return originalElementRate.call(this, elementId);
            };
        }
        
        // 重写 debuffRate 方法
        if (Game_BattlerBase.prototype.debuffRate) {
            var originalDebuffRate = Game_BattlerBase.prototype.debuffRate;
            Game_BattlerBase.prototype.debuffRate = function(paramId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 1;
                }
                return originalDebuffRate.call(this, paramId);
            };
        }
        
        // 重写 stateRate 方法 - 简化实现避免递归
        if (Game_BattlerBase.prototype.stateRate) {
            var originalStateRate = Game_BattlerBase.prototype.stateRate;
            Game_BattlerBase.prototype.stateRate = function(stateId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 1;
                }
                
                // 获取基础抗性率（使用简化计算避免递归）
                var rate = 1;
                if (this.traitsPi && typeof this.traitsPi === 'function') {
                    try {
                        rate = this.traitsPi(12, stateId);
                    } catch (e) {
                        rate = 1;
                    }
                }
                
                // 检查状态时使用直接数组检查，避免调用可能引起递归的方法
                var has426 = this._states && this._states.indexOf(426) >= 0;
                var has427 = this._states && this._states.indexOf(427) >= 0;
                
                // 五绝归一与武道禅宗的异常抗性适用范围
                var isBasicNegState = (stateId >= 4 && stateId <= 15);
                var isChanZongExtra = (stateId === 197 || stateId === 204 || stateId === 219 || stateId === 402);
                var isState233 = (stateId === 233);

                // 五绝归一（426）：仅对基础负面状态 4~15 生效
                if (isBasicNegState && has426) {
                    rate *= 0.5; // 五绝归一：异常抗性+50%
                }

                // 武道禅宗（427）：对基础负面状态 4~15、197/204/219/402 以及 233号状态生效
                if ((isBasicNegState || isChanZongExtra || isState233) && has427) {
                    rate *= 0.6; // 武道禅宗·禅心：异常抗性+40%
                }

                return rate;
            };
        }
        
        // 重写 stateResistSet 方法
        if (Game_BattlerBase.prototype.stateResistSet) {
            var originalStateResistSet = Game_BattlerBase.prototype.stateResistSet;
            Game_BattlerBase.prototype.stateResistSet = function() {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalStateResistSet.call(this);
            };
        }
        
        // 重写 traitsSet 方法
        if (Game_BattlerBase.prototype.traitsSet) {
            var originalTraitsSet = Game_BattlerBase.prototype.traitsSet;
            Game_BattlerBase.prototype.traitsSet = function(code) {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalTraitsSet.call(this, code);
            };
        }
        
        // 重写 traits 方法
        if (Game_BattlerBase.prototype.traits) {
            var originalTraits = Game_BattlerBase.prototype.traits;
            Game_BattlerBase.prototype.traits = function(code) {
                if (!this._states || !Array.isArray(this._states)) {
                    return [];
                }
                return originalTraits.call(this, code);
            };
        }
        
        // 重写 traitsSumAll 方法
        if (Game_BattlerBase.prototype.traitsSumAll) {
            var originalTraitsSumAll = Game_BattlerBase.prototype.traitsSumAll;
            Game_BattlerBase.prototype.traitsSumAll = function(code) {
                if (!this._states || !Array.isArray(this._states)) {
                    return 0;
                }
                return originalTraitsSumAll.call(this, code);
            };
        }
    })();

    const pluginName = 'ZZ_MyDefinedSkillLogic';
    const parameters = PluginManager.parameters(pluginName);
    const defaultThreshold = Number(parameters['defaultThreshold']) || 30;
    const defaultSound = String(parameters['defaultSound']) || 'ZZ_斩杀';
    const showMessage = String(parameters['showMessage']) === 'true';
    const enableResistance = String(parameters['enableResistance']) === 'true';
    const defaultStateSound = String(parameters['defaultStateSound']) || 'ZZ_状态附加';
    const showStateMessage = String(parameters['showStateMessage']) === 'true';
    
    // 自创武学相关参数
    const customMartialSkillIdStart = Number(parameters['customMartialSkillIdStart']) || 3000;
    const customMartialDefaultAnimation = Number(parameters['customMartialDefaultAnimation']) || 1;
    const customMartialDefaultMpCost = Number(parameters['customMartialDefaultMpCost']) || 20;
    const customMartialEnableDebug = String(parameters['customMartialEnableDebug']) === 'true';

    // 降噪/限流：仅在测试模式输出日志，并对重复错误与高频错误限流
    const DEBUG_LOGS = (typeof Utils !== 'undefined' && Utils.isOptionValid) ? Utils.isOptionValid('test') : false;
    const ZZ_MDSL_Logger = (() => {
        let lastMsgKey = '';
        let lastTs = 0;
        let countInSession = 0;
        const cooldownMs = 2000;      // 相同错误2秒内只打一次
        const maxPerSession = 5;      // 单场景/单战斗最多输出5次
        function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
        function keyFromArgs(args) {
            try {
                return args.map(a => {
                    if (a == null) return String(a);
                    if (a instanceof Error && a.message) return a.message;
                    const s = (typeof a === 'string') ? a : (a.message || a.toString());
                    return String(s).slice(0, 120);
                }).join(' | ');
            } catch (_) { return 'ZZ_MDSL_Unknown'; }
        }
        function shouldSkip(args) {
            if (!DEBUG_LOGS) return true; // 生产环境静默
            const k = keyFromArgs(args);
            const t = now();
            if (k === lastMsgKey && (t - lastTs) < cooldownMs) return true;
            if (countInSession >= maxPerSession) return true;
            lastMsgKey = k; lastTs = t; countInSession++;
            return false;
        }
        return {
            error: function() { if (!shouldSkip(Array.from(arguments))) console.error.apply(console, arguments); },
            warn:  function() { if (!shouldSkip(Array.from(arguments))) console.warn.apply(console, arguments); },
            log:   function() { if (!shouldSkip(Array.from(arguments))) console.log.apply(console, arguments); }
        };
    })();

    // 扩展Game_Action的apply方法
    const _Game_Action_apply = Game_Action.prototype.apply;
    Game_Action.prototype.apply = function(target) {
        _Game_Action_apply.call(this, target);
        this.checkExecutionEffect(target);
        this.checkRandomStateEffect();
        this.checkCustomEffect(target);
    };

    // 存档加载时重新注入自创武学技能并清理试炼状态
    const _DataManager_extractSaveContents = DataManager.extractSaveContents;
    DataManager.extractSaveContents = function(contents) {
        _DataManager_extractSaveContents.call(this, contents);
        
        // 延迟执行，确保所有数据加载完成
        setTimeout(() => {
            if (window.ZZ_CustomMartial && window.ZZ_CustomMartial.injectAllSkills) {
                window.ZZ_CustomMartial.injectAllSkills();
            }
            
            // 关键修复：存档加载时清理可能残留的试炼状态
            if (window.ZZ_CustomMartialTrial) {
                console.log('存档加载：清理可能残留的试炼状态');
                window.ZZ_CustomMartialTrial.emergencyRestore();
            }
        }, 100);
    };

    // 斩杀效果检测
    Game_Action.prototype.checkExecutionEffect = function(target) {
        if (!this.item()) return;
        if (!target.isAlive()) return;

        const skill = this.item();
        const note = skill.note;

        // 检查斩杀标记
        if (note.match(/<EXECUTION(?:\s*:\s*(\d+)%)?>/i)) {
            this.checkExecution(target, note);
        }
    };

    // 斩杀检测
    Game_Action.prototype.checkExecution = function(target, note) {
        const match = note.match(/<EXECUTION(?:\s*:\s*(\d+)%)?>/i);
        const threshold = match[1] ? parseInt(match[1]) / 100 : defaultThreshold / 100;

        if (target.hpRate() <= threshold) {
            // 检查斩杀成功率
            const chanceMatch = note.match(/<EXECUTION_CHANCE:\s*(\d+)%>/i);
            const chance = chanceMatch ? parseInt(chanceMatch[1]) / 100 : 1.0;

            if (Math.random() < chance && !this.isExecutionResisted(target)) {
                this.executeTarget(target, note);
            }
        }
    };

    // 斩杀抗性检测
    Game_Action.prototype.isExecutionResisted = function(target) {
        if (!enableResistance) return false;

        let noteToCheck = null;

        // 凤凰涅槃（429）：免疫斩杀
        try {
            if (target && target.isStateAffected && target._states && target.isStateAffected(429)) {
                return true;
            }
        } catch(_) {}

        // 检查目标的斩杀抗性
        if (target.isEnemy()) {
            // 敌人的抗性
            const enemy = target.enemy();
            if (enemy && enemy.note) {
                noteToCheck = enemy.note;
            }
        } else if (target.isActor()) {
            // 玩家角色的抗性（检查职业、武器、护甲等）
            const actor = target.actor();
            if (actor && actor.note) {
                noteToCheck = actor.note;
            }

            // 检查当前职业的抗性
            const currentClass = target.currentClass();
            if (currentClass && currentClass.note && currentClass.note.match(/<EXECUTION_IMMUNE|EXECUTION_RESIST>/i)) {
                noteToCheck = currentClass.note;
            }

            // 检查装备的抗性
            const weapons = target.weapons();
            const armors = target.armors();
            const allEquips = weapons.concat(armors);

            for (let equip of allEquips) {
                if (equip && equip.note) {
                    if (equip.note.match(/<EXECUTION_IMMUNE>/i)) return true;
                    if (equip.note.match(/<EXECUTION_RESIST>/i)) {
                        noteToCheck = equip.note;
                        break;
                    }
                }
            }
        }

        if (noteToCheck) {
            // 完全免疫斩杀
            if (noteToCheck.match(/<EXECUTION_IMMUNE>/i)) return true;

            // 斩杀抗性
            if (noteToCheck.match(/<EXECUTION_RESIST>/i)) {
                return Math.random() < 0.5; // 50%抗性
            }
        }

        return false;
    };

    // 执行斩杀
    Game_Action.prototype.executeTarget = function(target, note) {
        // 获取自定义音效
        const soundMatch = note.match(/<EXECUTION_SOUND:\s*(.+)>/i);
        let soundName = soundMatch ? soundMatch[1].trim() : defaultSound;

        // 获取自定义动画
        const animMatch = note.match(/<EXECUTION_ANIMATION:\s*(\d+)>/i);
        let animationId = animMatch ? parseInt(animMatch[1]) : 0;

        // 获取自定义消息
        const msgMatch = note.match(/<EXECUTION_MESSAGE:\s*(.+)>/i);
        let message = msgMatch ? msgMatch[1].trim() : ('\\C[2]' + target.name() + '被斩杀！\\C[0]');

        // 播放斩杀音效
        if (soundName) {
            AudioManager.playSe({
                name: soundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });
        }

        // 播放斩杀动画
        if (animationId > 0) {
            target.startAnimation(animationId, false, 0);
        }

        // 显示斩杀消息
        if (showMessage && message) {
            $gameMessage.add(message);
        }

        // 执行死亡
        target.die();
        target.performCollapse();

        // 立即刷新状态
        target.refresh();

        // 触发死亡动画效果
        if (target.collapseType() === 0) {
            target.requestEffect('collapse');
        } else if (target.collapseType() === 1) {
            target.requestEffect('bossCollapse');
        }

        // 记录斩杀统计
        this.recordExecutionStats();
    };

    // 斩杀统计记录
    Game_Action.prototype.recordExecutionStats = function() {
        if (!$gameSystem._zzExecutionStats) {
            $gameSystem._zzExecutionStats = {
                total: 0
            };
        }

        $gameSystem._zzExecutionStats.total++;
    };

    // 扩展敌人数据，添加斩杀抗性支持
    const _Game_Enemy_setup = Game_Enemy.prototype.setup;
    Game_Enemy.prototype.setup = function(enemyId, x, y) {
        _Game_Enemy_setup.call(this, enemyId, x, y);
        this.setupExecutionResistance();
    };

    Game_Enemy.prototype.setupExecutionResistance = function() {
        const enemy = this.enemy();
        if (enemy && enemy.note) {
            this._executionImmune = enemy.note.match(/<EXECUTION_IMMUNE>/i) ? true : false;
            this._executionResist = enemy.note.match(/<EXECUTION_RESIST>/i) ? true : false;
        }
    };

    // 工具函数：手动触发斩杀效果（可在事件中调用）
    window.executeEnemy = function(enemyIndex, threshold = 0.3, soundName = null, message = null) {
        const enemy = $gameTroop.members()[enemyIndex];
        if (enemy && enemy.isAlive() && enemy.hpRate() <= threshold) {
            // 使用传入的音效或默认音效
            const finalSoundName = soundName || defaultSound;
            const finalMessage = message || ('\\C[2]' + enemy.name() + '被斩杀！\\C[0]');

            // 播放音效
            AudioManager.playSe({
                name: finalSoundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });

            // 显示消息
            if (showMessage) {
                $gameMessage.add(finalMessage);
            }

            // 执行死亡
            enemy.die();
            enemy.performCollapse();
            enemy.refresh();

            return true;
        }
        return false;
    };

    // 工具函数：批量斩杀血量低于阈值的敌人
    window.executeAllLowHpEnemies = function(threshold = 0.3, soundName = null, message = null) {
        const enemies = $gameTroop.aliveMembers();
        let executedCount = 0;

        enemies.forEach(enemy => {
            if (enemy.hpRate() <= threshold) {
                if (window.executeEnemy($gameTroop.members().indexOf(enemy), threshold, soundName, message)) {
                    executedCount++;
                }
            }
        });

        return executedCount;
    };

    // 工具函数：获取斩杀统计
    window.getExecutionStats = function() {
        if (!$gameSystem._zzExecutionStats) {
            return { total: 0 };
        }
        return $gameSystem._zzExecutionStats;
    };

    // 工具函数：重置斩杀统计
    window.resetExecutionStats = function() {
        $gameSystem._zzExecutionStats = {
            total: 0
        };
    };

    // 自定义脚本效果检测
    Game_Action.prototype.checkCustomEffect = function(target) {
        if (!this.item()) return;

        const skill = this.item();
        const note = skill.note;

        // 检查是否有自定义脚本标记
        const customMatch = note.match(/<Custom Effect>([\s\S]*?)<\/Custom Effect>/i);
        if (customMatch) {
            this.executeCustomEffect(customMatch[1], target);
        }
    };

    // 执行自定义脚本效果
    Game_Action.prototype.executeCustomEffect = function(code, target) {
        try {
            // 设置脚本环境变量
            var user = this.subject();
            var subject = this.subject();
            var a = this.subject();
            var b = target;
            var item = this.item();
            var skill = this.item();
            var s = $gameSwitches._data;
            var v = $gameVariables._data;

            // 执行自定义代码
            eval(code);
        } catch (e) {
            ZZ_MDSL_Logger.error('ZZ_MyDefinedSkillLogic Custom Effect Error:', e);
            ZZ_MDSL_Logger.error('Code:', code);
        }
    };

    // 随机状态附加效果检测
    Game_Action.prototype.checkRandomStateEffect = function() {
        if (!this.item()) return;

        const skill = this.item();
        const note = skill.note;

        // 检查是否有随机状态标记
        const stateMatch = note.match(/<RANDOM_STATE:\s*(\d+)(?:\s*,\s*(\d+)\s*,\s*(\d+))?>/i);
        if (stateMatch) {
            const stateId = parseInt(stateMatch[1]);
            const minCount = stateMatch[2] ? parseInt(stateMatch[2]) : 1;
            const maxCount = stateMatch[3] ? parseInt(stateMatch[3]) : 1;

            this.applyRandomState(stateId, minCount, maxCount, note);
        }
    };

    // 执行随机状态附加
    Game_Action.prototype.applyRandomState = function(stateId, minCount, maxCount, note) {
        // 根据使用者确定目标群体
        let aliveTargets = [];
        let targetType = '';

        if (this.subject().isEnemy()) {
            // 敌人使用，目标是玩家队伍
            aliveTargets = $gameParty.aliveMembers();
            targetType = 'actors';
        } else {
            // 玩家使用，目标是敌人队伍
            aliveTargets = $gameTroop.aliveMembers();
            targetType = 'enemies';
        }

        if (aliveTargets.length === 0) return;

        // 计算实际附加数量
        const actualCount = Math.min(
            Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount,
            aliveTargets.length
        );

        // 随机选择目标
        const shuffledTargets = [...aliveTargets].sort(() => Math.random() - 0.5);
        const selectedTargets = shuffledTargets.slice(0, actualCount);

        // 获取自定义音效和消息
        const soundMatch = note.match(/<RANDOM_STATE_SOUND:\s*(.+)>/i);
        const soundName = soundMatch ? soundMatch[1].trim() : defaultStateSound;

        const messageMatch = note.match(/<RANDOM_STATE_MESSAGE:\s*(.+)>/i);
        const customMessage = messageMatch ? messageMatch[1].trim() : null;

        // 对选中的目标附加状态
        selectedTargets.forEach(target => {
            target.addState(stateId);
        });

        // 播放音效
        if (soundName) {
            AudioManager.playSe({
                name: soundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });
        }

        // 显示消息
        if (showStateMessage) {
            const stateName = $dataStates[stateId] ? $dataStates[stateId].name : '状态';
            const targetName = targetType === 'actors' ? '队员' : '敌人';
            const message = customMessage ||
                ('\\C[3]' + actualCount + '个' + targetName + '被附加了' + stateName + '！\\C[0]');
            $gameMessage.add(message);
        }

        // 记录状态附加统计
        this.recordStateStats(stateId, actualCount);
    };

    // 状态附加统计记录
    Game_Action.prototype.recordStateStats = function(stateId, count) {
        if (!$gameSystem._zzStateStats) {
            $gameSystem._zzStateStats = {};
        }

        if (!$gameSystem._zzStateStats[stateId]) {
            $gameSystem._zzStateStats[stateId] = 0;
        }

        $gameSystem._zzStateStats[stateId] += count;
    };

    // 工具函数：手动对随机敌人附加状态
    window.addRandomState = function(stateId, minCount = 1, maxCount = 1, soundName = null, message = null) {
        const aliveEnemies = $gameTroop.aliveMembers();
        if (aliveEnemies.length === 0) return 0;

        // 计算实际附加数量
        const actualCount = Math.min(
            Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount,
            aliveEnemies.length
        );

        // 随机选择敌人
        const shuffledEnemies = [...aliveEnemies].sort(() => Math.random() - 0.5);
        const selectedEnemies = shuffledEnemies.slice(0, actualCount);

        // 对选中的敌人附加状态
        selectedEnemies.forEach(enemy => {
            enemy.addState(stateId);
        });

        // 播放音效
        const finalSoundName = soundName || defaultStateSound;
        if (finalSoundName) {
            AudioManager.playSe({
                name: finalSoundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });
        }

        // 显示消息
        if (showStateMessage) {
            const stateName = $dataStates[stateId] ? $dataStates[stateId].name : '状态';
            const finalMessage = message ||
                ('\\C[3]' + actualCount + '个敌人被附加了' + stateName + '！\\C[0]');
            $gameMessage.add(finalMessage);
        }

        return actualCount;
    };

    // 工具函数：获取状态附加统计
    window.getStateStats = function() {
        return $gameSystem._zzStateStats || {};
    };

    // 工具函数：重置状态附加统计
    window.resetStateStats = function() {
        $gameSystem._zzStateStats = {};
    };

    // 工具函数：手动斩杀玩家角色
    window.executeActor = function(actorIndex, threshold = 0.3, soundName = null, message = null) {
        const actor = $gameParty.allMembers()[actorIndex];
        if (actor && actor.isAlive() && actor.hpRate() <= threshold) {
            // 使用传入的音效或默认音效
            const finalSoundName = soundName || defaultSound;
            const finalMessage = message || ('\\C[2]' + actor.name() + '被斩杀！\\C[0]');

            // 播放音效
            AudioManager.playSe({
                name: finalSoundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });

            // 显示消息
            if (showMessage) {
                $gameMessage.add(finalMessage);
            }

            // 执行死亡
            actor.die();
            actor.performCollapse();
            actor.refresh();

            return true;
        }
        return false;
    };

    // 工具函数：批量斩杀血量低于阈值的玩家角色
    window.executeAllLowHpActors = function(threshold = 0.3, soundName = null, message = null) {
        const actors = $gameParty.aliveMembers();
        let executedCount = 0;

        actors.forEach(actor => {
            if (actor.hpRate() <= threshold) {
                if (window.executeActor($gameParty.allMembers().indexOf(actor), threshold, soundName, message)) {
                    executedCount++;
                }
            }
        });

        return executedCount;
    };

    // 工具函数：对随机玩家角色附加状态
    window.addRandomStateToActors = function(stateId, minCount = 1, maxCount = 1, soundName = null, message = null) {
        const aliveActors = $gameParty.aliveMembers();
        if (aliveActors.length === 0) return 0;

        // 计算实际附加数量
        const actualCount = Math.min(
            Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount,
            aliveActors.length
        );

        // 随机选择角色
        const shuffledActors = [...aliveActors].sort(() => Math.random() - 0.5);
        const selectedActors = shuffledActors.slice(0, actualCount);

        // 对选中的角色附加状态
        selectedActors.forEach(actor => {
            actor.addState(stateId);
        });

        // 播放音效
        const finalSoundName = soundName || defaultStateSound;
        if (finalSoundName) {
            AudioManager.playSe({
                name: finalSoundName,
                volume: 90,
                pitch: 100,
                pan: 0
            });
        }

        // 显示消息
        if (showStateMessage) {
            const stateName = $dataStates[stateId] ? $dataStates[stateId].name : '状态';
            const finalMessage = message ||
                ('\\C[3]' + actualCount + '个队员被附加了' + stateName + '！\\C[0]');
            $gameMessage.add(finalMessage);
        }

        return actualCount;
    };

    // 工具函数：智能状态附加（根据使用者自动选择目标）
    window.smartAddState = function(user, stateId, minCount = 1, maxCount = 1, soundName = null, message = null) {
        if (user.isEnemy()) {
            // 敌人使用，对玩家队伍附加状态
            return window.addRandomStateToActors(stateId, minCount, maxCount, soundName, message);
        } else {
            // 玩家使用，对敌人队伍附加状态
            return window.addRandomState(stateId, minCount, maxCount, soundName, message);
        }
    };

    // 工具函数：智能状态附加（同阵营，根据使用者自动选择本方目标）
    window.smartAddStateSelfSide = function(user, stateId, minCount = 1, maxCount = 1, soundName = null, message = null) {
        if (user.isEnemy()) {
            // 敌人使用，对敌人队伍附加状态
            return window.addRandomState(stateId, minCount, maxCount, soundName, message);
        } else {
            // 玩家使用，对我方队伍附加状态
            return window.addRandomStateToActors(stateId, minCount, maxCount, soundName, message);
        }
    };

    // 工具函数：智能斩杀（根据使用者自动选择目标）
    window.smartExecute = function(user, threshold = 0.3, soundName = null, message = null) {
        if (user.isEnemy()) {
            // 敌人使用，斩杀玩家队伍
            return window.executeAllLowHpActors(threshold, soundName, message);
        } else {
            // 玩家使用，斩杀敌人队伍
            return window.executeAllLowHpEnemies(threshold, soundName, message);
        }
    };

    // 工具函数：条件状态附加（根据条件判断是否附加状态）
    window.conditionalAddState = function(user, condition, stateId, minCount = 1, maxCount = 1, soundName = null, message = null) {
        if (condition) {
            return window.smartAddState(user, stateId, minCount, maxCount, soundName, message);
        }
        return 0;
    };

    // 工具函数：条件斩杀（根据条件判断是否执行斩杀）
    window.conditionalExecute = function(user, condition, threshold = 0.3, soundName = null, message = null) {
        if (condition) {
            return window.smartExecute(user, threshold, soundName, message);
        }
        return 0;
    };

    //=============================================================================
    // 扩展状态附加系统
    //=============================================================================
    
    // 存储原始方法
    var _Game_Action_executeHpDamage = Game_Action.prototype.executeHpDamage;

    // 新的状态附加辅助：不改动原生 addState，默认静默
    // options: { sound?, message?, showMessage?, playSound?, playAnimation?, animationId?, color?, volume?, pitch? }
    window.addStateEx = function(battler, stateId, options) {
        if (!battler || !battler.addState) return false;
        options = options || {};
        var sound = options.sound || 'ZZ_状态附加';
        var message = options.message;
        var showMessage = options.showMessage === true;      // 默认不显示
        var playSound = options.playSound === true;          // 默认不播放
        var playAnimation = options.playAnimation === true;  // 默认不播动画
        var animationId = options.animationId;
        var color = options.color || 3;
        var volume = options.volume || 90;
        var pitch = options.pitch || 100;

        if (!$dataStates[stateId]) {
            console.warn('状态ID ' + stateId + ' 不存在');
            return false;
        }

        battler.addState(stateId);

        if (playSound && sound) {
            AudioManager.playSe({ name: sound, volume: volume, pitch: pitch });
        }

        if (showMessage) {
            var finalMessage = message || ('\\C[' + color + ']' + $dataStates[stateId].name + '！\\C[0]');
            $gameMessage.add(finalMessage);
        }

        if (playAnimation && animationId) {
            battler.startAnimation(animationId);
        }
        return true;
    };
    
    // 重写伤害计算方法，实现攻绝·破甲劲与五绝归一状态效果
    Game_Action.prototype.executeHpDamage = function(target, value) {
        var finalValue = value;

        // 426（施加者）：物理伤害+20%，若为暴击则额外+30%伤害
        if (this.subject() && this.subject().isStateAffected && this.subject()._states && this.subject().isStateAffected(426)) {
            if (this.isPhysical && this.isPhysical()) {
                finalValue = Math.floor(finalValue * 1.20);
            }
            if (target && target.result && target.result().critical) {
                finalValue = Math.floor(finalValue * 1.30);
            }
        }

        // 426（目标）：受到伤害-30%
        if (target && target.isStateAffected && target._states && target.isStateAffected(426)) {
            finalValue = Math.floor(finalValue * 0.70);
        }

        // 428（目标）：受到伤害-50%；若消耗10%最大MP，则进一步抵御90%所受伤害
        if (target && target.isStateAffected && target._states && target.isStateAffected(428)) {
            finalValue = Math.floor(finalValue * 0.50);
            var mpCost428 = Math.floor(target.mmp * 0.10);
            if (mpCost428 > 0 && target.mp >= mpCost428) {
                target.gainMp(-mpCost428);
                finalValue = Math.floor(finalValue * 0.10); // 抵御90%，仅承受10%
            }
        }

        // 424（施加者）：无视50%防御（通过增加伤害实现）
        if (this.subject() && this.subject().isStateAffected && this.subject()._states && this.subject().isStateAffected(424)) {
            // 计算无视防御的额外伤害
            var defenseReduction = Math.floor(target.def * 0.5);
            finalValue += defenseReduction;
        }
        
        // 🎯 伤害上限调整系统
        finalValue = this.applyDamageCapSystem(finalValue, target);
        
        _Game_Action_executeHpDamage.call(this, target, finalValue);

        // 426（目标）：反弹15%所受伤害
        if (target && target.isStateAffected && target._states && target.isStateAffected(426)) {
            if (finalValue > 0) {
                var attacker = this.subject();
                if (attacker && attacker.isAlive && attacker.isAlive()) {
                    var reflect = Math.max(1, Math.floor(finalValue * 0.15));
                    attacker.gainHp(-reflect);
                    attacker.startDamagePopup();
                    attacker.refresh();
                }
            }
        }

        // 428（目标）：反弹20%所受伤害
        if (target && target.isStateAffected && target._states && target.isStateAffected(428)) {
            if (finalValue > 0) {
                var attacker2 = this.subject();
                if (attacker2 && attacker2.isAlive && attacker2.isAlive()) {
                    var reflect2 = Math.max(1, Math.floor(finalValue * 0.20));
                    attacker2.gainHp(-reflect2);
                    attacker2.startDamagePopup();
                    attacker2.refresh();
                }
            }
        }

        // 凤凰涅槃（429）：一次性满态复活（每场仅一次）
        try {
            if (target && target.isStateAffected && target._states && target.isStateAffected(429)) {
                if (target.isDead && target.isDead() && !target._phoenixNirvanaUsed) {
                    target._phoenixNirvanaUsed = true;
                    // 清除所有状态（含429）
                    if (target.clearStates) target.clearStates();
                    // 满HP/MP/TP
                    if (typeof target.setHp === 'function') target.setHp(target.mhp);
                    if (typeof target.setMp === 'function') target.setMp(target.mmp);
                    if (typeof target.setTp === 'function') target.setTp(target.maxTp ? target.maxTp() : 100);
                    // 播放复活动画（1006）
                    if (target.startAnimation) target.startAnimation(1006, false, 0);
                    // 刷新，确保不处于死亡状态
                    target.refresh();
                }
            }
        } catch (e) {
            ZZ_MDSL_Logger.error('Phoenix Nirvana revive error:', e);
        }
    };
    
    // 🎯 伤害上限调整系统
    Game_Action.prototype.applyDamageCapSystem = function(damage, target) {
        if (damage <= 0) return damage; // 负数或0伤害不处理
        
        var attacker = this.subject();
        var originalDamage = damage;
        
        // NPC对任何目标造成伤害 > 60万时的处理
        if (attacker && attacker.isEnemy && attacker.isEnemy() && damage > 600000) {
            var randomValue = Math.randomInt(100001) + 500000; // 500000-600000随机值
            console.log(`[伤害上限] NPC伤害调整: ${originalDamage} → ${randomValue}`);
            // 记录到变量999供调试查看
            $gameVariables.setValue(999, `NPC伤害调整: ${originalDamage} → ${randomValue}`);
            return randomValue;
        }
        
        // 玩家对任何目标造成伤害 > 300万时的处理
        if (attacker && attacker.isActor && attacker.isActor() && damage > 3000000) {
            var randomValue = Math.randomInt(200001) + 2900000; // 2900000-3100000随机值
            console.log(`[伤害上限] 玩家伤害调整: ${originalDamage} → ${randomValue}`);
            // 记录到变量999供调试查看
            $gameVariables.setValue(999, `玩家伤害调整: ${originalDamage} → ${randomValue}`);
            return randomValue;
        }
        
        return damage; // 未超过上限则返回原始伤害
    };
    
    // 攻绝·破甲劲状态工具函数（使用新的扩展功能）
    window.applyGongJuePoJiaJin = function(user) {
        // 静默附加状态（可在调用处传入选项决定是否提示）
        addStateEx(user, 424);
        return true;
    };

    // 命中（426）：命中+20%
    var _ZZ_MDSL_Game_Action_itemHit = Game_Action.prototype.itemHit;
    Game_Action.prototype.itemHit = function(target) {
        var hit = _ZZ_MDSL_Game_Action_itemHit.call(this, target);
        if (this.subject() && this.subject().isStateAffected && this.subject()._states && this.subject().isStateAffected(426)) {
            hit *= 1.20;
        }
        return hit;
    };

    // 暴击率（426）：+30%
    var _ZZ_MDSL_Game_Action_itemCri = Game_Action.prototype.itemCri;
    Game_Action.prototype.itemCri = function(target) {
        var cri = _ZZ_MDSL_Game_Action_itemCri.call(this, target);
        if (this.subject() && this.subject().isStateAffected && this.subject()._states && this.subject().isStateAffected(426)) {
            cri += 0.30;
        }
        return cri;
    };

    // 注意：stateRate 方法已在前面重写，这里不再重复重写

    // 回合回复（426）：每回合回复5%最大MP
    var _ZZ_MDSL_Game_Battler_regenerateAll = Game_Battler.prototype.regenerateAll;
    Game_Battler.prototype.regenerateAll = function() {
        _ZZ_MDSL_Game_Battler_regenerateAll.call(this);
        
        // 如果正在进行自创武学试炼，减少状态处理频率以避免事件页触发异常
        if (window.ZZ_CustomMartialTrial && window.ZZ_CustomMartialTrial._running) {
            // 在试炼期间只处理关键状态，跳过可能引起事件页频繁触发的状态处理
            // 五绝归一：每回合回复5%MP（保留关键功能）
            if (this.isStateAffected && this._states && this.isStateAffected(426)) {
                var mpRecovery426 = Math.floor(this.mmp * 0.05);
                if (mpRecovery426 > 0) this.gainMp(mpRecovery426);
            }
            // 跳过其他状态处理以避免事件页触发频率异常
            return;
        }
        
        // 正常战斗时的完整状态处理
        // 五绝归一：每回合回复5%MP
        if (this.isStateAffected && this._states && this.isStateAffected(426)) {
            var mpRecovery426 = Math.floor(this.mmp * 0.05);
            if (mpRecovery426 > 0) this.gainMp(mpRecovery426);
        }
        // 武道禅宗：调息（5%HP/5%MP/10TP）与清净（净化1个控制类负面状态）
        if (this.isStateAffected && this._states && this.isStateAffected(427)) {
            // 调息
            var hpRecovery427 = Math.floor(this.mhp * 0.05);
            var mpRecovery427 = Math.floor(this.mmp * 0.05);
            if (hpRecovery427 !== 0) this.gainHp(hpRecovery427);
            if (mpRecovery427 !== 0) this.gainMp(mpRecovery427);
            this.gainTp(10);

            // 清净：只针对指定负面状态，优先清除197,204,219,233,402号状态
            var protectedIds = {424:true,425:true,426:true,427:true};
            var targetStates = {4:true,5:true,6:true,7:true,8:true,9:true,10:true,11:true,12:true,13:true,14:true,15:true,197:true,204:true,219:true,233:true,402:true};
            var priorityStates = {197:true,204:true,219:true,233:true,402:true};
            var toRemove = null;
            
            // 检查_states是否已初始化
            if (this._states && this._states.length > 0) {
                // 第一轮：优先清除197,204,219,233,402号状态
            for (var i = 0; i < this._states.length; i++) {
                var sid = this._states[i];
                if (protectedIds[sid]) continue;
                    if (priorityStates[sid]) { toRemove = sid; break; }
                }
                
                // 第二轮：如果没找到优先状态，清除其他目标状态
                if (!toRemove) {
                    for (var i = 0; i < this._states.length; i++) {
                        var sid = this._states[i];
                        if (protectedIds[sid]) continue;
                        if (targetStates[sid]) { toRemove = sid; break; }
                    }
                }
                
            if (toRemove) this.removeState(toRemove);
        }
        }

        // 真气护体（428）：不再提供回合回复（按新设计移除）
        
        // 凤凰涅槃（429）：每回合恢复25%最大HP和最大MP
        if (this.isStateAffected && this._states && this.isStateAffected(429)) {
            var hpRecovery429 = Math.floor(this.mhp * 0.25);
            var mpRecovery429 = Math.floor(this.mmp * 0.25);
            var hasRecovery = false;
            
            if (hpRecovery429 > 0) {
                this.gainHp(hpRecovery429);
                hasRecovery = true;
            }
            if (mpRecovery429 > 0) {
                this.gainMp(mpRecovery429);
                hasRecovery = true;
            }
            
            // 显示恢复数字弹出和刷新状态
            if (hasRecovery) {
                if (this.startDamagePopup) {
                    this.startDamagePopup();
                }
                if (this.refresh) {
                    this.refresh();
                }
            }
        }
    };

    // 每场战斗开始时重置凤凰涅槃一次性标记
    var _ZZ_MDSL_Game_Battler_onBattleStart = Game_Battler.prototype.onBattleStart;
    Game_Battler.prototype.onBattleStart = function() {
        if (_ZZ_MDSL_Game_Battler_onBattleStart) _ZZ_MDSL_Game_Battler_onBattleStart.call(this);
        this._phoenixNirvanaUsed = false;
    };

    // 五绝归一（426）便捷函数：先移除424/425，再附加426
    window.applyWuJueGuiYi = function(user) {
        if (!user || !user.addState) return false;
        addStateEx(user, 426);
        return true;
    };

    //=============================================================================
    // 幻绝·迷踪步（状态ID: 425）
    // 效果：闪避率 +70%，敏捷 +50%
    //=============================================================================

    // 注意：eva 是只读属性，不能直接重写
    // 闪避率加成通过 xparam 方法实现（eva 调用 xparam(1)）

    // 存储原始参数计算方法
    var _ZZ_MDSL_Game_BattlerBase_param = Game_BattlerBase.prototype.param;
    
    // 存储原始states方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_states = Game_BattlerBase.prototype.states;
    Game_BattlerBase.prototype.states = function() {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_states.call(this);
    };
    
    // 直接修改原始states方法，添加安全检查
    if (Game_BattlerBase.prototype.states) {
        var originalStates = Game_BattlerBase.prototype.states;
        Game_BattlerBase.prototype.states = function() {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalStates.call(this);
        };
    }
    
    // 存储原始traitObjects方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitObjects = Game_BattlerBase.prototype.traitObjects;
    Game_BattlerBase.prototype.traitObjects = function() {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_traitObjects.call(this);
    };
    
    // 直接修改原始traitObjects方法，添加安全检查
    if (Game_BattlerBase.prototype.traitObjects) {
        var originalTraitObjects = Game_BattlerBase.prototype.traitObjects;
        Game_BattlerBase.prototype.traitObjects = function() {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalTraitObjects.call(this);
        };
    }
    
    // 存储原始allTraits方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_allTraits = Game_BattlerBase.prototype.allTraits;
    Game_BattlerBase.prototype.allTraits = function() {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_allTraits.call(this);
    };
    
    // 直接修改原始allTraits方法，添加安全检查
    if (Game_BattlerBase.prototype.allTraits) {
        var originalAllTraits = Game_BattlerBase.prototype.allTraits;
        Game_BattlerBase.prototype.allTraits = function() {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalAllTraits.call(this);
        };
    }
    
    // 存储原始traitsWithId方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitsWithId = Game_BattlerBase.prototype.traitsWithId;
    Game_BattlerBase.prototype.traitsWithId = function(code, id) {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_traitsWithId.call(this, code, id);
    };
    
    // 直接修改原始traitsWithId方法，添加安全检查
    if (Game_BattlerBase.prototype.traitsWithId) {
        var originalTraitsWithId = Game_BattlerBase.prototype.traitsWithId;
        Game_BattlerBase.prototype.traitsWithId = function(code, id) {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalTraitsWithId.call(this, code, id);
        };
    }
    
    // 存储原始traitsSum方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitsSum = Game_BattlerBase.prototype.traitsSum;
    Game_BattlerBase.prototype.traitsSum = function(code, id) {
        if (!this._states || !Array.isArray(this._states)) {
            return 0;
        }
        return _ZZ_MDSL_Game_BattlerBase_traitsSum.call(this, code, id);
    };
    
    // 直接修改原始traitsSum方法，添加安全检查
    if (Game_BattlerBase.prototype.traitsSum) {
        var originalTraitsSum = Game_BattlerBase.prototype.traitsSum;
        Game_BattlerBase.prototype.traitsSum = function(code, id) {
            if (!this._states || !Array.isArray(this._states)) {
                return 0;
            }
            return originalTraitsSum.call(this, code, id);
        };
    }
    
    // 存储原始xparam方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_xparam = Game_BattlerBase.prototype.xparam;
    Game_BattlerBase.prototype.xparam = function(xparamId) {
        if (!this._states || !Array.isArray(this._states)) {
            return 0;
        }
        var baseValue = _ZZ_MDSL_Game_BattlerBase_xparam.call(this, xparamId);
        
        // 闪避率加成（xparamId = 1 对应 eva）
        if (xparamId === 1) {
            if (this.isStateAffected && this._states && this.isStateAffected(425)) {
                baseValue += 0.7; // +70% 闪避率（幻绝）
            }
            if (this.isStateAffected && this._states && this.isStateAffected(426)) {
                baseValue += 0.4; // +40% 闪避率（五绝归一-幻绝部分）
            }
        }
        
        return baseValue;
    };
    
    // 直接修改原始xparam方法，添加安全检查
    if (Game_BattlerBase.prototype.xparam) {
        var originalXparam = Game_BattlerBase.prototype.xparam;
        Game_BattlerBase.prototype.xparam = function(xparamId) {
            if (!this._states || !Array.isArray(this._states)) {
                return 0;
            }
            var baseValue = originalXparam.call(this, xparamId);
            
            // 闪避率加成（xparamId = 1 对应 eva）
            if (xparamId === 1) {
                if (this.isStateAffected && this._states && this.isStateAffected(425)) {
                    baseValue += 0.7; // +70% 闪避率（幻绝）
                }
                if (this.isStateAffected && this._states && this.isStateAffected(426)) {
                    baseValue += 0.4; // +40% 闪避率（五绝归一-幻绝部分）
                }
            }
            
            return baseValue;
        };
    }
    
    // 存储原始sparam方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_sparam = Game_BattlerBase.prototype.sparam;
    Game_BattlerBase.prototype.sparam = function(sparamId) {
        if (!this._states || !Array.isArray(this._states)) {
            return 1;
        }
        return _ZZ_MDSL_Game_BattlerBase_sparam.call(this, sparamId);
    };
    
    // 直接修改原始sparam方法，添加安全检查
    if (Game_BattlerBase.prototype.sparam) {
        var originalSparam = Game_BattlerBase.prototype.sparam;
        Game_BattlerBase.prototype.sparam = function(sparamId) {
            if (!this._states || !Array.isArray(this._states)) {
                return 1;
            }
            return originalSparam.call(this, sparamId);
        };
    }
    
    // 存储原始traitsPi方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitsPi = Game_BattlerBase.prototype.traitsPi;
    Game_BattlerBase.prototype.traitsPi = function(code, id) {
        if (!this._states || !Array.isArray(this._states)) {
            return 1;
        }
        return _ZZ_MDSL_Game_BattlerBase_traitsPi.call(this, code, id);
    };
    
    // 直接修改原始traitsPi方法，添加安全检查
    if (Game_BattlerBase.prototype.traitsPi) {
        var originalTraitsPi = Game_BattlerBase.prototype.traitsPi;
        Game_BattlerBase.prototype.traitsPi = function(code, id) {
            if (!this._states || !Array.isArray(this._states)) {
                return 1;
            }
            return originalTraitsPi.call(this, code, id);
        };
    }
    
    // 存储原始elementRate方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_elementRate = Game_BattlerBase.prototype.elementRate;
    Game_BattlerBase.prototype.elementRate = function(elementId) {
        if (!this._states || !Array.isArray(this._states)) {
            return 1;
        }
        return _ZZ_MDSL_Game_BattlerBase_elementRate.call(this, elementId);
    };
    
    // 直接修改原始elementRate方法，添加安全检查
    if (Game_BattlerBase.prototype.elementRate) {
        var originalElementRate = Game_BattlerBase.prototype.elementRate;
        Game_BattlerBase.prototype.elementRate = function(elementId) {
            if (!this._states || !Array.isArray(this._states)) {
                return 1;
            }
            return originalElementRate.call(this, elementId);
        };
    }
    
    // 存储原始debuffRate方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_debuffRate = Game_BattlerBase.prototype.debuffRate;
    Game_BattlerBase.prototype.debuffRate = function(paramId) {
        if (!this._states || !Array.isArray(this._states)) {
            return 1;
        }
        return _ZZ_MDSL_Game_BattlerBase_debuffRate.call(this, paramId);
    };
    
    // 直接修改原始debuffRate方法，添加安全检查
    if (Game_BattlerBase.prototype.debuffRate) {
        var originalDebuffRate = Game_BattlerBase.prototype.debuffRate;
        Game_BattlerBase.prototype.debuffRate = function(paramId) {
            if (!this._states || !Array.isArray(this._states)) {
                return 1;
            }
            return originalDebuffRate.call(this, paramId);
        };
        }
        
        // 重写 isStateAffected 方法，添加安全检查
        if (Game_BattlerBase.prototype.isStateAffected) {
            var originalIsStateAffected = Game_BattlerBase.prototype.isStateAffected;
            Game_BattlerBase.prototype.isStateAffected = function(stateId) {
                if (!this._states || !Array.isArray(this._states)) {
                    return false;
                }
                return originalIsStateAffected.call(this, stateId);
            };
        }
        
        // 注意：stateRate 方法已在前面重写，这里不再重复重写
        
        // 存储原始stateResistSet方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_stateResistSet = Game_BattlerBase.prototype.stateResistSet;
    Game_BattlerBase.prototype.stateResistSet = function() {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_stateResistSet.call(this);
    };
    
    // 直接修改原始stateResistSet方法，添加安全检查
    if (Game_BattlerBase.prototype.stateResistSet) {
        var originalStateResistSet = Game_BattlerBase.prototype.stateResistSet;
        Game_BattlerBase.prototype.stateResistSet = function() {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalStateResistSet.call(this);
        };
    }
    
    // 存储原始traitsSet方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitsSet = Game_BattlerBase.prototype.traitsSet;
    Game_BattlerBase.prototype.traitsSet = function(code) {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_traitsSet.call(this, code);
    };
    
    // 直接修改原始traitsSet方法，添加安全检查
    if (Game_BattlerBase.prototype.traitsSet) {
        var originalTraitsSet = Game_BattlerBase.prototype.traitsSet;
        Game_BattlerBase.prototype.traitsSet = function(code) {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalTraitsSet.call(this, code);
        };
    }
    
    // 存储原始traits方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traits = Game_BattlerBase.prototype.traits;
    Game_BattlerBase.prototype.traits = function(code) {
        if (!this._states || !Array.isArray(this._states)) {
            return [];
        }
        return _ZZ_MDSL_Game_BattlerBase_traits.call(this, code);
    };
    
    // 直接修改原始traits方法，添加安全检查
    if (Game_BattlerBase.prototype.traits) {
        var originalTraits = Game_BattlerBase.prototype.traits;
        Game_BattlerBase.prototype.traits = function(code) {
            if (!this._states || !Array.isArray(this._states)) {
                return [];
            }
            return originalTraits.call(this, code);
        };
    }
    
    // 存储原始traitsSumAll方法并添加安全检查
    var _ZZ_MDSL_Game_BattlerBase_traitsSumAll = Game_BattlerBase.prototype.traitsSumAll;
    Game_BattlerBase.prototype.traitsSumAll = function(code) {
        if (!this._states || !Array.isArray(this._states)) {
            return 0;
        }
        return _ZZ_MDSL_Game_BattlerBase_traitsSumAll.call(this, code);
    };
    
    // 直接修改原始traitsSumAll方法，添加安全检查
    if (Game_BattlerBase.prototype.traitsSumAll) {
        var originalTraitsSumAll = Game_BattlerBase.prototype.traitsSumAll;
        Game_BattlerBase.prototype.traitsSumAll = function(code) {
            if (!this._states || !Array.isArray(this._states)) {
                return 0;
            }
            return originalTraitsSumAll.call(this, code);
        };
    }

    // 重写参数计算：425敏捷+50%；426攻击/防御/敏捷 +30%
    Game_BattlerBase.prototype.param = function(paramId) {
        var value = _ZZ_MDSL_Game_BattlerBase_param.call(this, paramId);
        if (this.isStateAffected && this._states && this.isStateAffected(425)) {
            if (paramId === 6) value = Math.floor(value * 1.5); // 幻绝：+50%敏捷
        }
        if (this.isStateAffected && this._states && this.isStateAffected(426)) {
            if (paramId === 2 || paramId === 3 || paramId === 6) {
                value = Math.floor(value * 1.3); // 五绝归一：atk/def/agi +30%
            }
        }
        // 真气护体（428）：不再提供防御/魔防加成（按新设计移除）
        return value;
    };

    // 幻绝·迷踪步状态便捷函数
    window.applyHuanJueMiZongBu = function(user) {
        addStateEx(user, 425);
        return true;
    };

    // 凤凰涅槃（429）便捷函数
    window.applyFengHuangNiePan = function(user) {
        addStateEx(user, 429);
        return true;
    };
    // 嫁衣神功·真气护体便捷函数（状态ID: 428）
    window.applyJiaYiZhenQiHuTi = function(user) {
        addStateEx(user, 428);
        return true;
    };

    //=============================================================================
    // 自创武学系统
    //=============================================================================
    
    // 自创武学命名空间
    const ZZ_CustomMartial = {
        // 武学类型配置
        martialTypes: {
            'unarmed': { name: '空手', icon: 1927, wtypeId: 0, animationId: 1012, skillId: 871 },
            'sword': { name: '剑法', icon: 1928, wtypeId: 1, animationId: 1015, skillId: 872 },
            'saber': { name: '刀法', icon: 1929, wtypeId: 2, animationId: 1018, skillId: 873 },
            'staff': { name: '棍法', icon: 1930, wtypeId: 3, animationId: 1021, skillId: 874 },
            'hidden': { name: '暗器', icon: 1931, wtypeId: 4, animationId: 1024, skillId: 875 }
        },
        
        // 属性配置
        elements: {
            'yin': { name: '阴内功', elementId: 2 },
            'yang': { name: '阳内功', elementId: 3 },
            'poison': { name: '毒内功', elementId: 4 },
            'mixed': { name: '混元内功', elementId: 5 },
            'none': { name: '无属性', elementId: 6 }
        },
        
        // 攻击范围配置
        scopes: {
            'single': { name: '单体攻击', scope: 1 },
            'all': { name: '群体攻击', scope: 2 }
        },
        
        // 用户选择暂存变量
        userChoices: {
            skillId: null,        // 选择的技能ID
            type: null,           // 武学类型
            element: null,        // 属性
            scope: null,          // 攻击范围
            name: null,           // 技能名称
            animationId: null     // 动画ID
        },
        
        // 选择列表居中标志
        _forceCenterChoices: false,
        
        // 调试日志
        debugLog: function(message) {
            if (customMartialEnableDebug || window._customMartialDebugEnabled) {
                console.log('[ZZ_CustomMartial] ' + message);
            }
        },
        
        
        // 初始化存储
        initStorage: function() {
            if (!$gameSystem._customMartials) {
                $gameSystem._customMartials = [];
            }
            this.debugLog('自创武学存储已初始化');
        },
        
        // 开始自创武学流程
        startCreation: function() {
            this.debugLog('=== 开始自创武学流程 ===');
            this.debugLog('当前场景: ' + (SceneManager._scene ? SceneManager._scene.constructor.name : 'null'));
            this.debugLog('当前队伍: ' + ($gameParty ? $gameParty._actors.length + '人' : 'null'));
            this.resetUserChoices();
            this._forceCenterChoices = true; // 开启居中显示
            this.showSkillSlotSelection();
        },
        
        // 重置用户选择
        resetUserChoices: function() {
            this.userChoices = {
                skillId: null,
                type: null,
                element: null,
                scope: null,
                name: null,
                animationId: null
            };
            this.debugLog('用户选择已重置');
        },
        
        // 显示武器类型选择（直接绑定技能ID）
        showSkillSlotSelection: function() {
            this.debugLog('显示武器类型选择界面');
            $gameMessage.add('\\C[3]请选择要自创的武学类型：\\C[0]');
            
            const choices = [];
            const icons = [];
            
            // 按顺序绑定武器类型和技能ID
            const weaponTypes = [
                { key: 'unarmed', name: '空手武学', icon: 1927, skillId: 871 },
                { key: 'sword', name: '剑法武学', icon: 1928, skillId: 872 },
                { key: 'saber', name: '刀法武学', icon: 1929, skillId: 873 },
                { key: 'staff', name: '棍法武学', icon: 1930, skillId: 874 },
                { key: 'hidden', name: '暗器武学', icon: 1931, skillId: 875 }
            ];
            
            weaponTypes.forEach(weapon => {
                const skill = $dataSkills[weapon.skillId];
                const currentName = skill ? skill.name : '未学习';
                choices.push(`\\I[${weapon.icon}]${weapon.name} - ${currentName}`);
                icons.push(weapon.icon);
                this.debugLog('技能槽 ' + weapon.skillId + ': ' + currentName);
            });
            
            if ($gameMessage.setChoicePositionType && this._forceCenterChoices) {
                $gameMessage.setChoicePositionType(1);
            }
            $gameMessage.setChoices(choices, 0, -1);
            $gameMessage.setChoiceCallback(n => {
                const selectedWeapon = weaponTypes[n];
                this.userChoices.skillId = selectedWeapon.skillId;
                this.userChoices.type = selectedWeapon.key;
                this.userChoices.animationId = this.martialTypes[selectedWeapon.key].animationId;
                this.debugLog('选择的武器类型: ' + selectedWeapon.name + ' (技能ID: ' + selectedWeapon.skillId + ')');
                this.debugLog('更新后的userChoices: ' + JSON.stringify(this.userChoices));
                
                // 延迟执行，确保消息处理完成
                setTimeout(() => {
                this.showElementSelection();
                }, 100);
            });
        },
        
        
        // 显示属性选择
        showElementSelection: function() {
            this.debugLog('开始显示属性选择');
            const choices = [];
            
            Object.keys(this.elements).forEach(key => {
                const element = this.elements[key];
                choices.push(element.name);
            });
            
            this.debugLog('属性选择选项: ' + choices.join(', '));
            if ($gameMessage.setChoicePositionType && this._forceCenterChoices) {
                $gameMessage.setChoicePositionType(1);
            }
            $gameMessage.setChoices(choices, 0, -1);
            $gameMessage.add('请选择武学属性：');
            $gameMessage.setChoiceCallback(n => {
                const elementKeys = Object.keys(this.elements);
                this.userChoices.element = elementKeys[n];
                this.debugLog('选择的属性: ' + this.userChoices.element);
                
                // 延迟执行，确保消息处理完成
                setTimeout(() => {
                this.showScopeSelection();
                }, 100);
            });
        },
        
        // 显示攻击范围选择
        showScopeSelection: function() {
            this.debugLog('开始显示攻击范围选择');
            const choices = ['单体攻击', '群体攻击'];
            
            this.debugLog('攻击范围选择选项: ' + choices.join(', '));
            if ($gameMessage.setChoicePositionType && this._forceCenterChoices) {
                $gameMessage.setChoicePositionType(1);
            }
            $gameMessage.setChoices(choices, 0, -1);
            $gameMessage.add('请选择攻击范围：');
            $gameMessage.setChoiceCallback(n => {
                this.userChoices.scope = n === 0 ? 'single' : 'all';
                this.debugLog('选择的攻击范围: ' + this.userChoices.scope);
                
                // 延迟执行，确保消息处理完成
                setTimeout(() => {
                this.showNameInput();
                }, 100);
            });
        },
        
        // 显示名称输入：优先使用独立DOM浮层(内置改写/确认)，失败时回退 Scene_Name
        showNameInput: function() {
            this.debugLog('=== 开始显示名称输入（Overlay 优先，Scene_Name 兜底） ===');
            this.debugLog('当前userChoices: ' + JSON.stringify(this.userChoices));
            var self = this;
            var maxLen = 8; // 名字长度上限，可按需调整

            var useOverlay = function(){
                this.debugLog('尝试使用 Overlay 输入');
                if (window.SkillNameInputOverlay && window.SkillNameInputOverlay.show) {
                    return window.SkillNameInputOverlay.show({
                        title: '请输入技能名称',
                        placeholder: '最多' + maxLen + '字',
                        maxLength: maxLen,
                        defaultValue: String($gameVariables.value(965) || ''),
                        allowEmpty: false,
                        requireConfirm: true
                    }).then(function(v){ 
                        this.debugLog('Overlay 返回名称: "' + v + '"');
                        return v; 
                    }.bind(this));
                } else {
                    this.debugLog('Overlay 不可用，抛出错误');
                    return Promise.reject(new Error('overlay_missing'));
                }
            }.bind(this);

            var proceed = function(finalName){
                this.debugLog('处理最终名称: "' + finalName + '"');
                if (finalName && String(finalName).trim() !== '') {
                    try { $gameVariables.setValue(965, String(finalName).trim()); } catch(_) {}
                    self.userChoices.name = String($gameVariables.value(965) || '').trim();
                    self.debugLog('输入的技能名称(Overlay/Scene): ' + self.userChoices.name);
                    self.debugLog('最终userChoices: ' + JSON.stringify(self.userChoices));
                    // 直接创建技能（Overlay 已完成改写/确认）
                    setTimeout(function(){ 
                        self.createCustomSkill(); 
                        // 确保流程完成后的状态清理
                        self.debugLog('自创技能创建完成，准备清理状态');
                    }, 50);
                } else {
                    this.debugLog('名称为空，重新输入');
                    $gameMessage.add('\\C[1]名称不能为空，请重新输入！\\C[0]');
                    setTimeout(function(){ self.showNameInput(); }, 100);
                }
            }.bind(this);

            try {
                useOverlay().then(function(name){
                    proceed(name);
                }).catch(function(e){
                    this.debugLog('Overlay 失败，错误: ' + e.message);
                    // Overlay 不可用时，优先尝试 prompt，失败再回退 Scene_Name
                    try {
                        var name = window.prompt('请输入技能名称（最多' + maxLen + '字）', String($gameVariables.value(965) || ''));
                        this.debugLog('Prompt 返回: "' + name + '"');
                        if (name && String(name).trim() !== '') {
                            proceed(String(name).trim());
                        } else {
                            this.debugLog('Prompt 失败，回退到 Scene_Name');
                            self._startNameInputWithScene(maxLen, proceed);
                        }
                    } catch (e2) {
                        this.debugLog('Prompt 异常，回退到 Scene_Name: ' + e2.message);
                        self._startNameInputWithScene(maxLen, proceed);
                    }
                }.bind(this));
            } catch(e) {
                this.debugLog('整体异常，回退到 Scene_Name: ' + e.message);
                this._startNameInputWithScene(maxLen, proceed);
            }
        },

        // 使用引擎 Scene_Name 采集名称，不改变实际角色名（采集后还原）
        _startNameInputWithScene: function(maxLength, onDone) {
            var self = this;
            try {
                var actor = $gameParty && $gameParty.leader ? $gameParty.leader() : null;
                if (!actor) actor = $gameActors.actor(1);
                if (!actor) {
                    // 无可用角色，降级至prompt
                    this.usePromptInput();
                    setTimeout(function(){ if (onDone) onDone(String(self._promptInputValue||'').trim()); }, 50);
                    return;
                }
                var actorId = actor.actorId ? actor.actorId() : actor._actorId;
                // 安装setName拦截，防止更改实际角色名字
                this._savedActorSetName = this._savedActorSetName || Game_Actor.prototype.setName;
                Game_Actor.prototype.setName = function(name) {
                    try { $gameVariables.setValue(965, String(name||'').trim()); } catch(_) {}
                    // 不更改this._name，保持角色名不被修改
                };
                this._pendingNameInput = { actorId: actorId, onDone: onDone };
                SceneManager.push(Scene_Name);
                SceneManager.prepareNextScene(actorId, maxLength);
                this._pollNameInputCompletion();
                        } catch (e) {
                console.error(e);
                this.usePromptInput();
                var self2 = this;
                setTimeout(function(){ if (onDone) onDone(String(self2._promptInputValue||'').trim()); }, 50);
            }
        },

        _pollNameInputCompletion: function() {
            var self = this;
            (function loop(){
                try {
                    if (SceneManager._scene && SceneManager._scene instanceof Scene_Name) {
                        return setTimeout(loop, 80);
                    }
                    var pending = self._pendingNameInput;
                    if (!pending) return;
                    // 读取变量965中的名称
                    var inputName = String(($gameVariables && $gameVariables.value) ? ($gameVariables.value(965) || '') : '').trim();
                    // 恢复原setName
                    if (self._savedActorSetName) {
                        Game_Actor.prototype.setName = self._savedActorSetName;
                        self._savedActorSetName = null;
                    }
                    self._pendingNameInput = null;
                    if (pending.onDone) pending.onDone(String(inputName||'').trim());
                } catch (e) {
                    console.error(e);
                }
            })();
        },
        
        // 检测是否为移动设备
        isMobileDevice: function() {
            return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                   (navigator.maxTouchPoints && navigator.maxTouchPoints > 1);
        },
        
        // 已废弃：旧版 Graphics._addInput 方案（占位，统一走 Overlay）
        createNameInputBox: function() { this.usePromptInput(); },
        
        // 使用prompt作为备选输入方式
        usePromptInput: function() {
            const name = prompt('请输入自创武学的名称：', '');
            if (name && name.trim() !== '') {
                try { $gameVariables.setValue(965, String(name).trim()); } catch(_) {}
                this.userChoices.name = String($gameVariables.value(965) || '').trim();
                this.debugLog('通过prompt输入的技能名称: ' + this.userChoices.name + '（变量965已持久化）');
                this.createCustomSkill();
            } else if (name !== null) {
                // 用户输入了空值，但不是取消
                $gameMessage.add('\\C[1]名称不能为空，请重新输入！\\C[0]');
            setTimeout(() => {
                    this.showNameInput();
                }, 100);
            } else {
                // 用户取消了输入
                $gameMessage.add('\\C[1]已取消自创武学。\\C[0]');
            }
        },
        
        // 已废弃：旧版输入清理（占位）
        removeNameInputBox: function() {},
        
        // 检查名称输入
        checkNameInput: function() {
            let name = '';
            
            // 优先从输入框获取值
            if (typeof Graphics._input !== 'undefined' && Graphics._input && Graphics._input.value) {
                name = String(Graphics._input.value || '');
                this.debugLog('从输入框获取名称: ' + name);
                } else {
                // 备选：从游戏变量获取
                name = String($gameVariables.value(1) || '');
                this.debugLog('从游戏变量获取名称: ' + name);
            }
            
            if (!name || name.trim() === '') {
                $gameMessage.add('\\C[1]名称不能为空，请重新输入！\\C[0]');
                this.removeNameInputBox();
                this.showNameInput();
                return;
            }
            
            // 将名称写入变量965并统一读取
            try { $gameVariables.setValue(965, String(name).trim()); } catch(_) {}
            this.userChoices.name = String($gameVariables.value(965) || '').trim();
            this.debugLog('输入的技能名称: ' + this.userChoices.name);
            
            // 移除输入框
            this.removeNameInputBox();
            
            // Overlay 已完成确认流程，直接创建
            setTimeout(() => { this.createCustomSkill(); }, 50);
        },
        
        // 显示名称确认完成提示
        showNameConfirmation: function() {
            const skillName = this.userChoices.name;
            
            // 显示醒目的完成提示
            $gameMessage.add('');
            $gameMessage.add('\\C[2]★ \\C[14]' + skillName + '\\C[2] 自创完成！★\\C[0]');
            $gameMessage.add('\\C[6]━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\\C[0]');
            
            this.debugLog('显示名称确认完成提示: ' + skillName);
        },

        // 显示带“改写/确认创建”选择的确认提示
        showNameConfirmationWithRewrite: function() {
            var self = this;
            const skillName = this.userChoices.name;
            // 看门狗：若长时间未能弹出选择，则自动创建，避免被其他消息阻塞
            this._awaitingNameConfirm = true;
            setTimeout(function(){
                if (self._awaitingNameConfirm) {
                    if (window.SkillNameInputOverlay && window.SkillNameInputOverlay.toast) {
                        window.SkillNameInputOverlay.toast('未显示确认选项，已直接创建', 1200);
                    }
                    self.createCustomSkill();
                }
            }, 2000);

            this._enqueueChoice(
                ['你输入的武学名称为：\\C[14]' + skillName + '\\C[0]', '是否需要修改？选择“改写”可重新输入。'],
                ['改写', '确认创建'],
                function(n){
                    self._awaitingNameConfirm = false;
                    if (n === 0) {
                        setTimeout(function(){
                            if (window.SkillNameInputOverlay && window.SkillNameInputOverlay.show) {
                                window.SkillNameInputOverlay.show({
                                    title: '重新输入技能名称',
                                    placeholder: '请输入…',
                                    maxLength: 8,
                                    defaultValue: String(skillName || ''),
                                    allowEmpty: false
                                }).then(function(v){
                                    if (v) {
                                        try { $gameVariables.setValue(965, String(v).trim()); } catch(_) {}
                                        self.userChoices.name = String(v).trim();
                                        self.showNameConfirmationWithRewrite();
                                    } else {
                                        self.showNameInput();
                                    }
                                }).catch(function(){ self.showNameInput(); });
                            } else {
                                var v = window.prompt('请重新输入技能名称（最多8字）', String(skillName || ''));
                                if (v && String(v).trim() !== '') { try { $gameVariables.setValue(965, String(v).trim()); } catch(_) {}; self.userChoices.name = String(v).trim(); self.showNameConfirmationWithRewrite(); } else { self.showNameInput(); }
                            }
                        }, 50);
                    } else {
                        setTimeout(function(){ self.createCustomSkill(); }, 50);
                    }
                }
            );
        },

        // 内部：等待消息系统空闲后再入队文本与选项
        _enqueueChoice: function(lines, choices, callback){
            var self = this;
            (function wait(){
                try {
                    if ($gameMessage.isBusy && $gameMessage.isBusy()) {
                        return setTimeout(wait, 60);
                    }
                    if ($gameMessage.setChoicePositionType && self._forceCenterChoices) {
                        try { $gameMessage.setChoicePositionType(1); } catch(_) {}
                    }
                    if (Array.isArray(lines)) {
                        lines.forEach(function(t){ $gameMessage.add(String(t)); });
                    }
                    $gameMessage.setChoices(choices, 0, -1);
                    $gameMessage.setChoiceCallback(callback);
                    // 标记已成功入队，取消看门狗
                    self._awaitingNameConfirm = false;
                } catch (e) {
                    // 退化：直接调用回调确认创建
                    try { callback(1); } catch(_) {}
                }
            })();
        },
        
        // 创建自创技能（直接修改数据库）
        createCustomSkill: function() {
            this.debugLog('=== 开始创建自创技能 ===');
            try {
                // 统一以变量965为最终命名来源
                var nameFromVar = String($gameVariables.value(965) || '').trim();
                this.debugLog('变量965的值: "' + nameFromVar + '"');
                if (nameFromVar) {
                    this.userChoices.name = nameFromVar;
                }
                this.debugLog('当前userChoices: ' + JSON.stringify(this.userChoices));
                
                // 若未选择技能槽，尝试回退到当前类型或默认空手871
                let skillId = this.userChoices.skillId;
                this.debugLog('初始skillId: ' + skillId);
                if (!skillId) {
                    if (this.userChoices.type && this.martialTypes[this.userChoices.type]) {
                        skillId = this.martialTypes[this.userChoices.type].skillId;
                        this.userChoices.skillId = skillId;
                        this.debugLog('根据类型回退到skillId: ' + skillId);
                    } else {
                        skillId = 871; // 默认空手
                        this.userChoices.skillId = skillId;
                        this.debugLog('回退到默认空手skillId: ' + skillId);
                    }
                }
                
            const skill = $dataSkills[skillId];
                this.debugLog('技能对象存在: ' + (skill ? '是' : '否'));
                if (skill) {
                    this.debugLog('技能名称: "' + skill.name + '"');
                }
            
            if (!skill) {
                    this.debugLog('错误：技能不存在！skillId=' + skillId);
                    $gameMessage.add('\\C[2]错误：技能不存在！\\C[0]');
                return;
            }
            
                // 获取配置数据
                const martialType = this.martialTypes[this.userChoices.type];
                const element = this.elements[this.userChoices.element];
                const scope = this.scopes[this.userChoices.scope];
                
                this.debugLog('配置数据检查:');
                this.debugLog('  martialType: ' + (martialType ? martialType.name : 'null'));
                this.debugLog('  element: ' + (element ? element.name : 'null'));
                this.debugLog('  scope: ' + (scope ? scope.name : 'null'));
                
                if (!martialType || !element || !scope) {
                    this.debugLog('错误：配置数据不完整！');
                    $gameMessage.add('\\C[2]错误：配置数据不完整！\\C[0]');
                return;
            }
            
                // 直接修改技能数据
                this.debugLog('开始修改技能数据...');
                this.modifySkillData(skill, martialType, element, scope);
                this.debugLog('技能数据修改完成');
                
                // 保存到存档
                this.debugLog('开始保存到存档...');
                this.saveCustomMartialToStorage(skillId);
                this.debugLog('存档保存完成');
                
                // 让角色学会这个技能
                let actor = $gameParty.leader();
                this.debugLog('队长角色: ' + (actor ? actor.name() : 'null'));
                if (!actor) {
                    actor = $gameActors.actor(1);
                    this.debugLog('回退到1号角色: ' + (actor ? actor.name() : 'null'));
                }
                
                if (actor) {
                    const alreadyLearned = actor.isLearnedSkill(skillId);
                    this.debugLog('角色是否已学会技能: ' + alreadyLearned);
                    if (!alreadyLearned) {
                        this.debugLog('开始学习技能...');
                    actor.learnSkill(skillId);
                        const learnedAfter = actor.isLearnedSkill(skillId);
                        this.debugLog('学习后是否已学会: ' + learnedAfter);
                    }
                } else {
                    this.debugLog('错误：无法获取角色对象！');
                }
                
                // 显示成功消息
                this.debugLog('开始显示成功消息...');
                this.showCreationSuccess();
                this.debugLog('成功消息显示完成');
                
                this.debugLog('自创武学完成: ' + this.userChoices.name + ' (ID: ' + skillId + ')');
                this.debugLog('=== 自创技能流程结束 ===');
                
            } catch (error) {
                this.debugLog('创建技能时出错: ' + error.message);
                this.debugLog('错误堆栈: ' + error.stack);
                $gameMessage.add('\\C[1]创建技能时发生错误，请重试。\\C[0]');
                // 出错时也要清理输入框
                this.removeNameInputBox();
            }
        },
        
        // 保存自创武学到存档
        saveCustomMartialToStorage: function(skillId) {
            this.initStorage();
            
            const martialData = {
                id: skillId,
                name: this.userChoices.name,
                type: this.userChoices.type,
                element: this.elements[this.userChoices.element].elementId,
                scope: this.scopes[this.userChoices.scope].scope,
                createdAt: Date.now()
            };
            
            // 检查是否已存在，如果存在则更新
            const existingIndex = $gameSystem._customMartials.findIndex(m => m.id === skillId);
            if (existingIndex >= 0) {
                $gameSystem._customMartials[existingIndex] = martialData;
            } else {
                $gameSystem._customMartials.push(martialData);
            }
            
            this.debugLog('自创武学数据已保存到存档: ' + this.userChoices.name);
        },
        
        // 修改技能数据（只修改用户相关的属性）
        modifySkillData: function(skill, martialType, element, scope, skillName = null, martialTypeKey = null) {
            // 只修改用户相关的属性，其他属性保持数据库中的原有设置
            skill.name = skillName || this.userChoices.name;
            skill.description = '玩家自创的武学技能';
            skill.iconIndex = martialType.icon;
            skill.scope = scope.scope;
            skill.damage.elementId = element.elementId;
            
            // 群体攻击伤害调整：将总伤害调整为原来的1/5
            if (scope.scope === 2) { // 2 = 群体攻击
                this.adjustGroupAttackDamage(skill);
            }
            
            // 更新元数据
            skill.meta = {
                _zzCustomMartial: martialTypeKey || this.userChoices.type,
                    ici: '8'
            };
            
            this.debugLog('技能数据已修改: ' + skill.name);
        },
        
        // 调整群体攻击伤害
        adjustGroupAttackDamage: function(skill) {
            // 保存原始伤害公式
            if (!skill.meta._originalDamageFormula) {
                skill.meta._originalDamageFormula = skill.damage.formula;
            }
            
            // 调整伤害公式：将总伤害除以5
            const originalFormula = skill.damage.formula;
            const adjustedFormula = `(${originalFormula}) / 5`;
            
            skill.damage.formula = adjustedFormula;
            
            this.debugLog('群体攻击伤害已调整:');
            this.debugLog('  原始公式: ' + originalFormula);
            this.debugLog('  调整后公式: ' + adjustedFormula);
        },
        
        // 显示创建成功消息
        showCreationSuccess: function() {
            const skillName = this.userChoices.name;
            var self = this;
            // 确保消息系统可用，否则用 toast 兜底
            try {
                if ($gameMessage && $gameMessage.add) {
            $gameMessage.add('\\C[2]恭喜！\\C[0]你成功自创了武学：\\C[14]' + skillName + '\\C[0]');
            $gameMessage.add('该技能已自动学会，可在战斗中使用。');
                } else {
                    if (window.SkillNameInputOverlay && window.SkillNameInputOverlay.toast) {
                        window.SkillNameInputOverlay.toast('恭喜！已学会：' + skillName, 2000);
                    }
                }
            } catch (e) {
                if (window.SkillNameInputOverlay && window.SkillNameInputOverlay.toast) {
                    window.SkillNameInputOverlay.toast('恭喜！已学会：' + skillName, 2000);
                }
            }
            
            // 创作完成反馈摘要
            const typeDef = this.martialTypes[this.userChoices.type];
            const elemDef = this.elements[this.userChoices.element];
            const scopeDef = this.scopes[this.userChoices.scope];
            
            if (typeDef && elemDef && scopeDef) {
                $gameMessage.add('—— 创作完成 ——');
                $gameMessage.add('类型：' + typeDef.name + '  属性：' + elemDef.name + '  目标：' + scopeDef.name);
                $gameMessage.add('技能槽位：' + (this.userChoices.skillId - 870));
                
                // 如果是群体攻击，提示伤害调整
                if (scopeDef.scope === 2) {
                    $gameMessage.add('\\C[3]注意：群体攻击伤害已调整为原来的1/5\\C[0]');
                }
            }
            
            // 结束流程，关闭居中
            this._forceCenterChoices = false;
            
            // 确保流程结束，清理状态
            this.debugLog('自创技能流程完成，清理状态');
        },
        
        
        
        
        // 从存档数据重建技能（直接修改现有技能）
        rebuildSkillFromData: function(martialData) {
            const skill = $dataSkills[martialData.id];
            if (!skill) {
                this.debugLog('技能不存在: ' + martialData.id);
                return;
            }
            
            // 获取配置数据
            const martialType = this.martialTypes[martialData.type];
            const element = this.elements[this.getElementByElementId(martialData.element)];
            const scope = this.scopes[martialData.scope === 1 ? 'single' : 'all'];
            
            if (!martialType || !element || !scope) {
                this.debugLog('配置数据不完整');
                return;
            }
            
            // 直接修改技能数据
            this.modifySkillData(skill, martialType, element, scope, martialData.name, martialData.type);
            
            this.debugLog('从存档重建技能: ' + martialData.name + ' (ID: ' + martialData.id + ')');
        },
        
        // 根据elementId获取元素类型
        getElementByElementId: function(elementId) {
            for (const key in this.elements) {
                if (this.elements[key].elementId === elementId) {
                    return key;
                }
            }
            return 'none';
        },
        
        // 注入所有自创技能
        injectAllSkills: function() {
            // 可能在数据库加载阶段调用，此时 $gameSystem 尚未创建
            if (typeof $gameSystem === 'undefined' || !$gameSystem) {
                this.debugLog('延迟注入：$gameSystem 尚未就绪');
                this._pendingInject = true;
                return;
            }
            if (!$gameSystem._customMartials || !Array.isArray($gameSystem._customMartials)) {
                return;
            }
            this.debugLog('开始注入自创技能，共 ' + $gameSystem._customMartials.length + ' 个');
            for (let i = 0; i < $gameSystem._customMartials.length; i++) {
                const martialData = $gameSystem._customMartials[i];
                this.rebuildSkillFromData(martialData);
            }
            this.debugLog('自创技能注入完成');
            this._pendingInject = false;
        },
        
        
    };
    
    // 数据加载完成后标记，待系统对象创建后再注入
    const _DataManager_onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _DataManager_onLoad.call(this, object);
        if (object === $dataSkills) {
            ZZ_CustomMartial.injectAllSkills();
        }
    };

    // 在游戏对象创建后（$gameSystem 就绪）执行延迟注入和初始化
    const _DataManager_createGameObjects = DataManager.createGameObjects;
    DataManager.createGameObjects = function() {
        _DataManager_createGameObjects.call(this);
        if (ZZ_CustomMartial._pendingInject) {
            ZZ_CustomMartial.injectAllSkills();
        }
        // 确保存储存在
        ZZ_CustomMartial.initStorage();
    };
    
    // 插件指令支持
    const _Game_Interpreter_pluginCommand = Game_Interpreter.prototype.pluginCommand;
    Game_Interpreter.prototype.pluginCommand = function(command, args) {
        _Game_Interpreter_pluginCommand.call(this, command, args);
        
        if (command === 'CreateCustomMartial') {
            ZZ_CustomMartial.startCreation();
        }
    };

    // 全局API
    window.ZZ_CustomMartial = ZZ_CustomMartial;
    
    // 便捷函数
    window.createCustomMartial = function() {
        ZZ_CustomMartial.startCreation();
    };
    
    // 调试开关
    window._customMartialDebugEnabled = false;
    
    window.enableCustomMartialDebug = function() {
        window._customMartialDebugEnabled = true;
        console.log('自创武学调试模式已启用');
    };
    
    window.disableCustomMartialDebug = function() {
        window._customMartialDebugEnabled = false;
        console.log('自创武学调试模式已禁用');
    };
    
    
    // 设置自创武学名称的全局函数
    window.setCustomMartialName = function(name) {
        if (typeof name !== 'string') {
            console.error('技能名称必须是字符串');
            return;
        }
        $gameVariables.setValue(1, name);
        console.log('已设置技能名称: ' + name);
        console.log('请按确定继续创建流程');
    };
    
    // 查看技能伤害公式的全局函数
    window.checkSkillDamageFormula = function(skillId) {
        const skill = $dataSkills[skillId];
        if (!skill) {
            console.log('技能不存在: ' + skillId);
            return;
        }
        
        console.log('技能名称: ' + skill.name);
        console.log('当前伤害公式: ' + skill.damage.formula);
        
        if (skill.meta._originalDamageFormula) {
            console.log('原始伤害公式: ' + skill.meta._originalDamageFormula);
        }
        
        if (skill.meta._zzCustomMartial) {
            console.log('自创武学类型: ' + skill.meta._zzCustomMartial);
        }
    };
    
    // 恢复技能原始伤害公式的全局函数
    window.restoreSkillDamageFormula = function(skillId) {
        const skill = $dataSkills[skillId];
        if (!skill) {
            console.log('技能不存在: ' + skillId);
            return;
        }
        
        if (skill.meta._originalDamageFormula) {
            skill.damage.formula = skill.meta._originalDamageFormula;
            console.log('已恢复技能 ' + skill.name + ' 的原始伤害公式: ' + skill.meta._originalDamageFormula);
        } else {
            console.log('技能 ' + skill.name + ' 没有保存的原始伤害公式');
        }
    };
    
    // 触发自创武学特殊事件的全局函数
    window.triggerCustomMartialEvent = function() {
        // 显示第一段消息
        $gameMessage.add('\\C[3]你来到江湖已过去了两年之久了，\\C[0]');
        $gameMessage.add('\\C[3]在红尘中已见过了诸多风风雨雨。\\C[0]');
        
        // 显示第二段消息
        $gameMessage.add('\\C[14]一种别样的想法福至心头，\\C[0]');
        $gameMessage.add('\\C[14]是时候了，是时候要走出自己的一条路了。\\C[0]');
        
        // 显示第三段消息并询问选择
        $gameMessage.add('\\C[2]是否进入幻境中，挑战武林名宿，\\C[0]');
        $gameMessage.add('\\C[2]以积累前人经验完成自创武学？\\C[0]');
        
        // 设置选择选项
        $gameMessage.setChoices(['进入幻境', '暂时放弃'], 0, -1);
        $gameMessage.setChoiceCallback(n => {
            if (n === 0) {
                // 进入幻境前，检测变量007（修为）是否达到50000
                try {
                    var xiuw = Number($gameVariables.value(7) || 0);
                    if (xiuw < 50000) {
                        // 延迟一帧显示提示，避免与选择窗口关闭时机冲突
                        setTimeout(function(){
                            try { $gameMessage.add('\\C[1]修为不足50000，你的经验不足以支撑你进行武学自创。\\C[0]'); } catch(e) {}
                        }, 30);
            return;
        }
                } catch (_) {}
                // 选择进入幻境，启动连战流程
                $gameMessage.add('\\C[2]你决定进入幻境，挑战武林名宿！\\C[0]');
                setTimeout(() => {
                    if (window.ZZ_CustomMartialTrial && window.ZZ_CustomMartialTrial.start) {
                        window.ZZ_CustomMartialTrial.start();
                    }
                }, 100);
            } else {
                // 选择暂时放弃（延迟一帧再提示）
                setTimeout(function(){
                    try {
                        $gameMessage.add('\\C[1]你暂时放弃了这次机会，\\C[0]');
                        $gameMessage.add('\\C[1]或许下次会有更好的时机。\\C[0]');
                    } catch (e) { /* ignore */ }
                }, 30);
            }
        });
        
        console.log('自创武学特殊事件已触发');
    };
    
    // 纯脚本技能事件已迁移至独立插件：ZZ_SkillCommontEvent.js
    // 这里仅保留命名空间占位，避免旧版本引用报错
    window.ZZ_SkillScripts = window.ZZ_SkillScripts || {};

})();

/* ============================================================================
 * Public Event API only (Note-tag trigger removed by user request)
 * ============================================================================ */
(function() {
    'use strict';

    // 保留全局别名，方便在“公共事件 -> 脚本”中调用：createCustomMartial();
    if (typeof window.createCustomMartial !== 'function') {
        window.createCustomMartial = function() {
            if (window.ZZ_CustomMartial && ZZ_CustomMartial.startCreation) {
                ZZ_CustomMartial.startCreation();
            } else {
                console.warn('[ZZ_MyDefinedSkillLogic] ZZ_CustomMartial.startCreation not found.');
            }
        };
    }
})();

/* ============================================================================
 * Cooldown Guard (migrated from ZZ_CooldownGuard.js)
 * 清理无效技能冷却并在结算时跳过缺失技能（YEP_X_SkillCooldowns 兼容）
 * ============================================================================ */
(function() {
    'use strict';

    function isValidSkillId(id) {
        if (!id || isNaN(id)) return false;
        return !!($dataSkills && $dataSkills[id]);
    }

    function cleanCooldownContainer(container) {
        if (!container || typeof container !== 'object') return;
        Object.keys(container).forEach(function(key) {
            var id = Number(key);
            if (!isValidSkillId(id)) delete container[key];
        });
    }

    Game_BattlerBase.prototype.cleanInvalidCooldowns = function() {
        try {
            cleanCooldownContainer(this._skillCooldowns);
            cleanCooldownContainer(this._globalCooldowns);
            cleanCooldownContainer(this._cooldownTurns);
        } catch (e) {
            // ignore
        }
    };

    // 新架构：插件加载时自动初始化和修复
    setTimeout(function() {
        if (window.ZZ_CustomMartialTrial) {
            // 初始化新架构
            window.ZZ_CustomMartialTrial.init();
            
            // 检测并修复可能的旧存档问题
            if ($gameSwitches && $gameSwitches.value(1226)) {
                console.log('检测到可能的旧存档试炼状态异常，自动修复...');
                window.ZZ_CustomMartialTrial.emergencyRestore();
            }
        }
    }, 1000);

    // 添加全局修复函数供玩家手动调用
    window.fixMartialTrialBug = function() {
        if (window.ZZ_CustomMartialTrial) {
            window.ZZ_CustomMartialTrial.emergencyRestore();
            console.log('自创武学试炼bug修复完成！请重新进行战斗测试。');
            if ($gameMessage && $gameMessage.add) {
                $gameMessage.add('\\C[3]自创武学试炼bug修复完成！\\C[0]');
            }
        }
    };

    // 添加恢复试炼的全局函数
    window.resumeMartialTrial = function() {
        if (window.ZZ_CustomMartialTrial) {
            window.ZZ_CustomMartialTrial.resume();
        } else {
            console.log('自创武学试炼系统未找到');
        }
    };

    // 添加调试函数
    window.debugMartialTrial = function() {
        if (window.ZZ_CustomMartialTrial) {
            window.ZZ_CustomMartialTrial.debugStatus();
        } else {
            console.log('自创武学试炼系统未找到');
        }
    };


    // 幻境挑战连战流程（开关1226；敌群175->179->499->418；胜全程得物品929）
    window.ZZ_CustomMartialTrial = {
        _troopSequence: [175, 179, 499, 418],
        _rewardItemId: 929,
        _switchId: 1226,
        _index: 0,
        _running: false,
        
        // 新架构初始化
        init: function() {
            this._resetTrialData();
            console.log('ZZ_CustomMartialTrial: 新架构已初始化');
        },
        
        // 新架构：独立的战斗状态管理，避免全局污染
        _trialData: {
            active: false,
            currentBattle: 0,
            completed: false,
            failed: false,
            rewardGiven: false
        },
        
        // 重置试炼数据
        _resetTrialData: function() {
            this._trialData = {
                active: false,
                currentBattle: 0,
                completed: false,
                failed: false,
                rewardGiven: false
            };
            this._running = false;
            this._index = 0;
        },
        
        // 新架构：应急恢复函数
        emergencyRestore: function() {
            console.log('ZZ_CustomMartialTrial: 新架构执行应急恢复');
            
            // 重置所有状态
            this._resetTrialData();
            $gameSwitches.setValue(this._switchId, false);
            $gameVariables.setValue(103, 0);
            
            // 清理可能的回调污染
            if (BattleManager._eventCallback) {
                BattleManager._eventCallback = null;
            }
            
            // 新架构不需要恢复BattleManager方法，因为从未重写
            console.log('ZZ_CustomMartialTrial: 新架构应急恢复完成');
        },
        
        // 调试函数：检查当前状态
        debugStatus: function() {
            console.log('=== ZZ_CustomMartialTrial 状态调试 ===');
            console.log('_running:', this._running);
            console.log('_index:', this._index);
            console.log('_trialData:', JSON.stringify(this._trialData));
            console.log('开关1226:', $gameSwitches.value(this._switchId));
            console.log('变量103（进度）:', $gameVariables.value(103));
            console.log('当前场景:', SceneManager._scene ? SceneManager._scene.constructor.name : 'null');
            console.log('是否在战斗:', $gameParty.inBattle());
            console.log('消息窗口忙碌:', $gameMessage.isBusy());
            console.log('BattleManager回调:', BattleManager._eventCallback ? 'exists' : 'null');
            console.log('=====================================');
        },

        // 修复旧存档的便捷函数
        fixOldSave: function() {
            console.log('ZZ_CustomMartialTrial: 开始修复旧存档问题');
            
            // 强制清理试炼状态
            this.emergencyRestore();
            
            // 清理可能的开关状态
            $gameSwitches.setValue(1226, false);
            
            // 清理可能的变量状态
            console.log('ZZ_CustomMartialTrial: 旧存档修复完成');
            
            // 提示用户
            if ($gameMessage && $gameMessage.add) {
                $gameMessage.add('\\C[2]自创武学试炼状态已修复！\\C[0]');
            }
        },

        // 安全清理：清除可能残留的强制行动/主体/行动队列，兼容 YEP/BEC/CTB
        _clearForcedActionState: function() {
            try {
                if (!BattleManager) return;
                
                // 添加清理间隔控制，避免过度频繁清理导致事件页触发异常
                var now = Date.now();
                if (this._lastClearTime && (now - this._lastClearTime) < 200) {
                    return; // 200ms内不重复清理，防止回合计数混乱
                }
                this._lastClearTime = now;
                
                // 主体与强制主体
                try { BattleManager._actionForcedBattler = null; } catch(_) {}
                try { BattleManager._subject = null; } catch(_) {}
                // 当前行动与行动队列
                try { BattleManager._action = null; } catch(_) {}
                // 注释掉可能导致回合计数问题的清理，避免事件页触发频率异常
                // try { if (Array.isArray(BattleManager._actionBattlers)) BattleManager._actionBattlers.length = 0; } catch(_) {}
                // YEP 强制行动队列
                try { if (Array.isArray(BattleManager.forceActionQueue)) BattleManager.forceActionQueue.length = 0; } catch(_) {}
                // YEP BEC 可能的临时队列
                try { if (Array.isArray(BattleManager._bypassForcedSelection)) BattleManager._bypassForcedSelection.length = 0; } catch(_) {}
            } catch (e) { /* ignore */ }
        },

        // 紧急地图恢复：检测并修复地图数据丢失问题
        _emergencyMapRecovery: function() {
            try {
                console.log('ZZ_CustomMartialTrial: 执行紧急地图恢复');
                
                // 强制清理所有战斗相关状态
                this._clearForcedActionState();
                
                // 强制刷新地图和玩家
                if ($gameMap && $gameMap.refresh) {
                    $gameMap.refresh();
                }
                if ($gamePlayer && $gamePlayer.refresh) {
                    $gamePlayer.refresh();
                }
                
                // 强制刷新所有地图事件
                if ($gameMap && $gameMap._events) {
                    for (var i = 0; i < $gameMap._events.length; i++) {
                        if ($gameMap._events[i] && $gameMap._events[i].refresh) {
                            $gameMap._events[i].refresh();
                        }
                    }
                }
                
                // 强制刷新所有地图精灵
                if (SceneManager._scene && SceneManager._scene._spriteset && SceneManager._scene._spriteset._characterSprites) {
                    for (var i = 0; i < SceneManager._scene._spriteset._characterSprites.length; i++) {
                        if (SceneManager._scene._spriteset._characterSprites[i] && SceneManager._scene._spriteset._characterSprites[i].refresh) {
                            SceneManager._scene._spriteset._characterSprites[i].refresh();
                        }
                    }
                }
                
                console.log('ZZ_CustomMartialTrial: 紧急地图恢复完成');
            } catch (e) {
                console.error('ZZ_CustomMartialTrial: 紧急地图恢复失败:', e);
            }
        },

        // 等待回到地图并且地图空闲（强化版：防止地图数据丢失）
        _waitForMapIdle: function(callback) {
            var tries = 0, max = 200; // 最长 ~3.2 秒（200 * 16ms）
            var forceTimeout = 1500; // 强制超时 1.5 秒
            var startTime = Date.now();
            
            (function loop(){
                tries++;
                var currentTime = Date.now();
                var elapsed = currentTime - startTime;
                
                // 强制超时检查
                if (elapsed >= forceTimeout) {
                    console.log('ZZ_CustomMartialTrial: 强制超时，继续执行');
                    // 强制清理并确保地图状态正常
                    try { 
                        if ($gameMessage && $gameMessage.clear) $gameMessage.clear(); 
                        if ($gameMap && $gameMap.refresh) $gameMap.refresh();
                        if ($gamePlayer && $gamePlayer.refresh) $gamePlayer.refresh();
                    } catch(_) {}
                    setTimeout(function(){ try { callback && callback(); } catch(e) { console.error(e); } }, 50);
                    return;
                }
                
                var onMap = SceneManager._scene && SceneManager._scene instanceof Scene_Map;
                var sceneChanging = !!(SceneManager.isSceneChanging && SceneManager.isSceneChanging());
                
                // 检查地图数据完整性
                var mapValid = onMap && $gameMap && $gamePlayer && $gameMap._events;
                var mapDataIntact = mapValid && $gameMap._events.length > 0;
                
                // 如果地图数据丢失，尝试恢复
                if (onMap && !mapDataIntact && tries > 10) {
                    console.log('ZZ_CustomMartialTrial: 检测到地图数据异常，尝试恢复');
                    try {
                        self._emergencyMapRecovery();
                    } catch(e) { console.error('地图恢复失败:', e); }
                }
                
                // 更宽松的条件：只要在地图上且场景不切换就继续
                var isReady = onMap && !sceneChanging;
                
                // 如果其他条件不满足但已经等待较长时间，也继续执行
                if (isReady || (tries > 30 && onMap)) {
                    try { 
                        if ($gameMessage && $gameMessage.clear) $gameMessage.clear(); 
                        // 确保地图数据完整
                        if ($gameMap && $gameMap.refresh) $gameMap.refresh();
                    } catch(_) {}
                    setTimeout(function(){ try { callback && callback(); } catch(e) { console.error(e); } }, 50);
                    return;
                }
                
                if (tries < max) {
                    setTimeout(loop, 16);
                } else {
                    // 超时也继续，避免永久阻塞
                    console.log('ZZ_CustomMartialTrial: 等待超时，强制继续');
                    try { 
                        if ($gameMessage && $gameMessage.clear) $gameMessage.clear(); 
                        if ($gameMap && $gameMap.refresh) $gameMap.refresh();
                    } catch(_) {}
                    setTimeout(function(){ try { callback && callback(); } catch(e) { console.error(e); } }, 50);
                }
            })();
        },

        start: function() {
            if (this._running || this._trialData.active) {
                console.log('ZZ_CustomMartialTrial: 试炼已在进行中，跳过启动');
                return;
            }
            
            // 重置所有状态
            this._resetTrialData();
            this._trialData.active = true;
            this._running = true;
            this._index = 0;
            $gameSwitches.setValue(this._switchId, true);
            
            console.log('ZZ_CustomMartialTrial: 新架构试炼启动');
            
            // 临时替换战斗BGM
            try {
                this._savedBattleBgm = $gameSystem && $gameSystem.battleBgm ? $gameSystem.battleBgm() : null;
                var base = ($dataSystem && $dataSystem.battleBgm) || { volume: 90, pitch: 100, pan: 0 };
                var customBgm = { name: 'ZZ_BGM_zichuang_huashanglunjian', volume: base.volume, pitch: base.pitch, pan: base.pan };
                if ($gameSystem && $gameSystem.setBattleBgm) $gameSystem.setBattleBgm(customBgm);
            } catch (e) { /* ignore */ }
            
            this._showIntroAndNext();
        },

        _showIntroAndNext: function() {
            $gameMessage.add('\\C[2]幻境之门开启，你将依次挑战武林名宿。\\C[0]');
            setTimeout(() => this._nextBattle(), 100);
        },

        _nextBattle: function() {
            console.log('ZZ_CustomMartialTrial: _nextBattle 被调用，当前索引:', this._index);
            
            if (this._index >= this._troopSequence.length) {
                console.log('ZZ_CustomMartialTrial: 所有战斗完成，调用 _onAllWin');
                this._trialData.completed = true;
                this._onAllWin();
                return;
            }
            
            var troopId = this._troopSequence[this._index];
            this._trialData.currentBattle = this._index;
            console.log('ZZ_CustomMartialTrial: 准备开始战斗，敌群ID:', troopId, '战斗序号:', this._trialData.currentBattle);
            
            // 新架构：使用简洁的战斗启动
            this._startBattleNew(troopId);
        },

        // 完全模仿正常战斗的方式
        _startBattleNew: function(troopId) {
            var self = this;
            console.log('ZZ_CustomMartialTrial: 模仿正常战斗启动，敌群ID:', troopId);
            
            // 检查基本条件
            if (!$dataTroops[troopId]) {
                console.error('ZZ_CustomMartialTrial: 敌群不存在:', troopId);
                this._handleDefeat();
                return;
            }
            
            // 确保不在战斗中且在地图场景
            if ($gameParty.inBattle()) {
                console.log('ZZ_CustomMartialTrial: 当前已在战斗中，等待...');
                setTimeout(function() {
                    self._startBattleNew(troopId);
                }, 500);
                return;
            }
            
            // 确保在地图场景
            if (!(SceneManager._scene && SceneManager._scene instanceof Scene_Map)) {
                console.log('ZZ_CustomMartialTrial: 不在地图场景，等待...');
                setTimeout(function() {
                    self._startBattleNew(troopId);
                }, 500);
                return;
            }
            
            // 确保消息窗口不忙碌
            if ($gameMessage.isBusy()) {
                console.log('ZZ_CustomMartialTrial: 消息窗口忙碌，等待...');
                setTimeout(function() {
                    self._startBattleNew(troopId);
                }, 200);
                return;
            }
            
            try {
                console.log('ZZ_CustomMartialTrial: 开始设置战斗...');
                
                // 完全模仿事件命令301的战斗处理方式
                BattleManager.setup(troopId, false, true);  // 不可逃跑，可以失败
                
                // 设置事件回调（模仿事件命令的方式）
                BattleManager.setEventCallback(function(result) {
                    console.log('ZZ_CustomMartialTrial: 模仿正常战斗结束，结果:', result);
                    
                    // 清理回调
                    BattleManager._eventCallback = null;
                    
                    // 根据结果处理（模仿事件命令的分支处理）
                    if (result === 0) {
                        // 胜利
                        self._handleVictory();
                    } else if (result === 1) {
                        // 逃跑（虽然设置为不可逃跑，但以防万一）
                        self._handleEscape();
                    } else if (result === 2) {
                        // 失败
                        self._handleDefeat();
                    }
                });
                
                // 模仿随机遇敌的遇敌计数设置
                $gamePlayer.makeEncounterCount();
                
                // 推入战斗场景（与正常战斗完全相同）
                SceneManager.push(Scene_Battle);
                
                console.log('ZZ_CustomMartialTrial: 模仿正常战斗已启动');
                
            } catch (e) {
                console.error('ZZ_CustomMartialTrial: 战斗启动失败:', e);
                this._handleDefeat();
            }
        },


        // 最简化方案：不清理奖励，让玩家享受连战奖励
        _cleanupBattleRewards: function() {
            // 简化方案：不进行复杂的奖励清理，避免bug
            // 连战过程中的奖励就让玩家获得，最终再给额外奖励
            console.log('ZZ_CustomMartialTrial: 简化方案 - 保留战斗奖励');
        },

        // 战斗胜利处理：询问玩家是否继续
        _handleVictory: function() {
            console.log('ZZ_CustomMartialTrial: 处理战斗胜利');
            this._index++;
            this._trialData.currentBattle++;
            
            if (this._index >= this._troopSequence.length) {
                // 所有战斗完成
                this._trialData.completed = true;
                this._onAllWin();
            } else {
                // 还有下一场战斗，询问玩家是否继续
                this._askPlayerToContinue();
            }
        },
        
        // 询问玩家是否继续下一场战斗
        _askPlayerToContinue: function() {
            var self = this;
            var nextBattleIndex = this._index;
            var totalBattles = this._troopSequence.length;
            
            // 显示当前进度
            $gameMessage.add('\\C[3]第' + nextBattleIndex + '场战斗胜利！\\C[0]');
            $gameMessage.add('\\C[2]还剩' + (totalBattles - nextBattleIndex) + '场战斗。\\C[0]');
            
            // 询问是否继续
            $gameMessage.add('\\C[14]是否继续挑战下一位武林名宿？\\C[0]');
            
            // 设置选择选项
            $gameMessage.setChoices(['继续挑战', '暂时休息'], 0, -1);
            $gameMessage.setChoiceCallback(function(choice) {
                if (choice === 0) {
                    // 选择继续挑战
                    $gameMessage.add('\\C[2]勇气可嘉！准备迎接下一场挑战！\\C[0]');
                    
                    // 等待消息处理完毕再启动战斗
                    self._waitForMessageClear(function() {
                        self._nextBattle();
                    });
                } else {
                    // 选择暂时休息
                    $gameMessage.add('\\C[1]你选择暂时休息，幻境之门缓缓关闭……\\C[0]');
                    $gameMessage.add('\\C[1]你的挑战进度已保存，下次可以继续。\\C[0]');
                    
                    // 等待消息处理完毕再暂停
                    self._waitForMessageClear(function() {
                        self._onPause();
                    });
                }
            });
        },

        _handleDefeat: function() {
            console.log('ZZ_CustomMartialTrial: 新架构处理失败');
            this._trialData.failed = true;
            this._onFail();
        },

        _handleEscape: function() {
            console.log('ZZ_CustomMartialTrial: 新架构处理逃跑');
            this._trialData.failed = true;
            this._onFail();
        },

        // 等待消息窗口清除后执行回调
        _waitForMessageClear: function(callback) {
            var checkCount = 0;
            var maxChecks = 100; // 最多等待10秒
            
            function checkMessageClear() {
                checkCount++;
                
                // 检查消息窗口是否清除
                var messageClear = !$gameMessage.isBusy();
                var choiceClear = !$gameMessage.isChoice();
                
                if (messageClear && choiceClear) {
                    console.log('ZZ_CustomMartialTrial: 消息窗口已清除，执行回调');
                    setTimeout(function() {
                        try {
                            callback && callback();
                        } catch (e) {
                            console.error('ZZ_CustomMartialTrial: 回调执行失败:', e);
                        }
                    }, 100);
                    return;
                }
                
                // 继续等待
                if (checkCount < maxChecks) {
                    setTimeout(checkMessageClear, 100);
                } else {
                    console.log('ZZ_CustomMartialTrial: 等待消息清除超时，强制执行回调');
                    try {
                        callback && callback();
                    } catch (e) {
                        console.error('ZZ_CustomMartialTrial: 强制回调执行失败:', e);
                    }
                }
            }
            
            // 开始检查
            setTimeout(checkMessageClear, 200);
        },

        // 新架构移除了旧的复杂战斗流程

        // 新架构：统一的连战结束清理函数
        _cleanupTrial: function() {
            console.log('ZZ_CustomMartialTrial: 新架构开始清理连战状态');
            
            // 清理开关和状态
            $gameSwitches.setValue(this._switchId, false);
            $gameVariables.setValue(103, 0);  // 清理保存的进度
            
            // 重置所有状态数据
            this._resetTrialData();
            
            // 恢复原战斗BGM
            try {
                if (this._savedBattleBgm && $gameSystem && $gameSystem.setBattleBgm) {
                    $gameSystem.setBattleBgm(this._savedBattleBgm);
                }
                this._savedBattleBgm = null;
            } catch (e) { /* ignore */ }
            
            // 清理可能的状态记录
            this._preTrialState = null;
            
            console.log('ZZ_CustomMartialTrial: 新架构连战状态清理完成');
        },

        // 暂停连战流程（用户选择休息）
        _onPause: function() {
            console.log('ZZ_CustomMartialTrial: 玩家选择暂停，当前进度:', this._index, '/', this._troopSequence.length);
            
            // 保存进度到变量，不完全清理状态
            $gameVariables.setValue(103, this._index);  // 保存当前进度
            $gameSwitches.setValue(this._switchId, false);  // 关闭试炼开关
            this._trialData.active = false;
            this._running = false;
            
            // 恢复BGM但保留其他状态
            try {
                if (this._savedBattleBgm && $gameSystem && $gameSystem.setBattleBgm) {
                    $gameSystem.setBattleBgm(this._savedBattleBgm);
                }
            } catch (e) { /* ignore */ }
            
            console.log('ZZ_CustomMartialTrial: 试炼已暂停，进度已保存');
        },
        
        // 恢复试炼（从暂停处继续）
        resume: function() {
            var savedProgress = $gameVariables.value(103);
            if (savedProgress > 0 && savedProgress < this._troopSequence.length) {
                console.log('ZZ_CustomMartialTrial: 恢复试炼，从第', savedProgress + 1, '场战斗开始');
                
                this._index = savedProgress;
                this._trialData.active = true;
                this._running = true;
                this._trialData.currentBattle = savedProgress;
                $gameSwitches.setValue(this._switchId, true);
                
                // 询问是否继续
                $gameMessage.add('\\C[2]欢迎回到幻境挑战！\\C[0]');
                $gameMessage.add('\\C[3]你上次挑战到第' + (savedProgress + 1) + '场，\\C[0]');
                $gameMessage.add('\\C[3]还剩' + (this._troopSequence.length - savedProgress) + '场战斗。\\C[0]');
                
                this._askPlayerToContinue();
            } else {
                $gameMessage.add('\\C[1]没有找到有效的挑战进度。\\C[0]');
            }
        },

        _onFail: function() {
            $gameMessage.add('\\C[1]你在幻境中败下阵来，幻境之门缓缓关闭……\\C[0]');
            this._cleanupTrial();
        },

        _onAllWin: function() {
            console.log('ZZ_CustomMartialTrial: 新架构所有战斗完成，发放最终奖励');
            
            // 防止重复发放奖励
            if (this._trialData.rewardGiven) {
                console.log('ZZ_CustomMartialTrial: 奖励已发放，跳过');
                this._cleanupTrial();
                return;
            }
            
            this._trialData.rewardGiven = true;
            console.log('ZZ_CustomMartialTrial: 奖励物品ID:', this._rewardItemId);
            
            // 等待消息清除后显示最终奖励
            var self = this;
            this._waitForMessageClear(function() {
                // 显示完成信息
                $gameMessage.add('\\C[3]🎉 恭喜！你成功通关了所有幻境考验！\\C[0]');
                $gameMessage.add('\\C[2]你在与武林名宿的切磋中获得了宝贵的经验，\\C[0]');
                $gameMessage.add('\\C[2]这些经验将帮助你创造属于自己的武学！\\C[0]');
                
                // 发放最终奖励
                var item = $dataItems[self._rewardItemId];
                console.log('ZZ_CustomMartialTrial: 物品对象:', item);
                
                if (item) {
                    console.log('ZZ_CustomMartialTrial: 物品名称:', item.name);
                    
                    // 确保只发放一个物品
                    $gameParty.gainItem(item, 1);
                    
                    // 显示奖励获得信息
                    $gameMessage.add('\\C[14]✨ 你获得了最终奖励：' + item.name + ' ✨\\C[0]');
                    $gameMessage.add('\\C[2]这是对你勇气和实力的认可！\\C[0]');
                    
                    console.log('ZZ_CustomMartialTrial: 新架构最终奖励已发放:', item.name);
                    
                    // 验证物品数量
                    var currentCount = $gameParty.numItems(item);
                    console.log('ZZ_CustomMartialTrial: 当前物品数量:', currentCount);
                } else {
                    $gameMessage.add('\\C[1]但奖励物品不存在，请联系管理员。\\C[0]');
                    console.log('ZZ_CustomMartialTrial: 奖励物品ID', self._rewardItemId, '不存在');
                }
                
                // 等待奖励消息显示完毕后清理
                self._waitForMessageClear(function() {
                    self._cleanupTrial();
                });
            });
        }
    };

    // 读档/开档后清理
    var _DataManager_createGameObjects_cg = DataManager.createGameObjects;
    DataManager.createGameObjects = function() {
        _DataManager_createGameObjects_cg.call(this);
        try {
            if ($gameParty && $gameParty.members) {
                $gameParty.members().forEach(function(actor) {
                    if (actor && actor.cleanInvalidCooldowns) actor.cleanInvalidCooldowns();
                });
            }
            
            // 关键修复：新游戏/读档时确保试炼状态正常
            if (window.ZZ_CustomMartialTrial) {
                console.log('游戏对象创建：确保试炼状态正常');
                window.ZZ_CustomMartialTrial.emergencyRestore();
            }
        } catch (e) {
            // ignore
        }
    };

    // 战后冷却结算：前后各清理一次
    // 安全版：覆盖以避免访问缺失技能
    Game_BattlerBase.prototype.endBattleCooldowns = function() {
        if (this.cleanInvalidCooldowns) this.cleanInvalidCooldowns();
        if (this.resetCooldownTickRates) this.resetCooldownTickRates();
        var turns = this._cooldownTurns || {};
        for (var skillId in turns) {
            if (!turns.hasOwnProperty(skillId)) continue;
            var idNum = Number(skillId);
            if ($dataSkills && $dataSkills[idNum] && typeof $dataSkills[idNum].afterBattleCooldown === 'number') {
                turns[skillId] += $dataSkills[idNum].afterBattleCooldown;
            } else {
                // 无效技能，直接清理
                delete turns[skillId];
            }
        }
        if (this.cleanInvalidCooldowns) this.cleanInvalidCooldowns();
    };
})();

/* ============================================================================
 * 技能名称修改系统
 * 提供完整的技能名称动态修改功能
 * ============================================================================ */
(function() {
    'use strict';

    // 技能名称修改系统命名空间
    const ZZ_SkillNameManager = {
        // 原始名称缓存，用于恢复
        _originalNames: {},
        
        // 初始化系统
        init: function() {
            this.debugLog('技能名称修改系统已初始化');
        },
        
        // 调试日志
        debugLog: function(message) {
            if (typeof console !== 'undefined' && console.log) {
                console.log('[ZZ_SkillNameManager] ' + message);
            }
        },
        
        // 修改技能名称的通用函数
        modifySkillName: function(skillId, newName) {
            if (!$dataSkills[skillId]) {
                this.debugLog('警告: 技能ID ' + skillId + ' 不存在');
                return false;
            }
            
            // 保存原始名称（如果还没有保存）
            if (!this._originalNames[skillId]) {
                this._originalNames[skillId] = $dataSkills[skillId].name;
            }
            
            var oldName = $dataSkills[skillId].name;
            $dataSkills[skillId].name = newName;
            
            this.debugLog('技能名称已修改: ' + oldName + ' → ' + newName);
            return true;
        },
        
        // 批量修改技能名称
        batchModifySkillNames: function(modifications) {
            var results = [];
            for (var i = 0; i < modifications.length; i++) {
                var mod = modifications[i];
                var success = this.modifySkillName(mod.id, mod.name);
                results.push({
                    id: mod.id,
                    oldName: this._originalNames[mod.id] || $dataSkills[mod.id].name,
                    newName: mod.name,
                    success: success
                });
            }
            return results;
        },
        
        // 根据角色名称修改技能名称
        modifySkillNameByActor: function(skillId, actorId) {
            if (!$gameActors.actor(actorId)) {
                this.debugLog('警告: 角色ID ' + actorId + ' 不存在');
                return false;
            }
            
            var actorName = $gameActors.actor(actorId).name();
            return this.modifySkillName(skillId, actorName);
        },
        
        // 恢复技能原始名称
        restoreSkillName: function(skillId) {
            if (!this._originalNames[skillId]) {
                this.debugLog('警告: 技能ID ' + skillId + ' 没有保存原始名称');
                return false;
            }
            
            return this.modifySkillName(skillId, this._originalNames[skillId]);
        },
        
        // 获取技能原始名称
        getOriginalSkillName: function(skillId) {
            return this._originalNames[skillId] || $dataSkills[skillId].name;
        },
        
        // 获取当前技能名称
        getCurrentSkillName: function(skillId) {
            return $dataSkills[skillId] ? $dataSkills[skillId].name : null;
        },
        
        // 检查技能名称是否被修改过
        isSkillNameModified: function(skillId) {
            return this._originalNames[skillId] && 
                   this._originalNames[skillId] !== $dataSkills[skillId].name;
        },
        
        // 根据条件动态修改技能名称
        conditionalModifySkillName: function(skillId, condition, trueName, falseName) {
            var newName = condition ? trueName : falseName;
            return this.modifySkillName(skillId, newName);
        },
        
        // 根据角色等级修改技能名称
        modifySkillNameByLevel: function(skillId, actorId, levelThreshold, highLevelName, lowLevelName) {
            if (!$gameActors.actor(actorId)) {
                this.debugLog('警告: 角色ID ' + actorId + ' 不存在');
                return false;
            }
            
            var actor = $gameActors.actor(actorId);
            var isHighLevel = actor.level >= levelThreshold;
            var newName = isHighLevel ? highLevelName : lowLevelName;
            
            return this.modifySkillName(skillId, newName);
        },
        
        // 根据变量值修改技能名称
        modifySkillNameByVariable: function(skillId, variableId, threshold, highValueName, lowValueName) {
            var value = $gameVariables.value(variableId);
            var isHighValue = value >= threshold;
            var newName = isHighValue ? highValueName : lowValueName;
            
            return this.modifySkillName(skillId, newName);
        },
        
        // 清除所有名称修改记录
        clearModifications: function() {
            this._originalNames = {};
            this.debugLog('所有技能名称修改记录已清除');
        },
        
        // 导出修改记录
        exportModifications: function() {
            return JSON.stringify(this._originalNames);
        },
        
        // 导入修改记录
        importModifications: function(data) {
            try {
                this._originalNames = JSON.parse(data);
                this.debugLog('技能名称修改记录已导入');
                return true;
            } catch (e) {
                this.debugLog('导入失败: ' + e.message);
                return false;
            }
        }
    };

    // 全局函数接口（保持向后兼容）
    window.modifySkillName = function(skillId, newName) {
        return ZZ_SkillNameManager.modifySkillName(skillId, newName);
    };

    window.batchModifySkillNames = function(modifications) {
        return ZZ_SkillNameManager.batchModifySkillNames(modifications);
    };

    window.modifySkillNameByActor = function(skillId, actorId) {
        return ZZ_SkillNameManager.modifySkillNameByActor(skillId, actorId);
    };

    window.restoreSkillName = function(skillId, originalName) {
        if (originalName) {
            return ZZ_SkillNameManager.modifySkillName(skillId, originalName);
        } else {
            return ZZ_SkillNameManager.restoreSkillName(skillId);
        }
    };

    // 保持原有的customSkillNames函数
    window.customSkillNames = function(id) {
        var a = $gameActors.actor(40).name();
        return ZZ_SkillNameManager.modifySkillName(id, a);
    };

    // 将系统添加到全局命名空间
    window.ZZ_SkillNameManager = ZZ_SkillNameManager;

    // 初始化系统
    ZZ_SkillNameManager.init();

})();

/* ============================================================================
 * 自创技能本地变量系统
 * 用于存储自创武学的临时信息
 * ============================================================================ */
(function() {
    'use strict';

    // 自创技能本地变量系统
    window.ZZ_CustomMartialVars = {
        // 当前技能信息
        currentSkill: {
            animationId: 1012,
            name: '自创武学',
            type: 'unarmed'
        },
        
        // 设置当前技能信息
        setCurrentSkill: function(animationId, name, type) {
            this.currentSkill.animationId = animationId || 1012;
            this.currentSkill.name = name || '自创武学';
            this.currentSkill.type = type || 'unarmed';
        },
        
        // 获取当前技能信息
        getCurrentSkill: function() {
            return this.currentSkill;
        },
        
        // 获取动画ID
        getAnimationId: function() {
            return this.currentSkill.animationId;
        },
        
        // 获取技能名称
        getSkillName: function() {
            return this.currentSkill.name;
        },
        
        // 获取技能类型
        getSkillType: function() {
            return this.currentSkill.type;
        },
        
        // 重置技能信息
        reset: function() {
            this.currentSkill = {
                animationId: 1012,
                name: '自创武学',
                type: 'unarmed'
            };
        }
    };

})();
