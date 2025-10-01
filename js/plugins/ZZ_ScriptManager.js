/*:
 * @plugindesc Script Manager v1.0
 * @author 你的名字
 * @help 脚本管理器插件
 * 
 * 用于管理长脚本，解决公共事件脚本框长度限制问题
 * 
 * 使用方法：
 * 
 * 技能升级（支持颜色显示）：
 * ScriptManager.skillUpgrade({
 *   actorId: 1,           // 角色ID（可选，不提供时从变量62读取，变量62为空时使用默认值1）
 *   skillStartId: 674,    // 技能初始ID
 *   skillMaxId: 678,      // 技能最高ID
 *   costVariable: 5,      // 消耗变量ID
 *   costAmount: 5000000   // 每次升级消耗
 * });
 * 
 * 注意：需要先学习初始技能才能进行升级，不会自动学习初始技能
 * 
 * 技能颜色支持：
 * - 在技能备注中添加 <ici:颜色ID> 标签
 * - 颜色对应关系：
 *   <ici:1> - 一般品质（白色）→ \c[0]
 *   <ici:2> - 平庸品质（绿色）→ \c[3]
 *   <ici:3> - 精良品质（蓝色）→ \c[23]
 *   <ici:4> - 卓越品质（紫色）→ \c[13]
 *   <ici:5> - 专属物品（粉色）→ \c[5]
 *   <ici:6> - 传说品质（橙色）→ \c[20]
 *   <ici:7> - 神秘品质（红色）→ \c[10]
 *   <ici:8> - 特殊品质（黄色）→ \c[17]
 * - 消息显示会自动使用对应的\c[n]颜色标签
 * - 技能升级时会自动显示对应颜色
 * 
 * 其他功能：
 * ScriptManager.itemProcess(params);
 * ScriptManager.safeExecute('functionName', params);
 */

// 脚本管理器主对象
window.ScriptManager = {
    // 配置参数
    config: {
        maxRetries: 3,
        timeout: 5000
    },
    
    // 缓存对象
    cache: {},
    
    // 错误处理
    error: function(message, error) {
        // 静默处理错误
    },
    
    // 日志记录
    log: function(message) {
        console.log('[ScriptManager] ' + message);
    },
    
    // 安全执行函数
    safeExecute: function(functionName, params) {
        try {
            return this[functionName](params);
        } catch (error) {
            return false;
        }
    }
};

// 技能升级脚本
ScriptManager.skillUpgrade = function(params) {
    params = params || {};
    
    // 角色ID获取逻辑：优先使用参数，其次从变量62读取，最后使用默认值1
    var actorId;
    if (params.actorId !== undefined && params.actorId !== null) {
        actorId = params.actorId;
    } else {
        // 从变量62读取角色ID
        var varActorId = $gameVariables.value(62);
        if (varActorId && varActorId > 0) {
            actorId = varActorId;
        } else {
            actorId = 1; // 默认主角
        }
    }
    
    var skillStartId = params.skillStartId || 674;
    var skillMaxId = params.skillMaxId || 678;
    var costVariable = params.costVariable || 5;
    var costAmount = params.costAmount || 5000000;
    
    // 基本参数检查
    if (actorId <= 0 || skillStartId <= 0 || skillMaxId <= 0) {
        return false;
    }
    if (skillStartId >= skillMaxId) {
        return false;
    }
    
    
    var actor = $gameActors.actor(actorId);
    if (!actor) {
        this.error('角色不存在，ID: ' + actorId);
        return false;
    }
    
    var currentExp = $gameVariables.value(costVariable);
    
    if (currentExp >= costAmount) {
        $gameVariables.setValue(costVariable, currentExp - costAmount);
        
        // 动态生成技能ID数组
        var skills = [];
        for (var i = skillStartId; i <= skillMaxId; i++) {
            skills.push(i);
        }
        
        var current = -1;
        
        // 查找当前学习的技能等级（找到最高等级）
        for (var i = skills.length - 1; i >= 0; i--) {
            if (actor.isLearnedSkill(skills[i])) {
                current = i;
                break;
            }
        }
        
        // 获取技能名称和颜色信息
        var getSkillInfo = function(skillId) {
            var skill = $dataSkills[skillId];
            if (!skill) {
                return { name: '未知技能', color: 0 };
            }
            
            var name = skill.name;
            var color = ScriptManager.utils.getSkillColor(skillId);
            
            return { name: name, color: color };
        };
        
        if (current === skills.length - 1) {
            // 已达到最高等级
            var maxSkillInfo = getSkillInfo(skills[current]);
            // 使用ici颜色映射到\c[n]颜色
            var maxTextColor = ScriptManager.utils.iciToTextColor(maxSkillInfo.color);
            var message = "\\c[" + maxTextColor + "]" + maxSkillInfo.name + "已达到最高等级！\\c[0]";
            
            
            $gameMessage.add(message);
        } else if (current >= 0) {
            // 可以升级
            var currentSkillInfo = getSkillInfo(skills[current]);
            var nextSkillInfo = getSkillInfo(skills[current + 1]);
            
            
            actor.forgetSkill(skills[current]);
            actor.learnSkill(skills[current + 1]);
            
            
            // 使用ici颜色映射到\c[n]颜色
            var currentTextColor = ScriptManager.utils.iciToTextColor(currentSkillInfo.color);
            var nextTextColor = ScriptManager.utils.iciToTextColor(nextSkillInfo.color);
            var message = "\\c[" + currentTextColor + "]" + currentSkillInfo.name + "\\c[0]升级为\\c[" + nextTextColor + "]" + nextSkillInfo.name + "\\c[0]！";
            
            
            $gameMessage.add(message);
        } else {
            // 没有学习任何等级，提示需要先学习初始技能
            var firstSkillInfo = getSkillInfo(skills[0]);
            var firstTextColor = ScriptManager.utils.iciToTextColor(firstSkillInfo.color);
            var message = "\\c[3]请先学习初始技能：\\c[" + firstTextColor + "]" + firstSkillInfo.name + "\\c[0]！";
            $gameMessage.add(message);
        }
        
        return true;
    } else {
        var needExp = costAmount - currentExp;
        $gameMessage.add("\\c[3]潜能不足，还需要" + needExp + "点潜能！\\c[0]");
        return false;
    }
};

// 物品处理脚本
ScriptManager.itemProcess = function(params) {
    params = params || {};
    var itemId = params.itemId;
    var quantity = params.quantity || 1;
    var action = params.action || 'add';
    
    if (!itemId) {
        this.error('物品ID不能为空');
        return false;
    }
    
    switch (action) {
        case 'add':
            $gameParty.gainItem($dataItems[itemId], quantity);
            $gameMessage.add(`获得物品: ${$dataItems[itemId].name} x${quantity}`);
            break;
        case 'remove':
            $gameParty.loseItem($dataItems[itemId], quantity);
            $gameMessage.add(`失去物品: ${$dataItems[itemId].name} x${quantity}`);
            break;
        case 'check':
            return $gameParty.hasItem($dataItems[itemId], quantity);
    }
    
    return true;
};

// 战斗处理脚本
ScriptManager.battleProcess = function(params) {
    params = params || {};
    var action = params.action || 'heal';
    var target = params.target || 'party';
    var amount = params.amount || 100;
    
    switch (action) {
        case 'heal':
            if (target === 'party') {
                $gameParty.allMembers().forEach(function(actor) {
                    actor.recoverAll();
                });
                $gameMessage.add('全队恢复！');
            }
            break;
        case 'damage':
            if (target === 'party') {
                $gameParty.allMembers().forEach(function(actor) {
                    actor.hp = Math.max(1, actor.hp - amount);
                });
                $gameMessage.add('全队受到伤害！');
            }
            break;
    }
    
    return true;
};

// 变量操作脚本
ScriptManager.variableProcess = function(params) {
    params = params || {};
    var variableId = params.variableId;
    var operation = params.operation || 'set';
    var value = params.value || 0;
    
    if (!variableId) {
        this.error('变量ID不能为空');
        return false;
    }
    
    var currentValue = $gameVariables.value(variableId);
    
    switch (operation) {
        case 'set':
            $gameVariables.setValue(variableId, value);
            break;
        case 'add':
            $gameVariables.setValue(variableId, currentValue + value);
            break;
        case 'subtract':
            $gameVariables.setValue(variableId, currentValue - value);
            break;
        case 'multiply':
            $gameVariables.setValue(variableId, currentValue * value);
            break;
        case 'divide':
            if (value !== 0) {
                $gameVariables.setValue(variableId, Math.floor(currentValue / value));
            }
            break;
    }
    
    return true;
};

// 消息显示脚本
ScriptManager.messageProcess = function(params) {
    params = params || {};
    var message = params.message || '默认消息';
    var color = params.color || 0;
    var wait = params.wait !== false;
    
    $gameMessage.add(`\\c[${color}]${message}\\c[0]`);
    
    if (wait) {
        $gameMessage.setBackground(0);
        $gameMessage.setPositionType(2);
    }
    
    return true;
};

    // 工具函数集合
ScriptManager.utils = {
    // 格式化消息
    formatMessage: function(text, color) {
        return `\\c[${color || 0}]${text}\\c[0]`;
    },
    
    // 获取技能颜色信息
    getSkillColor: function(skillId) {
        var skill = $dataSkills[skillId];
        if (!skill || !skill.note) {
            return 0; // 默认白色
        }
        
        var iciMatch = skill.note.match(/<ici[:\s]*(\d+)>/i);
        if (iciMatch) {
            var colorId = parseInt(iciMatch[1]);
            // 确保颜色ID在有效范围内（1-8）
            return (colorId >= 1 && colorId <= 8) ? colorId : 0;
        }
        
        return 0; // 默认白色
    },
    
    // 获取技能颜色名称
    getSkillColorName: function(skillId) {
        var colorId = this.getSkillColor(skillId);
        var colorNames = {
            1: '一般品质（白色）',
            2: '平庸品质（绿色）',
            3: '精良品质（蓝色）',
            4: '卓越品质（紫色）',
            5: '专属物品（黑色）',
            6: '传说品质（橙色）',
            7: '神秘品质（红色）',
            8: '特殊品质（黄色）'
        };
        return colorNames[colorId] || '默认颜色';
    },
    
    // 将ici颜色ID转换为\c[n]颜色ID
    iciToTextColor: function(iciId) {
        // ici标签到\c[n]标签的颜色映射
        // 根据实际游戏测试结果调整
        var colorMap = {
            1: 0,   // 一般品质 - 白色/默认
            2: 3,   // 平庸品质 - 绿色 (\c[3])
            3: 23,  // 精良品质 - 蓝色 (\c[23])
            4: 13,  // 卓越品质 - 紫色 (\c[13])
            5: 5,   // 专属物品 - 粉色
            6: 20,  // 传说品质 - 橙色 (\c[20])
            7: 10,  // 神秘品质 - 红色 (\c[10])
            8: 17   // 特殊品质 - 黄色 (\c[17])
        };
        return colorMap[iciId] || 0;
    },
    
    // 格式化技能名称（带颜色）
    formatSkillName: function(skillId) {
        var skill = $dataSkills[skillId];
        if (!skill) {
            return '\\c[0]未知技能\\c[0]';
        }
        
        var color = this.getSkillColor(skillId);
        return `\\c[${color}]${skill.name}\\c[0]`;
    },
    
    
    // 随机数生成
    random: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    
    
    // 延迟执行
    delay: function(callback, delay) {
        setTimeout(callback, delay || 0);
    },
    
    // 颜色测试功能（控制台输出）
    testColorMapping: function() {
        console.log("=== 颜色映射测试 ===");
        console.log("ici:1 → \\c[0] (白色)");
        console.log("ici:2 → \\c[3] (绿色)");
        console.log("ici:3 → \\c[23] (蓝色)");
        console.log("ici:4 → \\c[13] (紫色)");
        console.log("ici:5 → \\c[5] (粉色)");
        console.log("ici:6 → \\c[20] (橙色)");
        console.log("ici:7 → \\c[10] (红色)");
        console.log("ici:8 → \\c[17] (黄色)");
        
        // 测试实际的颜色映射
        for (var i = 1; i <= 8; i++) {
            var textColor = this.iciToTextColor(i);
            console.log("ici:" + i + " → \\c[" + textColor + "] (映射结果)");
        }
    },
    
    // 实际颜色显示测试（游戏内消息）
    testActualColors: function() {
        // 第一行：标题
        $gameMessage.add("\\c[0]实际颜色测试：\\c[0]");
        
        // 第二行：前四个颜色
        $gameMessage.add("\\c[0]\\c[0]白色(0) \\c[2]\\c[2]绿色(2) \\c[3]\\c[3]蓝色(3) \\c[4]\\c[4]紫色(4)\\c[0]");
        
        // 第三行：后四个颜色
        $gameMessage.add("\\c[5]\\c[5]粉色(5) \\c[6]\\c[6]黄色(6) \\c[7]\\c[7]黑色(7) \\c[8]\\c[8]灰色(8)\\c[0]");
        
        // 第四行：说明
        $gameMessage.add("\\c[0]请查看实际显示的颜色与预期是否一致\\c[0]");
    },
    
    // 扩展颜色测试（寻找红色和橙色）
    testExtendedColors: function() {
        // 测试更多颜色索引来找到红色和橙色
        $gameMessage.add("\\c[0]扩展颜色测试：\\c[0]");
        
        // 测试9-16范围的颜色
        $gameMessage.add("\\c[9]\\c[9]颜色9 \\c[10]\\c[10]颜色10 \\c[11]\\c[11]颜色11 \\c[12]\\c[12]颜色12\\c[0]");
        $gameMessage.add("\\c[13]\\c[13]颜色13 \\c[14]\\c[14]颜色14 \\c[15]\\c[15]颜色15 \\c[16]\\c[16]颜色16\\c[0]");
        
        // 测试17-24范围的颜色
        $gameMessage.add("\\c[17]\\c[17]颜色17 \\c[18]\\c[18]颜色18 \\c[19]\\c[19]颜色19 \\c[20]\\c[20]颜色20\\c[0]");
        $gameMessage.add("\\c[21]\\c[21]颜色21 \\c[22]\\c[22]颜色22 \\c[23]\\c[23]颜色23 \\c[24]\\c[24]颜色24\\c[0]");
        
        $gameMessage.add("\\c[0]请找出哪个是红色，哪个是橙色\\c[0]");
    },
    
};

// 插件初始化
(function() {
    'use strict';
    
    // 插件加载完成后的初始化代码
    ScriptManager.log('ScriptManager 插件已加载');
    
    // 可以在这里添加一些全局的初始化代码
    // 例如：注册全局事件监听器、设置默认配置等
    
})();
