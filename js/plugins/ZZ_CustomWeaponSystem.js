//=============================================================================
// ZZ_CustomWeaponSystem.js
//=============================================================================

/*:
 * @target MZ MV
 * @plugindesc v1.1.1 自制武器系统
 * @author ZZ
 * @url
 * @help ZZ_CustomWeaponSystem.js
 *
 * =============================================================================
 * 自制武器系统 v1.0.0
 * =============================================================================
 *
 * 这是一个支持多武器类型技能的自制武器系统插件：
 * 
 * 功能特性：
 * - 支持武器备注标签指定多种武器类型
 * - 装备该武器后可以使用指定武器类型的技能
 * - 兼容原有的单武器类型系统
 * - 支持剑、刀、棍、暗器等武器类型组合
 * - 支持装备角色限制功能
 *
 * 使用方法：
 * 
 * 1. 武器备注标签：
 * 在武器的备注中添加以下标签：
 * <MultiWeapon: 1,2,3,4>
 * 
 * 其中数字对应武器类型ID：
 * - 1: 剑
 * - 2: 刀  
 * - 3: 棍
 * - 4: 暗器
 * - 5: 工具
 * 
 * 2. 装备角色限制标签：
 * 在武器或防具的备注中添加以下标签：
 * <角色限制: 1>
 * 
 * 其中数字是角色ID，只有指定角色可以装备该装备。
 * 
 * 3. 示例：
 * 萧泪血的箱子可以这样设置：
 * <MultiWeapon: 1,2,3,4>
 * <角色限制: 1>
 * 
 * 这样装备该武器后，就可以使用剑、刀、棍、暗器四种武器类型的技能，
 * 且只有1号角色可以装备这把武器。
 *
 * 注意事项：
 * - 武器类型ID必须与系统设置中的武器类型ID一致
 * - 支持任意数量的武器类型组合
 * - 如果武器没有MultiWeapon标签，则按原有逻辑处理
 * - 插件会自动处理技能释放条件检查
 * - 角色限制功能支持武器和防具
 * - 如果装备有角色限制，只有指定角色可以装备
 *
 * 版本历史：
 * v1.1.1 - 修复防具角色限制功能，完善装备检查机制
 * v1.1.0 - 添加装备角色限制功能
 * v1.0.0 - 初始版本，支持多武器类型技能系统
 *
 * =============================================================================
 * 插件参数
 * =============================================================================
 *
 * @param EnableDebug
 * @text 启用调试模式
 * @desc 是否启用调试日志输出
 * @type boolean
 * @default false
 *
 * @param DebugPrefix
 * @text 调试前缀
 * @desc 调试日志的前缀标识
 * @type string
 * @default [ZZ_CustomWeaponSystem]
 *
 * =============================================================================
 * 结束插件参数
 * =============================================================================
 */

(function() {
    'use strict';
    
    // 插件参数
    var parameters = PluginManager.parameters('ZZ_CustomWeaponSystem');
    var enableDebug = parameters['EnableDebug'] === 'true';
    var debugPrefix = parameters['DebugPrefix'] || '[ZZ_CustomWeaponSystem]';
    
    // 调试日志函数
    function debugLog(message) {
        if (enableDebug) {
            console.log(debugPrefix + ' ' + message);
        }
    }
    
     // 插件初始化
     debugLog('插件已加载');
    
    //=============================================================================
    // 数据管理器扩展
    //=============================================================================
    
    // 处理武器备注标签的函数
    function processWeaponNotetags() {
        if (!$dataWeapons) return;
        
        debugLog('开始处理武器多武器类型标签');
        
        for (var i = 1; i < $dataWeapons.length; i++) {
            var weapon = $dataWeapons[i];
            if (!weapon || !weapon.note) continue;
            
            var notedata = weapon.note.split(/[\r\n]+/);
            weapon.multiWeaponTypes = [];
            weapon.restrictedActorId = null;
            
            for (var j = 0; j < notedata.length; j++) {
                var line = notedata[j];
                
                // 匹配 <MultiWeapon: 1,2,3,4> 格式
                var multiWeaponMatch = line.match(/<MultiWeapon:\s*([^>]+)>/i);
                if (multiWeaponMatch) {
                    var typesStr = multiWeaponMatch[1];
                    var types = typesStr.split(',').map(function(type) {
                        return parseInt(type.trim());
                    }).filter(function(type) {
                        return !isNaN(type) && type > 0;
                    });
                    weapon.multiWeaponTypes = types;
                    debugLog('武器 ' + weapon.name + ' 设置多武器类型: ' + types.join(', '));
                }
                
                // 匹配 <角色限制: 1> 格式
                var actorRestrictMatch = line.match(/<角色限制:\s*(\d+)>/i);
                if (actorRestrictMatch) {
                    weapon.restrictedActorId = parseInt(actorRestrictMatch[1]);
                    debugLog('武器 ' + weapon.name + ' 设置角色限制: ' + weapon.restrictedActorId);
                }
            }
        }
        
        debugLog('武器多武器类型标签处理完成');
    }
    
    // 处理防具备注标签的函数
    function processArmorNotetags() {
        if (!$dataArmors) return;
        
        debugLog('开始处理防具角色限制标签');
        
        for (var i = 1; i < $dataArmors.length; i++) {
            var armor = $dataArmors[i];
            if (!armor || !armor.note) continue;
            
            var notedata = armor.note.split(/[\r\n]+/);
            armor.restrictedActorId = null;
            
            for (var j = 0; j < notedata.length; j++) {
                var line = notedata[j];
                
                // 匹配 <角色限制: 1> 格式
                var actorRestrictMatch = line.match(/<角色限制:\s*(\d+)>/i);
                if (actorRestrictMatch) {
                    armor.restrictedActorId = parseInt(actorRestrictMatch[1]);
                    debugLog('防具 ' + armor.name + ' 设置角色限制: ' + armor.restrictedActorId);
                }
            }
        }
        
        debugLog('防具角色限制标签处理完成');
    }
    
    // 在数据加载完成后处理标签
    var _DataManager_onLoad = DataManager.onLoad;
    DataManager.onLoad = function(object) {
        _DataManager_onLoad.call(this, object);
        if (object === $dataWeapons) {
            processWeaponNotetags();
        } else if (object === $dataArmors) {
            processArmorNotetags();
        }
    };
    
    //=============================================================================
    // 游戏角色扩展
    //=============================================================================
    
    // 重写装备检查方法，添加角色限制检查
    var _Game_Actor_canEquip = Game_Actor.prototype.canEquip;
    Game_Actor.prototype.canEquip = function(item) {
        // 首先使用原始检查
        if (!_Game_Actor_canEquip.call(this, item)) {
            return false;
        }
        
        // 检查角色限制
        return this.checkActorRestriction(item);
    };
    
    // 重写武器检查方法，添加角色限制检查
    var _Game_Actor_canEquipWeapon = Game_Actor.prototype.canEquipWeapon;
    Game_Actor.prototype.canEquipWeapon = function(item) {
        // 首先使用原始检查
        if (!_Game_Actor_canEquipWeapon.call(this, item)) {
            return false;
        }
        
        // 检查角色限制
        return this.checkActorRestriction(item);
    };
    
    // 重写防具检查方法，添加角色限制检查
    var _Game_Actor_canEquipArmor = Game_Actor.prototype.canEquipArmor;
    Game_Actor.prototype.canEquipArmor = function(item) {
        // 首先使用原始检查
        if (!_Game_Actor_canEquipArmor.call(this, item)) {
            return false;
        }
        
        // 检查角色限制
        return this.checkActorRestriction(item);
    };
    
    // 角色限制检查的统一方法
    Game_Actor.prototype.checkActorRestriction = function(item) {
        if (item && item.restrictedActorId !== null && item.restrictedActorId !== undefined) {
            var canEquip = this.actorId() === item.restrictedActorId;
            if (!canEquip) {
                debugLog('角色 ' + this.name() + ' (ID: ' + this.actorId() + ') 无法装备 ' + item.name + ' (限制角色ID: ' + item.restrictedActorId + ')');
            }
            return canEquip;
        }
        return true;
    };
    
    // 扩展技能武器类型检查
    var _Game_Actor_isSkillWtypeOk = Game_Actor.prototype.isSkillWtypeOk;
    Game_Actor.prototype.isSkillWtypeOk = function(skill) {
        var wtypeId1 = skill.requiredWtypeId1;
        var wtypeId2 = skill.requiredWtypeId2;
        
        // 如果技能不需要特定武器类型，直接返回true
        if (wtypeId1 === 0 && wtypeId2 === 0) {
            return true;
        }
        
        // 首先检查多武器类型支持
        var multiWeaponTypes = this.getMultiWeaponTypes();
        if (multiWeaponTypes.length > 0) {
            // 检查技能需要的武器类型是否在支持的多武器类型中
            if ((wtypeId1 > 0 && multiWeaponTypes.contains(wtypeId1)) ||
                (wtypeId2 > 0 && multiWeaponTypes.contains(wtypeId2))) {
                debugLog('角色 ' + this.name() + ' 使用多武器类型技能: ' + skill.name + ' (类型: ' + wtypeId1 + ',' + wtypeId2 + ')');
                return true;
            }
        }
        
        // 如果没有多武器类型支持，使用原有逻辑
        return _Game_Actor_isSkillWtypeOk.call(this, skill);
    };
    
    // 获取角色装备的多武器类型
    Game_Actor.prototype.getMultiWeaponTypes = function() {
        var multiTypes = [];
        var weapons = this.weapons();
        
        for (var i = 0; i < weapons.length; i++) {
            var weapon = weapons[i];
            if (weapon.multiWeaponTypes && weapon.multiWeaponTypes.length > 0) {
                for (var j = 0; j < weapon.multiWeaponTypes.length; j++) {
                    var type = weapon.multiWeaponTypes[j];
                    if (!multiTypes.contains(type)) {
                        multiTypes.push(type);
                    }
                }
            }
        }
        
        return multiTypes;
    };
    
    // 检查角色是否装备了指定武器类型
    Game_Actor.prototype.isWtypeEquipped = function(wtypeId) {
        // 首先检查多武器类型
        var multiTypes = this.getMultiWeaponTypes();
        if (multiTypes.contains(wtypeId)) {
            return true;
        }
        
        // 然后检查传统武器类型
        return this.weapons().some(function(weapon) {
            return weapon.wtypeId === wtypeId;
        });
    };
    
    //=============================================================================
    // 工具函数
    //=============================================================================
    
    // 获取武器类型名称
    function getWeaponTypeName(wtypeId) {
        if ($dataSystem && $dataSystem.weaponTypes && $dataSystem.weaponTypes[wtypeId]) {
            return $dataSystem.weaponTypes[wtypeId];
        }
        return '未知类型';
    }
    
    // 获取多武器类型名称列表
    function getMultiWeaponTypeNames(multiTypes) {
        return multiTypes.map(function(type) {
            return getWeaponTypeName(type);
        }).join('、');
    }
    
    //=============================================================================
    // 战斗场景扩展
    //=============================================================================
    
    // 扩展战斗场景开始方法
    var _Scene_Battle_start = Scene_Battle.prototype.start;
    Scene_Battle.prototype.start = function() {
        _Scene_Battle_start.call(this);
        this.checkMultiWeaponEquipped();
    };
    
    // 检查多武器装备并显示提示
    Scene_Battle.prototype.checkMultiWeaponEquipped = function() {
        var actors = $gameParty.allMembers();
        var multiWeaponActors = [];
        
        for (var i = 0; i < actors.length; i++) {
            var actor = actors[i];
            var multiWeaponTypes = actor.getMultiWeaponTypes();
            
            if (multiWeaponTypes.length > 0) {
                // 获取装备的多武器类型武器名称
                var multiWeaponNames = this.getMultiWeaponNames(actor);
                if (multiWeaponNames.length > 0) {
                    multiWeaponActors.push({
                        actor: actor,
                        weaponNames: multiWeaponNames,
                        weaponTypes: multiWeaponTypes
                    });
                }
            }
        }
        
        // 如果有角色装备了多武器类型武器，显示提示
        if (multiWeaponActors.length > 0) {
            this.showMultiWeaponMessage(multiWeaponActors);
        }
    };
    
    // 获取角色的多武器类型武器名称
    Scene_Battle.prototype.getMultiWeaponNames = function(actor) {
        var weaponNames = [];
        var weapons = actor.weapons();
        
        for (var i = 0; i < weapons.length; i++) {
            var weapon = weapons[i];
            if (weapon.multiWeaponTypes && weapon.multiWeaponTypes.length > 0) {
                weaponNames.push(weapon.name);
            }
        }
        
        return weaponNames;
    };
    
    // 显示多武器提示消息
    Scene_Battle.prototype.showMultiWeaponMessage = function(multiWeaponActors) {
        for (var i = 0; i < multiWeaponActors.length; i++) {
            var data = multiWeaponActors[i];
            var actor = data.actor;
            var weaponNames = data.weaponNames;
            var weaponTypes = data.weaponTypes;
            
            // 构建武器名称列表
            var weaponNameList = weaponNames.join('、');
            
            // 构建武器类型名称列表
            var weaponTypeNames = weaponTypes.map(function(type) {
                return getWeaponTypeName(type);
            }).join('、');
            
            // 分段显示消息
            $gameMessage.add('\\C[3]' + actor.name() + '\\C[0]装备了\\C[14]' + weaponNameList + '\\C[0]');
            $gameMessage.add('\\C[2]（多类型武器）\\C[0]');
            $gameMessage.add('\\C[2]可以在战斗中使用全部武器类型的技能\\C[0]');
            
            // 如果有多个角色，添加分隔线
            if (i < multiWeaponActors.length - 1) {
                $gameMessage.add('\\C[6]━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\\C[0]');
            }
            
            debugLog('角色 ' + actor.name() + ' 装备多武器类型武器: ' + weaponNameList + ' (类型: ' + weaponTypeNames + ')');
        }
    };
    
    //=============================================================================
    // 全局函数
    //=============================================================================
    
     // 全局函数：检查武器是否支持多武器类型
     window.ZZ_CustomWeaponSystem = {
         // 检查武器是否支持多武器类型
         isMultiWeapon: function(weapon) {
             return weapon && weapon.multiWeaponTypes && weapon.multiWeaponTypes.length > 0;
         },
         
         // 获取武器的多武器类型
         getWeaponMultiTypes: function(weapon) {
             if (this.isMultiWeapon(weapon)) {
                 return weapon.multiWeaponTypes;
             }
             return [];
         },
         
         // 获取武器类型名称
         getWeaponTypeName: getWeaponTypeName,
         
         // 获取多武器类型名称列表
         getMultiWeaponTypeNames: getMultiWeaponTypeNames,
         
         // 检查角色是否可以使用指定武器类型的技能
         canUseWeaponTypeSkill: function(actor, wtypeId) {
             if (!actor) return false;
             return actor.isWtypeEquipped(wtypeId);
         },
         
         // 获取角色支持的所有武器类型
         getActorSupportedWeaponTypes: function(actor) {
             if (!actor) return [];
             return actor.getMultiWeaponTypes();
         },
         
        // 测试函数：检查所有武器的多武器类型标签
        testAllWeapons: function() {
            debugLog('=== 开始测试所有武器的多武器类型标签 ===');
            for (var i = 1; i < $dataWeapons.length; i++) {
                var weapon = $dataWeapons[i];
                if (weapon) {
                    if (weapon.multiWeaponTypes && weapon.multiWeaponTypes.length > 0) {
                        debugLog('武器 ' + weapon.name + ' 支持多武器类型: ' + weapon.multiWeaponTypes.join(', '));
                    } else {
                        debugLog('武器 ' + weapon.name + ' 不支持多武器类型');
                    }
                }
            }
            debugLog('=== 测试完成 ===');
        },
        
        // 测试函数：检查角色技能可用性
        testActorSkills: function(actorId) {
            var actor = $gameActors.actor(actorId);
            if (!actor) {
                debugLog('角色不存在: ' + actorId);
                return;
            }
            
            debugLog('=== 测试角色 ' + actor.name() + ' 的技能可用性 ===');
            var multiTypes = actor.getMultiWeaponTypes();
            debugLog('角色支持的多武器类型: ' + multiTypes.join(', '));
            
            for (var i = 1; i < $dataSkills.length; i++) {
                var skill = $dataSkills[i];
                if (skill && actor.isLearnedSkill(skill.id)) {
                    var canUse = actor.isSkillWtypeOk(skill);
                    var wtype1 = skill.requiredWtypeId1;
                    var wtype2 = skill.requiredWtypeId2;
                    debugLog('技能: ' + skill.name + ' (需要武器类型: ' + wtype1 + ',' + wtype2 + ') - 可用: ' + canUse);
                }
            }
            debugLog('=== 测试完成 ===');
        },
        
        // 手动检查多武器装备并显示提示
        checkMultiWeaponEquipped: function() {
            if (SceneManager._scene instanceof Scene_Battle) {
                SceneManager._scene.checkMultiWeaponEquipped();
            } else {
                debugLog('当前不在战斗场景中，无法显示多武器提示');
            }
        },
        
        // 获取当前队伍的多武器装备信息
        getPartyMultiWeaponInfo: function() {
            var actors = $gameParty.allMembers();
            var info = [];
            
            for (var i = 0; i < actors.length; i++) {
                var actor = actors[i];
                var multiWeaponTypes = actor.getMultiWeaponTypes();
                
                if (multiWeaponTypes.length > 0) {
                    var weapons = actor.weapons();
                    var multiWeaponNames = [];
                    
                    for (var j = 0; j < weapons.length; j++) {
                        var weapon = weapons[j];
                        if (weapon.multiWeaponTypes && weapon.multiWeaponTypes.length > 0) {
                            multiWeaponNames.push(weapon.name);
                        }
                    }
                    
                    if (multiWeaponNames.length > 0) {
                        info.push({
                            actorName: actor.name(),
                            weaponNames: multiWeaponNames,
                            weaponTypes: multiWeaponTypes
                        });
                    }
                }
            }
            
            return info;
        },
        
        // 检查装备是否有角色限制
        hasActorRestriction: function(item) {
            return item && item.restrictedActorId !== null && item.restrictedActorId !== undefined;
        },
        
        // 获取装备的角色限制ID
        getActorRestriction: function(item) {
            if (this.hasActorRestriction(item)) {
                return item.restrictedActorId;
            }
            return null;
        },
        
        // 检查角色是否可以装备指定装备
        canActorEquipItem: function(actorId, item) {
            var actor = $gameActors.actor(actorId);
            if (!actor || !item) return false;
            return actor.canEquip(item);
        },
        
        // 获取所有有角色限制的装备
        getRestrictedEquipments: function() {
            var restrictedItems = [];
            
            // 检查武器
            for (var i = 1; i < $dataWeapons.length; i++) {
                var weapon = $dataWeapons[i];
                if (weapon && this.hasActorRestriction(weapon)) {
                    restrictedItems.push({
                        type: 'weapon',
                        item: weapon,
                        restrictedActorId: weapon.restrictedActorId
                    });
                }
            }
            
            // 检查防具
            for (var i = 1; i < $dataArmors.length; i++) {
                var armor = $dataArmors[i];
                if (armor && this.hasActorRestriction(armor)) {
                    restrictedItems.push({
                        type: 'armor',
                        item: armor,
                        restrictedActorId: armor.restrictedActorId
                    });
                }
            }
            
            return restrictedItems;
        },
        
        // 测试装备限制功能
        testEquipRestrictions: function() {
            debugLog('=== 开始测试装备角色限制功能 ===');
            var restrictedItems = this.getRestrictedEquipments();
            
            if (restrictedItems.length === 0) {
                debugLog('没有找到有角色限制的装备');
                return;
            }
            
            for (var i = 0; i < restrictedItems.length; i++) {
                var data = restrictedItems[i];
                var item = data.item;
                var actorId = data.restrictedActorId;
                var actor = $gameActors.actor(actorId);
                
                debugLog('装备: ' + item.name + ' (' + data.type + ') - 限制角色: ' + (actor ? actor.name() : '角色' + actorId));
                
                // 测试所有角色是否可以装备
                for (var j = 1; j <= $dataActors.length; j++) {
                    var testActor = $gameActors.actor(j);
                    if (testActor) {
                        var canEquip = this.canActorEquipItem(j, item);
                        debugLog('  角色 ' + testActor.name() + ' (ID: ' + j + ') - 可装备: ' + canEquip);
                    }
                }
            }
            debugLog('=== 测试完成 ===');
        }
     };
    
    // 插件加载完成
    debugLog('插件初始化完成');
    
})();
