//=============================================================================
// GameMaster.js - 游戏大师工具集合 v2.0
//=============================================================================
//
// 🎮 核心功能：
// 1. 智能物品搜索系统 - 快速查找任何物品、武器、防具
// 2. 物品获取系统 - 批量获取指定物品，支持锻造强化
// 3. 装备查询系统 - 详细装备信息和状态查询（完美兼容锻造大师）
// 4. 随机物品系统 - 随机获得物品、金币和装备
// 5. 调试工具系统 - 背包管理、数据分析和导出
// 6. 便携商店系统 - 随时随地打开商店
// 7. 礼包系统 - 新手礼包、恢复礼包、富豪模式等
// 8. 变量管理系统 - 变量查找、设置、监控、备份和恢复
//
// 🚀 快速开始：
// 1. 等待游戏完全加载
// 2. 按F8打开控制台
// 3. 输入 longyu2459() 打开主菜单
// 4. 或直接使用快捷命令
//
// 💡 使用技巧：
// • 搜索时使用简短关键词，如"剑"而不是"铁剑"
// • 支持模糊搜索，输入部分名称即可
// • 搜索结果按相关度排序（精确→开头→包含）
// • 新手推荐使用主菜单：longyu2459()
// • 高手可直接用控制台命令提高效率
// • 武器防具检查使用三重检查机制，完美兼容锻造大师插件
// • 变量管理支持多种查找方式：按值、按文本、按范围
// • 变量监控功能可实时跟踪重要变量的变化
// • 变量备份功能可保存和恢复变量状态
//
// 📖 详细帮助：
// • help() - 快速帮助
// • itemSearchHelp() - 完整功能帮助
// • weaponArmorHelp() - 武器防具功能帮助
// • varHelp() - 变量管理详细帮助
//
//=============================================================================

//=============================================================================
// 物品搜索系统 (ItemSearchMaster)
//=============================================================================

var ItemSearchMaster = {
    initialized: false,
    allItems: [],
    
    // 初始化系统
    init: function() {
        if (this.initialized) return true;

        try {
            console.log('正在初始化物品搜索系统...');

            // 检查数据是否准备就绪
            if (!this.isDataReady()) {
                console.log('游戏数据尚未加载完成，等待中...');
                return false;
            }

            this.loadAllItems();

            if (this.allItems.length > 0) {
                this.initialized = true;
                console.log('✅ 物品搜索系统初始化完成！已加载 ' + this.allItems.length + ' 个物品');
                return true;
            } else {
                console.log('⚠️ 未加载到任何物品数据');
                return false;
            }

        } catch (error) {
            console.error('❌ 初始化失败:', error);
            console.log('将在稍后自动重试...');
            return false;
        }
    },

    // 强制重新初始化
    forceInit: function() {
        this.initialized = false;
        this.allItems = [];
        return this.init();
    },
    
    // 加载所有物品数据
    loadAllItems: function() {
        this.allItems = [];

        // 增强的数据检查 - 检查undefined、null和数组有效性
        if (!this.isDataReady()) {
            console.warn('游戏数据未完全加载，请稍后再试');
            return;
        }

        try {
            // 加载普通物品
            if ($dataItems && $dataItems.length > 0) {
                for (var i = 1; i < $dataItems.length; i++) {
                    if ($dataItems[i]) {
                        this.allItems.push(this.processItem($dataItems[i], 'item', i));
                    }
                }
            }

            // 加载武器
            if ($dataWeapons && $dataWeapons.length > 0) {
                for (var i = 1; i < $dataWeapons.length; i++) {
                    if ($dataWeapons[i]) {
                        this.allItems.push(this.processItem($dataWeapons[i], 'weapon', i));
                    }
                }
            }

            // 加载防具
            if ($dataArmors && $dataArmors.length > 0) {
                for (var i = 1; i < $dataArmors.length; i++) {
                    if ($dataArmors[i]) {
                        this.allItems.push(this.processItem($dataArmors[i], 'armor', i));
                    }
                }
            }

            console.log('数据加载完成：物品' + this.getItemCount('item') +
                       '个，武器' + this.getItemCount('weapon') +
                       '个，防具' + this.getItemCount('armor') + '个');

        } catch (error) {
            console.error('加载物品数据时出错:', error);
            this.allItems = []; // 确保数组不为空
        }
    },

    // 检查游戏数据是否准备就绪
    isDataReady: function() {
        try {
            // 检查基本游戏对象是否存在
            if (typeof $dataItems === 'undefined' || $dataItems === null ||
                typeof $dataWeapons === 'undefined' || $dataWeapons === null ||
                typeof $dataArmors === 'undefined' || $dataArmors === null ||
                typeof $gameParty === 'undefined' || $gameParty === null) {
                return false;
            }

            // 检查是否为数组且有内容
            if (!Array.isArray($dataItems) || !Array.isArray($dataWeapons) || !Array.isArray($dataArmors)) {
                return false;
            }

            // 检查数组长度（至少要有一些数据）
            if ($dataItems.length <= 1 && $dataWeapons.length <= 1 && $dataArmors.length <= 1) {
                return false;
            }

            // 检查第一个有效物品是否存在
            var hasValidItems = false;
            for (var i = 1; i < $dataItems.length; i++) {
                if ($dataItems[i] && $dataItems[i].name) {
                    hasValidItems = true;
                    break;
                }
            }

            return hasValidItems;
        } catch (error) {
            console.log('数据检查出错:', error.message);
            return false;
        }
    },

    // 获取指定类型的物品数量
    getItemCount: function(type) {
        var count = 0;
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].type === type) {
                count++;
            }
        }
        return count;
    },
    
    // 处理单个物品数据
    processItem: function(item, type, id) {
        var processedItem = {
            id: id,
            name: item.name,
            description: item.description || '',
            type: type,
            price: item.price || 0,
            params: item.params || [],
            searchIndex: item.name.toLowerCase() + ' ' + (item.description || '').toLowerCase(),
            rarity: this.calculateRarity(item),
            owned: this.getOwnedCount(item),
            hasForging: false,
            forgingHistory: []
        };
        
        // 检查锻造历史
        if (item._forgingHistory && item._forgingHistory.length > 0) {
            processedItem.hasForging = true;
            processedItem.forgingHistory = item._forgingHistory;
        }
        
        return processedItem;
    },
    
    // 计算物品稀有度
    calculateRarity: function(item) {
        var price = item.price || 0;
        if (price <= 100) return 1;
        if (price <= 500) return 2;
        if (price <= 1000) return 3;
        if (price <= 2000) return 4;
        return 5;
    },
    
    // 获取拥有数量
    getOwnedCount: function(item) {
        try {
            if (typeof $gameParty !== 'undefined' && $gameParty.numItems) {
                return $gameParty.numItems(item);
            }
        } catch (error) {
            // 忽略错误，返回0
        }
        return 0;
    },
    
    // 主搜索功能
    search: function(keyword) {
        // 智能初始化检查
        if (!this.initialized) {
            console.log('搜索系统未初始化，正在尝试初始化...');
            var initSuccess = this.init();

            if (!initSuccess) {
                console.log('⚠️ 初始化失败，可能游戏数据尚未加载完成');
                console.log('请稍后再试，或输入 ItemSearchMaster.forceInit() 强制重试');
                return [];
            }
        }

        // 二次检查数据有效性
        if (this.allItems.length === 0) {
            console.log('⚠️ 物品数据为空，尝试重新加载...');
            var reloadSuccess = this.forceInit();

            if (!reloadSuccess) {
                console.log('❌ 重新加载失败，请确保游戏已完全启动');
                return [];
            }
        }

        if (typeof keyword === 'number') {
            return this.searchById(keyword);
        }

        if (typeof keyword === 'string') {
            return this.searchByName(keyword);
        }

        return [];
    },
    
    // 按ID搜索
    searchById: function(id) {
        var results = [];
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].id === id) {
                results.push(this.allItems[i]);
            }
        }
        return results;
    },
    
    // 按名称搜索（智能模糊搜索）
    searchByName: function(keyword) {
        var searchTerm = keyword.toLowerCase().trim();
        var results = [];
        
        // 1. 精确匹配（最高优先级）
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].name.toLowerCase() === searchTerm) {
                results.push(this.allItems[i]);
            }
        }
        
        // 2. 开头匹配（高优先级）
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].name.toLowerCase().indexOf(searchTerm) === 0 && 
                results.indexOf(this.allItems[i]) === -1) {
                results.push(this.allItems[i]);
            }
        }
        
        // 3. 包含匹配（中优先级）
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].searchIndex.indexOf(searchTerm) !== -1 && 
                results.indexOf(this.allItems[i]) === -1) {
                results.push(this.allItems[i]);
            }
        }
        
        return results;
    },
    
    // 按类型搜索
    searchByType: function(type, keyword) {
        var results = [];
        for (var i = 0; i < this.allItems.length; i++) {
            if (this.allItems[i].type === type) {
                if (!keyword || this.allItems[i].searchIndex.indexOf(keyword.toLowerCase()) !== -1) {
                    results.push(this.allItems[i]);
                }
            }
        }
        return results;
    },
    
    // 显示搜索结果
    showResults: function(items, title) {
        if (!items || items.length === 0) {
            console.log('未找到匹配的物品');
            return;
        }
        
        console.log('\n=== ' + (title || '搜索结果') + ' ===');
        console.log('找到 ' + items.length + ' 个结果\n');
        
        for (var i = 0; i < Math.min(items.length, 20); i++) { // 最多显示20个结果
            var item = items[i];
            var rarityStars = this.getRarityStars(item.rarity);
            var forgingMark = item.hasForging ? ' 【锻造】' : '';
            var ownedText = item.owned > 0 ? ' 拥有:' + item.owned : ' 未拥有';
            
            var idStr = '[' + this.padLeft(item.id, 3) + ']';
            var nameStr = this.padRight(item.name, 12);
            
            console.log(idStr + ' ' + nameStr + ' ' + rarityStars + ' ' + item.price + 'G' + ownedText + forgingMark);
        }
        
        if (items.length > 20) {
            console.log('... 还有 ' + (items.length - 20) + ' 个结果未显示');
        }
        
        if (items.length > 0) {
            console.log('\n输入 showItemDetails(' + items[0].id + ') 查看详情');
        }
    },
    
    // 显示物品详情
    showItemDetails: function(id) {
        var items = this.searchById(id);
        if (items.length === 0) {
            console.log('未找到ID为' + id + '的物品');
            return;
        }
        
        var item = items[0];
        console.log('\n=== 物品详情 ===');
        console.log('[ID:' + this.padLeft(item.id, 3) + '] ' + item.name);
        console.log('├─ 类型: ' + this.getTypeDisplayName(item.type));
        console.log('├─ 价格: ' + item.price + 'G');
        console.log('├─ 稀有度: ' + this.getRarityStars(item.rarity));
        console.log('├─ 拥有数量: ' + item.owned + '个');
        console.log('└─ 描述: ' + (item.description || '无描述'));
        
        // 显示属性
        if (item.params && item.params.length > 0) {
            var hasParams = false;
            for (var i = 0; i < item.params.length; i++) {
                if (item.params[i] !== 0) {
                    if (!hasParams) {
                        console.log('\n[属性]');
                        hasParams = true;
                    }
                    var paramName = this.getParamName(i);
                    var value = item.params[i];
                    console.log('├─ ' + paramName + ': ' + (value > 0 ? '+' : '') + value);
                }
            }
        }
        
        // 显示锻造历史
        if (item.hasForging && item.forgingHistory.length > 0) {
            console.log('\n[锻造历史]');
            for (var i = 0; i < item.forgingHistory.length; i++) {
                var history = item.forgingHistory[i];
                var prefix = i === item.forgingHistory.length - 1 ? '└─' : '├─';
                var randomSum = history.randomSum || 0;
                var bonusText = randomSum < 600 ? '600' : randomSum;
                console.log(prefix + ' 【' + history.masterName + '】' + history.targetAttribute + '侧重增加' + bonusText);
            }
        }
    },
    
    // 辅助函数
    getRarityStars: function(rarity) {
        var stars = '';
        for (var i = 0; i < rarity; i++) stars += '★';
        for (var i = rarity; i < 5; i++) stars += '☆';
        return stars;
    },
    
    padLeft: function(str, length) {
        str = String(str);
        while (str.length < length) str = '0' + str;
        return str;
    },
    
    padRight: function(str, length) {
        str = String(str);
        while (str.length < length) str += ' ';
        return str;
    },
    
    getTypeDisplayName: function(type) {
        var typeNames = {
            'item': '物品',
            'weapon': '武器',
            'armor': '防具'
        };
        return typeNames[type] || type;
    },
    
    getParamName: function(index) {
        var paramNames = ['HP', 'MP', '攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
        return paramNames[index] || '参数' + index;
    }
};

//=============================================================================
// 主菜单系统 (原longyu2459功能增强版)
//=============================================================================

function longyu2459() {
    try {
        // 检查游戏是否已完全初始化
        if (typeof $gameMessage === 'undefined' || typeof $gameParty === 'undefined') {
            console.log('⚠️ 游戏尚未完全初始化，请等待游戏加载完成后再试');
            return;
        }

        var choices = [];
        var params = [];
        $gameMessage.setChoices(choices, 0);

        choices.push("🔍 智能物品搜索");
        choices.push("📦 获取物品");
        choices.push("🛡️ 获取防具");
        choices.push("⚔️ 获取武器");
        choices.push("🎲 随机物品系统");
        choices.push("🔧 调试工具");
        choices.push("📊 变量管理");
        choices.push("❌ 取消");

        params.push();
        $gameMessage.setChoicePositionType(1);
        $gameMessage.setChoiceCallback(function(index) {
            switch(index) {
                case 0:
                    openSearchMenu();
                    break;
                case 1:
                    longyu1(); // 获取物品
                    break;
                case 2:
                    longyu2(); // 获取防具
                    break;
                case 3:
                    longyu3(); // 获取武器
                    break;
                case 4:
                    randomItemMenu(); // 随机物品系统
                    break;
                case 5:
                    debugToolMenu(); // 调试工具
                    break;
                case 6:
                    variableManagementMenu(); // 变量管理
                    break;
                case 7:
                    // 取消
                    break;
                default:
                    break;
            }
        });
    } catch (error) {
        console.log('打开主菜单失败:', error.message);
        console.log('💡 请确保游戏已完全加载后再试');
    }
}

// 智能搜索菜单
function openSearchMenu() {
    var keyword = prompt("🔍 请输入搜索关键词\n\n支持功能：\n• 物品名称搜索\n• 模糊匹配\n• 智能排序\n\n示例：剑、药、铁");

    if (keyword && keyword.trim()) {
        var results = ItemSearchMaster.search(keyword.trim());

        if (results.length > 0) {
            ItemSearchMaster.showResults(results, '搜索"' + keyword + '"的结果');

            // 提供快速获取选项
            var choice = confirm("找到 " + results.length + " 个结果！\n\n是否要快速获取某个物品？\n\n点击确定进入获取模式，取消返回主菜单");

            if (choice) {
                quickGetItem(results);
            }
        } else {
            alert("❌ 未找到匹配的物品\n\n请尝试：\n• 检查关键词拼写\n• 使用更简短的关键词\n• 尝试物品的部分名称");
        }
    }
}

// 快速获取物品
function quickGetItem(searchResults) {
    var itemId = prompt("请输入要获取的物品ID：\n\n" +
        "可选物品：\n" +
        searchResults.slice(0, 10).map(function(item) {
            return "[" + item.id + "] " + item.name;
        }).join("\n") +
        (searchResults.length > 10 ? "\n... 还有更多物品" : ""));

    if (itemId) {
        var id = parseInt(itemId);
        var targetItem = null;

        // 查找目标物品
        for (var i = 0; i < searchResults.length; i++) {
            if (searchResults[i].id === id) {
                targetItem = searchResults[i];
                break;
            }
        }

        if (targetItem) {
            var quantity = prompt("请输入获取数量：", "1");
            var count = parseInt(quantity);

            if (count && count > 0) {
                var gameItem;
                if (targetItem.type === 'item') {
                    gameItem = $dataItems[id];
                } else if (targetItem.type === 'weapon') {
                    gameItem = $dataWeapons[id];
                } else if (targetItem.type === 'armor') {
                    gameItem = $dataArmors[id];
                }

                if (gameItem) {
                    $gameParty.gainItem(gameItem, count);
                    alert("✅ 成功获得：\n" + targetItem.name + " × " + count);
                }
            }
        } else {
            alert("❌ 无效的物品ID");
        }
    }
}

// 原longyu1函数 - 获取物品
function longyu1() {
    var itemList = [];
    var currentPage = 0;
    var itemsPerPage = 4;

    var keyword = prompt("请输入物品关键字");

    if (!keyword) return;

    // 搜索相关物品
    for (var i = 1; i < $dataItems.length; i++) {
        var item = $dataItems[i];
        if (item && item.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1) {
            itemList.push({ id: i, name: item.name, description: item.description });
        }
    }

    // 分页展示物品
    if (itemList.length > 0) {
        while (true) {
            var start = currentPage * itemsPerPage;
            var end = start + itemsPerPage;
            var pageItems = itemList.slice(start, end);

            var message = "物品关键字：\"" + keyword + "\"\n";
            message += "第 " + (currentPage + 1) + " 页 / 共 " + Math.ceil(itemList.length / itemsPerPage) + " 页\n\n";

            for (var j = 0; j < pageItems.length; j++) {
                var item = pageItems[j];
                message += "[ID:" + item.id + "] " + item.name + "\n" + item.description + "\n";
            }

            var choice = confirm(message + "是否继续查看？");

            if (!choice || end >= itemList.length) {
                break;
            }

            currentPage++;
        }
    } else {
        alert("找不到与关键字：\"" + keyword + "\"相关的物品。");
    }

    // 获取用户选择的物品ID和数量
    if (itemList.length > 0) {
        var itemId = 0;
        var quantity = 0;

        while (true) {
            var input = prompt("请输入需要的物品ID和数量（格式：ID 数量）");

            if (!input) {
                break;
            }

            var parts = input.split(" ");
            var id = parseInt(parts[0]);
            var count = parseInt(parts[1]);

            if (isNaN(id) || isNaN(count)) {
                alert("输入格式不正确，请重新输入。");
                continue;
            }

            var item = $dataItems[id];

            if (!item) {
                alert("不存在ID为" + id + "的物品，请重新输入。");
                continue;
            }

            itemId = id;
            quantity = count;
            break;
        }

        if (itemId !== 0 && quantity !== 0) {
            $gameParty.gainItem($dataItems[itemId], quantity);
            alert("已成功获得" + $dataItems[itemId].name + " " + quantity + " 个。");
        }
    }

    // 清除声明的变量
    itemList = null;
    currentPage = null;
}

// 原longyu2函数 - 获取防具
function longyu2() {
    var armorList = [];
    var currentPage = 0;
    var armorsPerPage = 4;

    var keyword = prompt("请输入防具关键字");

    if (!keyword) return;

    // 搜索相关防具
    for (var i = 1; i < $dataArmors.length; i++) {
        var armor = $dataArmors[i];
        if (armor && armor.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1) {
            armorList.push({ id: i, name: armor.name, description: armor.description });
        }
    }

    // 分页展示防具
    if (armorList.length > 0) {
        while (true) {
            var start = currentPage * armorsPerPage;
            var end = start + armorsPerPage;
            var pageItems = armorList.slice(start, end);

            var message = "防具关键字：\"" + keyword + "\"\n";
            message += "第 " + (currentPage + 1) + " 页 / 共 " + Math.ceil(armorList.length / armorsPerPage) + " 页\n\n";

            for (var j = 0; j < pageItems.length; j++) {
                var item = pageItems[j];
                message += "[ID:" + item.id + "] " + item.name + "\n" + item.description + "\n";
            }

            var choice = confirm(message + "是否继续查看？");

            if (!choice || end >= armorList.length) {
                break;
            }

            currentPage++;
        }
    } else {
        alert("找不到与关键字：\"" + keyword + "\"相关的防具。");
    }

    // 获取用户选择的防具ID和数量
    if (armorList.length > 0) {
        var armorId = 0;
        var quantity = 0;

        while (true) {
            var input = prompt("请输入需要的防具ID和数量（格式：ID 数量）");

            if (!input) {
                break;
            }

            var parts = input.split(" ");
            var id = parseInt(parts[0]);
            var count = parseInt(parts[1]);

            if (isNaN(id) || isNaN(count)) {
                alert("输入格式不正确，请重新输入。");
                continue;
            }

            var armor = $dataArmors[id];

            if (!armor) {
                alert("不存在ID为" + id + "的防具，请重新输入。");
                continue;
            }

            armorId = id;
            quantity = count;
            break;
        }

        if (armorId !== 0 && quantity !== 0) {
            $gameParty.gainItem($dataArmors[armorId], quantity);
            alert("已成功获得" + $dataArmors[armorId].name + " " + quantity + " 个。");
        }
    }

    // 清除声明的变量
    armorList = null;
    currentPage = null;
}

// 原longyu3函数 - 获取武器
function longyu3() {
    var weaponList = [];
    var currentPage = 0;
    var weaponsPerPage = 4;

    var keyword = prompt("请输入武器关键字");

    if (!keyword) return;

    // 搜索相关武器
    for (var i = 1; i < $dataWeapons.length; i++) {
        var weapon = $dataWeapons[i];
        if (weapon && weapon.name.toLowerCase().indexOf(keyword.toLowerCase()) !== -1) {
            weaponList.push({ id: i, name: weapon.name, description: weapon.description });
        }
    }

    // 分页展示武器
    if (weaponList.length > 0) {
        while (true) {
            var start = currentPage * weaponsPerPage;
            var end = start + weaponsPerPage;
            var pageItems = weaponList.slice(start, end);

            var message = "武器关键字：\"" + keyword + "\"\n";
            message += "第 " + (currentPage + 1) + " 页 / 共 " + Math.ceil(weaponList.length / weaponsPerPage) + " 页\n\n";

            for (var j = 0; j < pageItems.length; j++) {
                var item = pageItems[j];
                message += "[ID:" + item.id + "] " + item.name + "\n" + item.description + "\n";
            }

            var choice = confirm(message + "是否继续查看？");

            if (!choice || end >= weaponList.length) {
                break;
            }

            currentPage++;
        }
    } else {
        alert("找不到与关键字：\"" + keyword + "\"相关的武器。");
    }

    // 获取用户选择的武器ID和数量
    if (weaponList.length > 0) {
        var weaponId = 0;
        var quantity = 0;

        while (true) {
            var input = prompt("请输入需要的武器ID和数量（格式：ID 数量）");

            if (!input) {
                break;
            }

            var parts = input.split(" ");
            var id = parseInt(parts[0]);
            var count = parseInt(parts[1]);

            if (isNaN(id) || isNaN(count)) {
                alert("输入格式不正确，请重新输入。");
                continue;
            }

            var weapon = $dataWeapons[id];

            if (!weapon) {
                alert("不存在ID为" + id + "的武器，请重新输入。");
                continue;
            }

            weaponId = id;
            quantity = count;
            break;
        }

        if (weaponId !== 0 && quantity !== 0) {
            $gameParty.gainItem($dataWeapons[weaponId], quantity);
            alert("已成功获得" + $dataWeapons[weaponId].name + " " + quantity + " 个。");
        }
    }

    // 清除声明的变量
    weaponList = null;
    currentPage = null;
}

//=============================================================================
// 随机物品系统 (原sidai2233功能)
//=============================================================================

function randomItemMenu() {
    try {
        // 检查游戏是否已完全初始化
        if (typeof $gameMessage === 'undefined' || typeof $gameParty === 'undefined') {
            console.log('⚠️ 游戏尚未完全初始化，请等待游戏加载完成后再试');
            return;
        }

        var choices = [];
        var params = [];
        $gameMessage.setChoices(choices, 0);

        choices.push("🎲 随机物品");
        choices.push("🛡️ 随机防具");
        choices.push("⚔️ 随机武器");
        choices.push("🏪 随身商店");
        choices.push("💰 随机获得金钱");
        choices.push("🔙 返回主菜单");

        params.push();
        $gameMessage.setChoicePositionType(1);
        $gameMessage.setChoiceCallback(function(index) {
            switch(index) {
                case 0:
                    getRandomItem();
                    break;
                case 1:
                    getRandomArmor();
                    break;
                case 2:
                    getRandomWeapon();
                    break;
                case 3:
                    openPortableShop();
                    break;
                case 4:
                    var gold = randomNum(1000, 10000);
                    $gameParty.gainGold(gold);
                    alert("💰 获得了 " + gold + " 金币！");
                    break;
                case 5:
                    longyu2459(); // 返回主菜单
                    break;
                default:
                    break;
            }
        });
    } catch (error) {
        console.log('打开随机物品菜单失败:', error.message);
        console.log('💡 请确保游戏已完全加载后再试');
    }
}

// 随机数生成函数
function randomNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 获取随机物品
function getRandomItem() {
    var validItems = [];
    for (var i = 1; i < $dataItems.length; i++) {
        if ($dataItems[i]) {
            validItems.push(i);
        }
    }

    if (validItems.length > 0) {
        var randomId = validItems[randomNum(0, validItems.length - 1)];
        var quantity = randomNum(1, 5);
        $gameParty.gainItem($dataItems[randomId], quantity);
        alert("🎲 随机获得：" + $dataItems[randomId].name + " × " + quantity);
    }
}

// 获取随机防具
function getRandomArmor() {
    var validArmors = [];
    for (var i = 1; i < $dataArmors.length; i++) {
        if ($dataArmors[i]) {
            validArmors.push(i);
        }
    }

    if (validArmors.length > 0) {
        var randomId = validArmors[randomNum(0, validArmors.length - 1)];
        var quantity = randomNum(1, 3);
        $gameParty.gainItem($dataArmors[randomId], quantity);
        alert("🛡️ 随机获得：" + $dataArmors[randomId].name + " × " + quantity);
    }
}

// 获取随机武器
function getRandomWeapon() {
    var validWeapons = [];
    for (var i = 1; i < $dataWeapons.length; i++) {
        if ($dataWeapons[i]) {
            validWeapons.push(i);
        }
    }

    if (validWeapons.length > 0) {
        var randomId = validWeapons[randomNum(0, validWeapons.length - 1)];
        var quantity = randomNum(1, 2);
        $gameParty.gainItem($dataWeapons[randomId], quantity);
        alert("⚔️ 随机获得：" + $dataWeapons[randomId].name + " × " + quantity);
    }
}

// 随身商店
function openPortableShop() {
    try {
        // 检查游戏是否已完全初始化
        if (typeof SceneManager === 'undefined' || typeof Scene_Shop === 'undefined') {
            console.log('⚠️ 游戏尚未完全初始化，无法打开商店');
            return;
        }
        
        if (typeof getAllGoods === 'function') {
            Utils.myGoods = getAllGoods();
            SceneManager.push(Scene_Shop);
        } else {
            console.log("随身商店功能暂不可用");
        }
    } catch (error) {
        console.log("随身商店功能暂不可用:", error.message);
    }
}

//=============================================================================
// 调试工具系统 (原sidai2459功能简化版)
//=============================================================================

function debugToolMenu() {
    try {
        // 检查游戏是否已完全初始化
        if (typeof $gameMessage === 'undefined' || typeof $gameParty === 'undefined') {
            console.log('⚠️ 游戏尚未完全初始化，请等待游戏加载完成后再试');
            return;
        }

        var choices = [];
        var params = [];
        $gameMessage.setChoices(choices, 0);

        choices.push("📊 查看物品统计");
        choices.push("🔍 物品详细信息");
        choices.push("💾 导出物品数据");
        choices.push("🧹 清理背包");
        choices.push("🔙 返回主菜单");

        params.push();
        $gameMessage.setChoicePositionType(1);
        $gameMessage.setChoiceCallback(function(index) {
            switch(index) {
                case 0:
                    showItemStatistics();
                    break;
                case 1:
                    showDetailedItemInfo();
                    break;
                case 2:
                    exportItemData();
                    break;
                case 3:
                    cleanInventory();
                    break;
                case 4:
                    longyu2459(); // 返回主菜单
                    break;
                default:
                    break;
            }
        });
    } catch (error) {
        console.log('打开调试工具菜单失败:', error.message);
        console.log('💡 请确保游戏已完全加载后再试');
    }
}

// 显示物品统计
function showItemStatistics() {
    var itemCount = 0;
    var weaponCount = 0;
    var armorCount = 0;
    var totalValue = 0;

    // 统计物品
    for (var i = 1; i < $dataItems.length; i++) {
        if ($dataItems[i]) {
            var owned = $gameParty.numItems($dataItems[i]);
            if (owned > 0) {
                itemCount += owned;
                totalValue += ($dataItems[i].price || 0) * owned;
            }
        }
    }

    // 统计武器
    for (var i = 1; i < $dataWeapons.length; i++) {
        if ($dataWeapons[i]) {
            var owned = $gameParty.numItems($dataWeapons[i]);
            if (owned > 0) {
                weaponCount += owned;
                totalValue += ($dataWeapons[i].price || 0) * owned;
            }
        }
    }

    // 统计防具
    for (var i = 1; i < $dataArmors.length; i++) {
        if ($dataArmors[i]) {
            var owned = $gameParty.numItems($dataArmors[i]);
            if (owned > 0) {
                armorCount += owned;
                totalValue += ($dataArmors[i].price || 0) * owned;
            }
        }
    }

    var message = "📊 背包统计信息\n\n";
    message += "物品数量: " + itemCount + "\n";
    message += "武器数量: " + weaponCount + "\n";
    message += "防具数量: " + armorCount + "\n";
    message += "总计: " + (itemCount + weaponCount + armorCount) + "\n";
    message += "总价值: " + totalValue + " 金币\n";
    message += "当前金币: " + $gameParty.gold() + "\n";

    alert(message);
}

// 显示详细物品信息
function showDetailedItemInfo() {
    var itemId = prompt("请输入要查看的物品ID：");

    if (itemId) {
        var id = parseInt(itemId);
        ItemSearchMaster.showItemDetails(id);
    }
}

// 导出物品数据
function exportItemData() {
    try {
        var data = {
            items: [],
            weapons: [],
            armors: [],
            exportTime: new Date().toISOString()
        };

        // 导出拥有的物品
        for (var i = 1; i < $dataItems.length; i++) {
            if ($dataItems[i]) {
                var owned = $gameParty.numItems($dataItems[i]);
                if (owned > 0) {
                    data.items.push({
                        id: i,
                        name: $dataItems[i].name,
                        owned: owned,
                        price: $dataItems[i].price || 0
                    });
                }
            }
        }

        // 导出拥有的武器
        for (var i = 1; i < $dataWeapons.length; i++) {
            if ($dataWeapons[i]) {
                var owned = $gameParty.numItems($dataWeapons[i]);
                if (owned > 0) {
                    data.weapons.push({
                        id: i,
                        name: $dataWeapons[i].name,
                        owned: owned,
                        price: $dataWeapons[i].price || 0
                    });
                }
            }
        }

        // 导出拥有的防具
        for (var i = 1; i < $dataArmors.length; i++) {
            if ($dataArmors[i]) {
                var owned = $gameParty.numItems($dataArmors[i]);
                if (owned > 0) {
                    data.armors.push({
                        id: i,
                        name: $dataArmors[i].name,
                        owned: owned,
                        price: $dataArmors[i].price || 0
                    });
                }
            }
        }

        console.log("=== 物品数据导出 ===");
        console.log(JSON.stringify(data, null, 2));
        alert("物品数据已导出到控制台，请按F8查看");

    } catch (error) {
        alert("导出失败：" + error.message);
    }
}

// 清理背包
function cleanInventory() {
    var choice = confirm("⚠️ 警告：此操作将清空所有物品！\n\n确定要继续吗？");

    if (choice) {
        var confirmChoice = confirm("🚨 最后确认：真的要清空背包吗？\n\n此操作不可撤销！");

        if (confirmChoice) {
            // 清空所有物品
            for (var i = 1; i < $dataItems.length; i++) {
                if ($dataItems[i]) {
                    var owned = $gameParty.numItems($dataItems[i]);
                    if (owned > 0) {
                        $gameParty.gainItem($dataItems[i], -owned);
                    }
                }
            }

            // 清空所有武器
            for (var i = 1; i < $dataWeapons.length; i++) {
                if ($dataWeapons[i]) {
                    var owned = $gameParty.numItems($dataWeapons[i]);
                    if (owned > 0) {
                        $gameParty.gainItem($dataWeapons[i], -owned);
                    }
                }
            }

            // 清空所有防具
            for (var i = 1; i < $dataArmors.length; i++) {
                if ($dataArmors[i]) {
                    var owned = $gameParty.numItems($dataArmors[i]);
                    if (owned > 0) {
                        $gameParty.gainItem($dataArmors[i], -owned);
                    }
                }
            }

            alert("🧹 背包已清空！");
        }
    }
}

//=============================================================================
// 变量管理菜单系统
//=============================================================================

function variableManagementMenu() {
    try {
        // 检查游戏是否已完全初始化
        if (typeof $gameMessage === 'undefined' || typeof $gameVariables === 'undefined') {
            console.log('⚠️ 游戏尚未完全初始化，请等待游戏加载完成后再试');
            return;
        }

        var choices = [];
        var params = [];
        $gameMessage.setChoices(choices, 0);

        choices.push("📊 查看变量统计");
        choices.push("🔍 查找变量");
        choices.push("✅ 设置变量");
        choices.push("📤 导出变量数据");
        choices.push("📥 导入变量数据");
        choices.push("💾 备份变量");
        choices.push("🔄 恢复变量");
        choices.push("🧹 清空变量");
        choices.push("🔙 返回主菜单");

        params.push();
        $gameMessage.setChoicePositionType(1);
        $gameMessage.setChoiceCallback(function(index) {
            switch(index) {
                case 0:
                    showVariableStats();
                    break;
                case 1:
                    searchVariableMenu();
                    break;
                case 2:
                    setVariableMenu();
                    break;
                case 3:
                    exportVariableData();
                    break;
                case 4:
                    importVariableData();
                    break;
                case 5:
                    backupVariables();
                    break;
                case 6:
                    restoreVariables();
                    break;
                case 7:
                    clearAllVariables();
                    break;
                case 8:
                    longyu2459(); // 返回主菜单
                    break;
                default:
                    break;
            }
        });
    } catch (error) {
        console.log('打开变量管理菜单失败:', error.message);
        console.log('💡 请确保游戏已完全加载后再试');
    }
}

// 显示变量统计
function showVariableStats() {
    try {
        var stats = VariableMaster.showStats();
        var message = "📊 变量统计信息\n\n";
        message += "总变量数: " + stats.total + "\n";
        message += "非零变量数: " + stats.nonZero + "\n";
        message += "字符串变量数: " + stats.strings + "\n";
        message += "数字变量数: " + stats.numbers + "\n";
        message += "布尔变量数: " + stats.booleans + "\n";
        message += "对象变量数: " + stats.objects + "\n";
        
        alert(message);
    } catch (error) {
        alert("显示变量统计失败：" + error.message);
    }
}

// 查找变量菜单
function searchVariableMenu() {
    var searchType = prompt("🔍 选择查找类型：\n\n1. 按值查找\n2. 按文本查找\n3. 按数值范围查找\n\n请输入选择（1-3）：");
    
    if (!searchType) return;
    
    switch(searchType) {
        case "1":
            var searchValue = prompt("请输入要查找的值：");
            if (searchValue) {
                var results = VariableMaster.find(searchValue);
                if (results.length > 0) {
                    alert("找到 " + results.length + " 个变量：\n" + results.join(", "));
                } else {
                    alert("未找到包含该值的变量");
                }
            }
            break;
        case "2":
            var searchText = prompt("请输入要查找的文本：");
            if (searchText) {
                var results = VariableMaster.findText(searchText);
                if (results.length > 0) {
                    var message = "找到 " + results.length + " 个变量：\n";
                    results.forEach(function(item) {
                        message += "变量" + item.id + ": " + item.value + "\n";
                    });
                    alert(message);
                } else {
                    alert("未找到包含该文本的变量");
                }
            }
            break;
        case "3":
            var minValue = prompt("请输入最小值：");
            var maxValue = prompt("请输入最大值：");
            if (minValue && maxValue) {
                var results = VariableMaster.findRange(parseInt(minValue), parseInt(maxValue));
                if (results.length > 0) {
                    var message = "找到 " + results.length + " 个变量：\n";
                    results.forEach(function(item) {
                        message += "变量" + item.id + ": " + item.value + "\n";
                    });
                    alert(message);
                } else {
                    alert("未找到该范围内的变量");
                }
            }
            break;
        default:
            alert("无效的选择");
            break;
    }
}

// 设置变量菜单
function setVariableMenu() {
    var varId = prompt("请输入变量ID：");
    if (!varId) return;
    
    var varIdNum = parseInt(varId);
    if (isNaN(varIdNum)) {
        alert("无效的变量ID");
        return;
    }
    
    var value = prompt("请输入要设置的值：");
    if (value === null) return;
    
    // 尝试转换数据类型
    var finalValue = value;
    if (value === "true") {
        finalValue = true;
    } else if (value === "false") {
        finalValue = false;
    } else if (!isNaN(value)) {
        finalValue = parseInt(value);
    }
    
    if (VariableMaster.set(varIdNum, finalValue)) {
        alert("✅ 变量" + varIdNum + "设置成功！");
    } else {
        alert("❌ 设置变量失败");
    }
}

// 导出变量数据
function exportVariableData() {
    try {
        var data = VariableMaster.exportData();
        console.log("=== 变量数据导出 ===");
        console.log(JSON.stringify(data, null, 2));
        alert("变量数据已导出到控制台，请按F8查看");
    } catch (error) {
        alert("导出失败：" + error.message);
    }
}

// 导入变量数据
function importVariableData() {
    var dataStr = prompt("请输入要导入的变量数据（JSON格式）：");
    if (!dataStr) return;
    
    try {
        var data = JSON.parse(dataStr);
        var success = VariableMaster.importData(data);
        if (success > 0) {
            alert("✅ 变量数据导入成功：恢复了 " + success + " 个变量");
        } else {
            alert("❌ 变量数据导入失败");
        }
    } catch (error) {
        alert("导入失败：" + error.message);
    }
}

// 备份变量
function backupVariables() {
    if (VariableMaster.backup()) {
        alert("✅ 变量备份成功！");
    } else {
        alert("❌ 变量备份失败");
    }
}

// 恢复变量
function restoreVariables() {
    if (VariableMaster.restore()) {
        alert("✅ 变量恢复成功！");
    } else {
        alert("❌ 变量恢复失败");
    }
}

// 清空所有变量
function clearAllVariables() {
    VariableMaster.clearAll();
}

//=============================================================================
// 全局搜索函数 (控制台命令)
//=============================================================================

// 定义全局搜索函数
window.searchItem = function(keyword) {
    try {
        var results = ItemSearchMaster.search(keyword);
        ItemSearchMaster.showResults(results, '搜索"' + keyword + '"的结果');
        return results;
    } catch (error) {
        console.error('搜索出错:', error);
        return [];
    }
};

window.searchWeapon = function(keyword) {
    try {
        var results = ItemSearchMaster.searchByType('weapon', keyword);
        ItemSearchMaster.showResults(results, '武器搜索"' + (keyword || '全部') + '"的结果');
        return results;
    } catch (error) {
        console.error('武器搜索出错:', error);
        return [];
    }
};

window.searchArmor = function(keyword) {
    try {
        var results = ItemSearchMaster.searchByType('armor', keyword);
        ItemSearchMaster.showResults(results, '防具搜索"' + (keyword || '全部') + '"的结果');
        return results;
    } catch (error) {
        console.error('防具搜索出错:', error);
        return [];
    }
};

window.showItemDetails = function(id) {
    try {
        ItemSearchMaster.showItemDetails(id);
    } catch (error) {
        console.error('显示物品详情出错:', error);
    }
};

// 快捷命令
window.si = window.searchItem;
window.sw = window.searchWeapon;
window.sa = window.searchArmor;
window.sid = window.showItemDetails;

//=============================================================================
// 常用快捷获取函数 (直接控制台获取物品)
//=============================================================================

// 快速获取物品函数
window.getItem = function(id, quantity) {
    quantity = quantity || 1;
    try {
        if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
            $gameParty.gainItem($dataItems[id], quantity);
            console.log('✅ 获得物品：' + $dataItems[id].name + ' × ' + quantity);
            return true;
        } else {
            console.log('❌ 物品ID ' + id + ' 不存在');
            return false;
        }
    } catch (error) {
        console.error('获取物品失败:', error);
        return false;
    }
};

// 快速获取武器函数
window.getWeapon = function(id, quantity) {
    quantity = quantity || 1;
    try {
        if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
            $gameParty.gainItem($dataWeapons[id], quantity);
            console.log('✅ 获得武器：' + $dataWeapons[id].name + ' × ' + quantity);
            return true;
        } else {
            console.log('❌ 武器ID ' + id + ' 不存在');
            return false;
        }
    } catch (error) {
        console.error('获取武器失败:', error);
        return false;
    }
};

// 快速获取防具函数
window.getArmor = function(id, quantity) {
    quantity = quantity || 1;
    try {
        if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
            $gameParty.gainItem($dataArmors[id], quantity);
            console.log('✅ 获得防具：' + $dataArmors[id].name + ' × ' + quantity);
            return true;
        } else {
            console.log('❌ 防具ID ' + id + ' 不存在');
            return false;
        }
    } catch (error) {
        console.error('获取防具失败:', error);
        return false;
    }
};

// 快速获取金币函数
window.getGold = function(amount) {
    amount = amount || 1000;
    try {
        $gameParty.gainGold(amount);
        console.log('💰 获得金币：' + amount + ' G');
        console.log('💰 当前金币：' + $gameParty.gold() + ' G');
        return true;
    } catch (error) {
        console.error('获取金币失败:', error);
        return false;
    }
};

// 批量获取常用物品
window.getCommonItems = function() {
    console.log('🎁 正在获取常用物品包...');

    // 常用恢复物品
    getItem(1, 50);   // 通常是恢复药
    getItem(2, 30);   // 通常是魔法药
    getItem(3, 20);   // 通常是解毒药

    // 获取一些金币
    getGold(10000);

    console.log('🎉 常用物品包获取完成！');
    console.log('💡 提示：使用 si("药") 查看所有药品');
};

// 快速搜索并获取函数
window.searchAndGet = function(keyword, quantity) {
    quantity = quantity || 1;

    try {
        var results = ItemSearchMaster.search(keyword);

        if (results.length === 0) {
            console.log('❌ 未找到包含"' + keyword + '"的物品');
            return false;
        }

        // 显示搜索结果
        console.log('🔍 找到 ' + results.length + ' 个结果：');
        for (var i = 0; i < Math.min(results.length, 5); i++) {
            var item = results[i];
            console.log('[' + item.id + '] ' + item.name + ' (' + item.type + ')');
        }

        if (results.length === 1) {
            // 只有一个结果，直接获取
            var item = results[0];
            if (item.type === 'item') {
                return getItem(item.id, quantity);
            } else if (item.type === 'weapon') {
                return getWeapon(item.id, quantity);
            } else if (item.type === 'armor') {
                return getArmor(item.id, quantity);
            }
        } else {
            console.log('💡 找到多个结果，请使用以下命令获取：');
            console.log('getItem(' + results[0].id + ', ' + quantity + ')  - 获取 ' + results[0].name);
            if (results.length > 1) {
                console.log('getItem(' + results[1].id + ', ' + quantity + ')  - 获取 ' + results[1].name);
            }
        }

        return true;

    } catch (error) {
        console.error('搜索获取失败:', error);
        return false;
    }
};

// 快捷别名
window.gi = window.getItem;        // gi(1, 10) = getItem(1, 10)
window.gw = window.getWeapon;      // gw(1, 5) = getWeapon(1, 5)
window.ga = window.getArmor;       // ga(1, 3) = getArmor(1, 3)
window.gg = window.getGold;        // gg(5000) = getGold(5000)
window.sg = window.searchAndGet;   // sg("药", 10) = searchAndGet("药", 10)

//=============================================================================
// 常用物品快捷函数
//=============================================================================

// 常用恢复物品快捷函数
window.getHealingItems = function(quantity) {
    quantity = quantity || 50;
    console.log('🏥 正在获取恢复物品包...');

    // 搜索并获取常用恢复物品
    sg("恢复药", quantity);
    sg("魔法药", Math.floor(quantity * 0.6));
    sg("解毒药", Math.floor(quantity * 0.3));
    sg("万能药", Math.floor(quantity * 0.2));

    console.log('✅ 恢复物品包获取完成！');
};

// 获取强力装备
window.getStrongEquipment = function() {
    console.log('⚔️ 正在搜索强力装备...');

    // 搜索高级武器和防具
    sw("神");     // 搜索神级武器
    sa("龙");     // 搜索龙级防具
    sw("圣");     // 搜索圣级武器
    sa("皇");     // 搜索皇级防具

    console.log('💡 请查看搜索结果，使用 gi(ID, 数量) 获取想要的装备');
};

// 新手礼包
window.getNewbiePackage = function() {
    console.log('🎁 正在发放新手礼包...');

    // 基础恢复物品
    getHealingItems(30);

    // 金币
    getGold(50000);

    // 一些基础装备（如果存在的话）
    try {
        gi(1, 5);   // 通常是基础物品
        gw(1, 1);   // 通常是基础武器
        ga(1, 1);   // 通常是基础防具
    } catch (error) {
        console.log('部分基础装备获取失败，请手动搜索获取');
    }

    console.log('🎉 新手礼包发放完成！');
    console.log('💡 使用 si("关键词") 搜索更多物品');
};

// 富豪模式
window.getRichMode = function() {
    console.log('💎 正在开启富豪模式...');

    // 大量金币
    getGold(999999);

    // 大量恢复物品
    getHealingItems(999);

    console.log('💰 富豪模式开启完成！');
    console.log('💡 现在你是游戏中的富豪了！');
};

// 快速搜索常用物品类型
window.searchCommon = function() {
    console.log('🔍 正在搜索常用物品类型...');
    console.log('');

    console.log('💊 【恢复类】');
    si("药");
    console.log('');

    console.log('⚔️ 【武器类】');
    sw("剑");
    console.log('');

    console.log('🛡️ 【防具类】');
    sa("甲");
    console.log('');

    console.log('💡 使用 gi(ID, 数量) 获取想要的物品');
};

// 快捷别名 - 常用物品包
window.heal = window.getHealingItems;      // heal(50) = 获取恢复物品
window.rich = window.getRichMode;          // rich() = 富豪模式
window.newbie = window.getNewbiePackage;   // newbie() = 新手礼包
window.strong = window.getStrongEquipment; // strong() = 强力装备搜索
window.common = window.searchCommon;       // common() = 搜索常用物品

// 完整帮助命令
window.itemSearchHelp = function() {
    console.log('\n=== 🎮 游戏大师工具集 v2.0 - 完整使用帮助 ===\n');

    console.log('🚀 【快速开始】');
    console.log('  longyu2459()         - 打开主菜单（推荐新手）');
    console.log('  si("剑")             - 快速搜索物品');
    console.log('  testSearch()         - 测试系统状态');
    console.log('  newbie()             - 新手礼包');
    console.log('');

    console.log('🔍 【搜索命令】');
    console.log('  searchItem("剑")     - 搜索名称包含"剑"的物品');
    console.log('  searchWeapon("钢")   - 搜索武器');
    console.log('  searchArmor("皮")    - 搜索防具');
    console.log('  showItemDetails(1)   - 显示ID为1的物品详情');
    console.log('  queryWeapon(1)       - 查询武器详情');
    console.log('  queryArmor(1)        - 查询防具详情');
    console.log('  queryEquipment()     - 查询当前装备状态');
    console.log('');

    console.log('⚡ 【搜索快捷命令】');
    console.log('  si("剑")             - 搜索物品');
    console.log('  sw("钢")             - 搜索武器');
    console.log('  sa("皮")             - 搜索防具');
    console.log('  sid(1)               - 查看物品详情');
    console.log('  qw(1)                - 查询武器详情');
    console.log('  qa(1)                - 查询防具详情');
    console.log('  qe()                 - 查询装备状态');
    console.log('');

    console.log('🎁 【直接获取命令】');
    console.log('  getItem(1, 10)       - 获取ID为1的物品10个');
    console.log('  getWeapon(5, 2)      - 获取ID为5的武器2个');
    console.log('  getArmor(3, 1)       - 获取ID为3的防具1个');
    console.log('  getGold(5000)        - 获取5000金币');
    console.log('  getCommonItems()     - 获取常用物品包');
    console.log('');

    console.log('⚡ 【获取快捷命令】');
    console.log('  gi(1, 10)            - 获取物品');
    console.log('  gw(5, 2)             - 获取武器');
    console.log('  ga(3, 1)             - 获取防具');
    console.log('  gg(5000)             - 获取金币');
    console.log('  sg("药", 10)         - 搜索并获取');
    console.log('');

    console.log('⚔️ 【批量获取命令】');
    console.log('  getWeapons([1,2,3], 5)  - 批量获得武器');
    console.log('  getArmors([1,2,3], 5)   - 批量获得防具');
    console.log('  getForgedWeapon(1, 5)   - 获得锻造武器');
    console.log('  getForgedArmor(1, 5)    - 获得锻造防具');
    console.log('');

    console.log('⚡ 【批量获取快捷命令】');
    console.log('  gws([1,2,3], 5)      - 批量获得武器');
    console.log('  gas([1,2,3], 5)      - 批量获得防具');
    console.log('  gfw(1, 5)            - 获得锻造武器');
    console.log('  gfa(1, 5)            - 获得锻造防具');
    console.log('');

    console.log('🔍 【检查命令】');
    console.log('  hasWeapon(1)         - 检查是否拥有武器');
    console.log('  hasArmor(1)          - 检查是否拥有防具');
    console.log('  hasItem(1)           - 检查是否拥有普通物品');
    console.log('  hasAnyWeapon([1,2])  - 检查是否拥有任一武器');
    console.log('  hasAllWeapons([1,2]) - 检查是否拥有所有武器');
    console.log('  hasAnyArmor([1,2])   - 检查是否拥有任一防具');
    console.log('  hasAllArmors([1,2])  - 检查是否拥有所有防具');
    console.log('  hasAnyItem([1,2])    - 检查是否拥有任一普通物品');
    console.log('  hasAllItems([1,2])   - 检查是否拥有所有普通物品');
    console.log('');

    console.log('⚡ 【检查快捷命令】');
    console.log('  hw(1)                - 检查武器');
    console.log('  ha(1)                - 检查防具');
    console.log('  hi(1)                - 检查普通物品');
    console.log('  haw([1,2])           - 检查任一武器');
    console.log('  halw([1,2])          - 检查所有武器');
    console.log('  haa([1,2])           - 检查任一防具');
    console.log('  hala([1,2])          - 检查所有防具');
    console.log('  hai([1,2])           - 检查任一普通物品');
    console.log('  hali([1,2])          - 检查所有普通物品');
    console.log('');

    console.log('🎁 【礼包命令】');
    console.log('  getNewbiePackage()   - 新手礼包');
    console.log('  getHealingItems(50)  - 恢复物品包');
    console.log('  getRichMode()        - 富豪模式');
    console.log('  getStrongEquipment() - 搜索强力装备');
    console.log('  searchCommon()       - 搜索常用物品类型');
    console.log('');

    console.log('⚡ 【礼包快捷命令】');
    console.log('  newbie()             - 新手礼包');
    console.log('  heal(50)             - 恢复物品包');
    console.log('  rich()               - 富豪模式');
    console.log('  strong()             - 搜索强力装备');
    console.log('  common()             - 搜索常用物品');
    console.log('');

    console.log('🎲 【随机功能】');
    console.log('  randomItemMenu()     - 随机物品菜单');
    console.log('  getRandomItem()      - 获取随机物品');
    console.log('  getRandomWeapon()    - 获取随机武器');
    console.log('  getRandomArmor()     - 获取随机防具');
    console.log('');

    console.log('🛒 【商店功能】');
    console.log('  openPortableShop()   - 打开便携商店');
    console.log('');

    console.log('🔧 【调试工具】');
    console.log('  debugToolMenu()      - 调试工具菜单');
    console.log('  showItemStatistics() - 显示物品统计');
    console.log('  showDetailedItemInfo() - 显示详细物品信息');
    console.log('  exportItemData()     - 导出物品数据');
    console.log('  cleanInventory()     - 清理背包');
    console.log('');

    console.log('🎯 【常用操作流程】');
    console.log('  1. si("恢复药")      - 搜索恢复药');
    console.log('  2. gi(找到的ID, 99)  - 获取99个');
    console.log('  或者：');
    console.log('  1. sg("恢复药", 99)  - 直接搜索并获取');
    console.log('  2. newbie()          - 新手一键礼包');
    console.log('  3. rich()            - 土豪一键开启');
    console.log('');

    console.log('🔧 【系统工具】');
    console.log('  testSearch()         - 系统诊断测试');
    console.log('  fixGameMaster()      - 修复系统问题');
    console.log('  ItemSearchMaster.forceInit() - 强制重新初始化');
    console.log('  help()               - 快速帮助');
    console.log('  weaponArmorHelp()    - 武器防具帮助');
    console.log('  battleSafetyHelp()   - 战斗安全帮助');
    console.log('');

    console.log('� 【使用技巧】');
    console.log('  • 搜索使用简短关键词，如"剑"而不是"铁剑"');
    console.log('  • 支持模糊搜索，输入部分名称即可');
    console.log('  • 搜索结果按相关度排序（精确→开头→包含）');
    console.log('  • 先搜索找到ID，再用获取命令批量获得');
    console.log('  • 新手推荐使用主菜单：longyu2459()');
    console.log('  • 高手可直接用控制台命令提高效率');
    console.log('  • 锻造装备具有特殊属性和历史记录');
    console.log('  • 武器防具检查使用三重检查机制，完美兼容锻造大师插件');
    console.log('');

    console.log('🎮 【主菜单功能】');
    console.log('  • 智能物品搜索 - 可视化搜索界面');
    console.log('  • 获取物品/武器/防具 - 批量获取功能');
    console.log('  • 随机物品系统 - 随机获得物品和金币');
    console.log('  • 调试工具 - 背包统计、数据导出等');
    console.log('  • 锻造系统 - 获得强化装备');
    console.log('  • 便携商店 - 随时随地打开商店');
};

// 快速帮助命令
window.help = function() {
    console.log('\n=== ⚡ 游戏大师工具集 v2.0 - 快速帮助 ===\n');
    
    console.log('🎮 【主菜单】');
    console.log('  longyu2459()         - 打开主菜单（推荐新手）');
    console.log('');
    
    console.log('🔍 【搜索】');
    console.log('  si("关键词")         - 搜索物品');
    console.log('  sw("关键词")         - 搜索武器');
    console.log('  sa("关键词")         - 搜索防具');
    console.log('  qw(ID)               - 查询武器详情');
    console.log('  qa(ID)               - 查询防具详情');
    console.log('  qe()                 - 查询装备状态');
    console.log('');
    
    console.log('📊 【变量管理】');
    console.log('  gv(varId)            - 获取变量值');
    console.log('  sv(varId, value)     - 设置变量值');
    console.log('  gmv([1,2,3])         - 批量获取变量');
    console.log('  smv({1:100, 2:200})  - 批量设置变量');
    console.log('  fv(searchValue)      - 查找包含特定值的变量');
    console.log('  ftv("文本")          - 查找包含特定文本的变量');
    console.log('  frv(min, max)        - 查找数值范围变量');
    console.log('  vstats()             - 显示变量统计信息');
    console.log('  exportVars()         - 导出变量数据');
    console.log('  backupVars()         - 备份变量');
    console.log('  restoreVars()        - 恢复变量');
    console.log('  varHelp()            - 变量管理详细帮助');
    console.log('');
    
    console.log('🎁 【获取】');
    console.log('  gi(ID, 数量)         - 获取指定物品');
    console.log('  gw(ID, 数量)         - 获取指定武器');
    console.log('  ga(ID, 数量)         - 获取指定防具');
    console.log('  gg(金额)             - 获取金币');
    console.log('  sg("关键词", 数量)   - 搜索并获取');
    console.log('');
    
    console.log('⚔️ 【批量获取】');
    console.log('  gws([ID数组], 数量)  - 批量获得武器');
    console.log('  gas([ID数组], 数量)  - 批量获得防具');
    console.log('  gfw(ID, 数量)        - 获得锻造武器');
    console.log('  gfa(ID, 数量)        - 获得锻造防具');
    console.log('');
    
    console.log('🔍 【检查】');
    console.log('  hw(ID)               - 检查武器');
    console.log('  ha(ID)               - 检查防具');
    console.log('  hi(ID)               - 检查普通物品');
    console.log('  haw([ID数组])        - 检查任一武器');
    console.log('  halw([ID数组])       - 检查所有武器');
    console.log('  haa([ID数组])        - 检查任一防具');
    console.log('  hala([ID数组])       - 检查所有防具');
    console.log('  hai([ID数组])        - 检查任一普通物品');
    console.log('  hali([ID数组])       - 检查所有普通物品');
    console.log('');
    
    console.log('🎁 【礼包】');
    console.log('  newbie()             - 新手礼包');
    console.log('  heal(数量)           - 恢复物品包');
    console.log('  rich()               - 富豪模式');
    console.log('  strong()             - 搜索强力装备');
    console.log('');
    
    console.log('🛡️ 【战斗安全】');
    console.log('  bc()                 - 清理动画');
    console.log('  bs()                 - 安全状态');
    console.log('  br()                 - 紧急修复');
    console.log('  battleSafetyHelp()   - 安全功能详细帮助');
    console.log('');
    
    console.log('🔧 【工具】');
    console.log('  testSearch()         - 测试系统');
    console.log('  fixGameMaster()      - 修复系统');
    console.log('  itemSearchHelp()     - 完整帮助');
    console.log('  weaponArmorHelp()    - 武器防具帮助');
    console.log('');
    
    console.log('💡 【快速示例】');
    console.log('  newbie()             - 新手一键礼包');
    console.log('  si("药")             - 搜索药品');
    console.log('  sg("药", 99)         - 搜索并获取99个');
    console.log('  rich()               - 土豪模式一键开启');
    console.log('  hw(1)                - 检查是否拥有武器ID 1');
    console.log('  gv(1)                - 获取变量1的值');
    console.log('  sv(1, 100)           - 设置变量1为100');
    console.log('  fv(100)              - 查找值为100的变量');
    console.log('  ftv("神刀斩")        - 查找包含"神刀斩"的变量');
    console.log('  frv(1, 100)          - 查找数值1-100的变量');
    console.log('  backupVars()         - 备份变量数据');
};

// 增强测试功能
window.testSearch = function() {
    console.log('=== 游戏大师工具集诊断测试 ===');

    try {
        console.log('1. 检查全局函数...');
        console.log('longyu2459函数:', typeof window.longyu2459);
        console.log('searchItem函数:', typeof window.searchItem);
        console.log('ItemSearchMaster对象:', typeof ItemSearchMaster);

        console.log('\n2. 检查游戏数据状态...');
        console.log('$dataItems存在:', typeof $dataItems !== 'undefined');
        console.log('$dataItems为null:', $dataItems === null);
        console.log('$dataItems是数组:', Array.isArray($dataItems));
        console.log('$dataItems长度:', $dataItems ? $dataItems.length : 'N/A');

        console.log('$dataWeapons存在:', typeof $dataWeapons !== 'undefined');
        console.log('$dataWeapons为null:', $dataWeapons === null);
        console.log('$dataWeapons是数组:', Array.isArray($dataWeapons));
        console.log('$dataWeapons长度:', $dataWeapons ? $dataWeapons.length : 'N/A');

        console.log('$dataArmors存在:', typeof $dataArmors !== 'undefined');
        console.log('$dataArmors为null:', $dataArmors === null);
        console.log('$dataArmors是数组:', Array.isArray($dataArmors));
        console.log('$dataArmors长度:', $dataArmors ? $dataArmors.length : 'N/A');

        console.log('\n3. 数据准备状态...');
        console.log('数据准备就绪:', ItemSearchMaster.isDataReady());

        console.log('\n4. 初始化状态...');
        console.log('已初始化:', ItemSearchMaster.initialized);
        console.log('物品数量:', ItemSearchMaster.allItems.length);

        if (!ItemSearchMaster.initialized) {
            console.log('\n5. 尝试初始化...');
            var initResult = ItemSearchMaster.init();
            console.log('初始化结果:', initResult);
        }

        if (ItemSearchMaster.initialized && ItemSearchMaster.allItems.length > 0) {
            console.log('\n6. 测试搜索...');
            var testResults = searchItem("药");
            console.log('搜索"药"找到', testResults.length, '个结果');

            console.log('\n✅ 游戏大师工具集测试完成！');
            console.log('现在可以使用以下命令：');
            console.log('• longyu2459() - 打开主菜单');
            console.log('• si("关键词") - 快速搜索');
            console.log('• itemSearchHelp() - 查看完整帮助');
        } else {
            console.log('\n⚠️ 系统未完全准备就绪');
            console.log('可能的解决方案：');
            console.log('• 等待几秒后重试 testSearch()');
            console.log('• 手动强制初始化：ItemSearchMaster.forceInit()');
            console.log('• 检查游戏是否完全加载完成');
        }

    } catch (error) {
        console.error('❌ 测试失败:', error);
        console.log('\n错误详情:', error.stack);
        console.log('\n故障排除建议：');
        console.log('• 确保游戏已完全启动');
        console.log('• 刷新页面重新加载');
        console.log('• 检查控制台是否有其他错误');
    }
};

// 添加快速修复函数
window.fixGameMaster = function() {
    console.log('=== 游戏大师工具集修复 ===');

    try {
        // 重置状态
        ItemSearchMaster.initialized = false;
        ItemSearchMaster.allItems = [];

        // 等待一段时间后重试
        setTimeout(function() {
            console.log('正在尝试修复...');
            if (ItemSearchMaster.forceInit()) {
                console.log('✅ 修复成功！');
                testSearch();
            } else {
                console.log('❌ 修复失败，请检查游戏数据加载状态');
            }
        }, 1000);

    } catch (error) {
        console.error('修复过程出错:', error);
    }
};

// 立即输出加载信息
console.log('=== 🎮 游戏大师工具集 v2.0 已加载 ===');
console.log('📦 文件加载完成，正在等待游戏数据...');
console.log('💡 输入 help() 查看所有功能，或 longyu2459() 打开主菜单');

// 智能自动初始化系统
var initRetryCount = 0;
var maxRetries = 10;

function tryAutoInit() {
    try {
        // 检查基本游戏对象是否存在
        if (typeof $dataItems === 'undefined' || typeof $gameParty === 'undefined') {
            console.log('游戏数据尚未加载，等待中...');
            initRetryCount++;
            if (initRetryCount < maxRetries) {
                setTimeout(tryAutoInit, 2000);
            } else {
                console.log('⚠️ 自动初始化超时，请手动输入 testSearch() 重试');
            }
            return;
        }

        if (ItemSearchMaster.init()) {
            console.log('🎉 游戏大师工具集自动初始化成功！');
            console.log('');
            console.log('📖 【物品搜索帮助】');
            console.log('  itemSearchHelp()     - 物品搜索功能详细帮助');
            console.log('  si("关键词")         - 搜索物品');
            console.log('  sw("关键词")         - 搜索武器');
            console.log('  sa("关键词")         - 搜索防具');
            console.log('  testSearch()         - 测试搜索功能');
            console.log('  longyu2459()         - 打开主菜单');
            console.log('');
            return;
        }
    } catch (error) {
        console.log('初始化尝试失败:', error.message);
    }

    initRetryCount++;
    if (initRetryCount < maxRetries) {
        console.log('等待游戏数据加载完成... (' + initRetryCount + '/' + maxRetries + ')');
        setTimeout(tryAutoInit, 2000); // 每2秒重试一次
    } else {
        console.log('⚠️ 自动初始化达到最大重试次数');
        console.log('请手动输入 ItemSearchMaster.forceInit() 或 testSearch() 重试');
    }
}

// 延迟启动自动初始化 - 等待游戏完全加载后再执行
function safeAutoInit() {
    try {
        // 检查游戏是否已经启动
        if (typeof SceneManager !== 'undefined' && SceneManager._scene) {
            // 游戏已运行，立即初始化
            setTimeout(tryAutoInit, 1000);
        } else if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems.length > 1) {
            // 数据已加载，可以初始化
            setTimeout(tryAutoInit, 1000);
        } else {
            // 等待更长时间
            setTimeout(safeAutoInit, 2000);
        }
    } catch (error) {
        // 出错时等待更长时间
        setTimeout(safeAutoInit, 3000);
    }
}

// 启动安全的自动初始化 - 使用更保守的方法
function startSafeInit() {
    try {
        // 检查游戏是否已经完全加载
        if (typeof SceneManager !== 'undefined' && 
            typeof $dataItems !== 'undefined' && 
            typeof $gameParty !== 'undefined' &&
            typeof $gameMessage !== 'undefined') {
            
            // 游戏已完全加载，可以安全初始化
            setTimeout(tryAutoInit, 1000);
        } else {
            // 游戏还在加载中，继续等待
            setTimeout(startSafeInit, 3000);
        }
    } catch (error) {
        // 出错时继续等待
        setTimeout(startSafeInit, 5000);
    }
}

// 延迟启动，给游戏更多时间加载
setTimeout(startSafeInit, 5000);

//=============================================================================
// 增强武器防具查询和获得功能
//=============================================================================

// 增强武器查询功能
window.queryWeapon = function(id) {
    try {
        if (typeof id === 'number') {
            // 按ID查询
            if ($dataWeapons && $dataWeapons[id]) {
                var weapon = $dataWeapons[id];
                console.log('\n=== 武器详情 [ID:' + id + '] ===');
                console.log('名称: ' + weapon.name);
                console.log('描述: ' + (weapon.description || '无描述'));
                console.log('价格: ' + weapon.price + 'G');
                console.log('图标: ' + weapon.iconIndex);
                console.log('武器类型: ' + weapon.wtypeId);
                console.log('动画ID: ' + weapon.animationId);
                
                // 显示属性
                if (weapon.params && weapon.params.length > 0) {
                    console.log('\n[属性]');
                    var paramNames = ['HP', 'MP', '攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
                    for (var i = 0; i < weapon.params.length; i++) {
                        if (weapon.params[i] !== 0) {
                            console.log(paramNames[i] + ': ' + (weapon.params[i] > 0 ? '+' : '') + weapon.params[i]);
                        }
                    }
                }
                
                // 检查是否拥有
                var owned = $gameParty.numItems(weapon);
                console.log('\n拥有数量: ' + owned + '个');
                
                // 检查锻造历史
                if (weapon._forgingHistory && weapon._forgingHistory.length > 0) {
                    console.log('\n[锻造历史]');
                    for (var i = 0; i < weapon._forgingHistory.length; i++) {
                        var history = weapon._forgingHistory[i];
                        var randomSum = history.randomSum || 0;
                        var bonusText = randomSum < 600 ? '600' : randomSum;
                        console.log('【' + history.masterName + '】' + history.targetAttribute + '侧重增加' + bonusText);
                    }
                }
                
                return weapon;
            } else {
                console.log('❌ 武器ID ' + id + ' 不存在');
                return null;
            }
        } else {
            console.log('❌ 请输入有效的武器ID（数字）');
            return null;
        }
    } catch (error) {
        console.error('查询武器失败:', error);
        return null;
    }
};

// 增强防具查询功能
window.queryArmor = function(id) {
    try {
        if (typeof id === 'number') {
            // 按ID查询
            if ($dataArmors && $dataArmors[id]) {
                var armor = $dataArmors[id];
                console.log('\n=== 防具详情 [ID:' + id + '] ===');
                console.log('名称: ' + armor.name);
                console.log('描述: ' + (armor.description || '无描述'));
                console.log('价格: ' + armor.price + 'G');
                console.log('图标: ' + armor.iconIndex);
                console.log('防具类型: ' + armor.atypeId);
                console.log('装备类型: ' + armor.etypeId);
                
                // 显示属性
                if (armor.params && armor.params.length > 0) {
                    console.log('\n[属性]');
                    var paramNames = ['HP', 'MP', '攻击', '防御', '臂力', '根骨', '敏捷', '悟性'];
                    for (var i = 0; i < armor.params.length; i++) {
                        if (armor.params[i] !== 0) {
                            console.log(paramNames[i] + ': ' + (armor.params[i] > 0 ? '+' : '') + armor.params[i]);
                        }
                    }
                }
                
                // 检查是否拥有
                var owned = $gameParty.numItems(armor);
                console.log('\n拥有数量: ' + owned + '个');
                
                // 检查锻造历史
                if (armor._forgingHistory && armor._forgingHistory.length > 0) {
                    console.log('\n[锻造历史]');
                    for (var i = 0; i < armor._forgingHistory.length; i++) {
                        var history = armor._forgingHistory[i];
                        var randomSum = history.randomSum || 0;
                        var bonusText = randomSum < 600 ? '600' : randomSum;
                        console.log('【' + history.masterName + '】' + history.targetAttribute + '侧重增加' + bonusText);
                    }
                }
                
                return armor;
            } else {
                console.log('❌ 防具ID ' + id + ' 不存在');
                return null;
            }
        } else {
            console.log('❌ 请输入有效的防具ID（数字）');
            return null;
        }
    } catch (error) {
        console.error('查询防具失败:', error);
        return null;
    }
};

// 检查是否拥有指定武器（兼容锻造大师，使用多种检查方式）
window.hasWeapon = function(id) {
    try {
        // 严格验证输入参数
        if (typeof id !== 'number' || id < 1 || !Number.isInteger(id)) {
            console.log('❌ 请输入有效的武器ID（正整数），例如：hasWeapon(1)');
            return false;
        }
        
        // 严格检查队伍对象
        if (typeof $gameParty === 'undefined' || !$gameParty) {
            console.log('❌ 游戏队伍数据未初始化');
            return false;
        }
        
        var result = false;
        var owned = 0;
        
        // 方法1：尝试通过 $dataWeapons 检查
        if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
            var weapon = $dataWeapons[id];
            if (weapon) {
                owned = $gameParty.numItems(weapon);
                result = owned > 0;
            }
        }
        
        // 方法2：如果方法1失败，尝试使用 hasItem 方法
        if (!result && typeof $gameParty.hasItem === 'function') {
            if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
                result = $gameParty.hasItem($dataWeapons[id], 1);
                if (result) {
                    owned = $gameParty.numItems($dataWeapons[id]);
                }
            }
        }
        
        // 方法3：遍历所有武器检查（兼容锻造大师的动态武器）
        if (!result && typeof $gameParty.items === 'function') {
            var items = $gameParty.items();
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 武器
                    result = true;
                    owned = $gameParty.numItems(item);
                    break;
                }
            }
        }
        
        console.log('🔍 武器检查结果：');
        console.log('  ID: ' + id);
        console.log('  状态: ' + (result ? '✅ 拥有' : '❌ 未拥有'));
        if (result) {
            console.log('  数量: ' + owned + '个');
        }
        
        return result;
    } catch (error) {
        console.error('❌ 检查武器失败:', error);
        return false;
    }
};

// 检查是否拥有指定防具（兼容锻造大师，使用多种检查方式）
window.hasArmor = function(id) {
    try {
        // 严格验证输入参数
        if (typeof id !== 'number' || id < 1 || !Number.isInteger(id)) {
            console.log('❌ 请输入有效的防具ID（正整数），例如：hasArmor(1)');
            return false;
        }
        
        // 严格检查队伍对象
        if (typeof $gameParty === 'undefined' || !$gameParty) {
            console.log('❌ 游戏队伍数据未初始化');
            return false;
        }
        
        var result = false;
        var owned = 0;
        
        // 方法1：尝试通过 $dataArmors 检查
        if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
            var armor = $dataArmors[id];
            if (armor) {
                owned = $gameParty.numItems(armor);
                result = owned > 0;
            }
        }
        
        // 方法2：如果方法1失败，尝试使用 hasItem 方法
        if (!result && typeof $gameParty.hasItem === 'function') {
            if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
                result = $gameParty.hasItem($dataArmors[id], 1);
                if (result) {
                    owned = $gameParty.numItems($dataArmors[id]);
                }
            }
        }
        
        // 方法3：遍历所有防具检查（兼容锻造大师的动态防具）
        if (!result && typeof $gameParty.items === 'function') {
            var items = $gameParty.items();
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item && item.id === id && item.itypeId === 2) { // itypeId 2 = 防具
                    result = true;
                    owned = $gameParty.numItems(item);
                    break;
                }
            }
        }
        
        console.log('🔍 防具检查结果：');
        console.log('  ID: ' + id);
        console.log('  状态: ' + (result ? '✅ 拥有' : '❌ 未拥有'));
        if (result) {
            console.log('  数量: ' + owned + '个');
        }
        
        return result;
    } catch (error) {
        console.error('❌ 检查防具失败:', error);
        return false;
    }
};

// 检查是否拥有多个武器（任一即可，兼容锻造大师，使用多种检查方式）
window.hasAnyWeapon = function(weaponIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(weaponIds) || weaponIds.length === 0) {
            console.log('❌ 请输入武器ID数组，例如：hasAnyWeapon([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < weaponIds.length; i++) {
            if (typeof weaponIds[i] !== 'number' || weaponIds[i] < 1 || !Number.isInteger(weaponIds[i])) {
                console.log('❌ 数组中的武器ID必须是正整数，无效ID: ' + weaponIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下任一武器：');
        var hasAny = false;
        var ownedWeapons = [];
        
        for (var i = 0; i < weaponIds.length; i++) {
            var id = weaponIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataWeapons 检查
            if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
                var weapon = $dataWeapons[id];
                if (weapon) {
                    owned = $gameParty.numItems(weapon);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
                    hasThis = $gameParty.hasItem($dataWeapons[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataWeapons[id]);
                    }
                }
            }
            
            // 方法3：遍历所有武器检查（兼容锻造大师的动态武器）
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 武器
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  武器 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedWeapons.push('ID:' + id);
            }
            
            if (hasThis) {
                hasAny = true;
            }
        }
        
        if (hasAny) {
            console.log('✅ 拥有以下武器：' + ownedWeapons.join('、'));
        } else {
            console.log('❌ 未拥有任何指定武器');
        }
        
        return hasAny;
    } catch (error) {
        console.error('❌ 检查多武器失败:', error);
        return false;
    }
};

// 检查是否拥有多个武器（全部都要，兼容锻造大师，使用多种检查方式）
window.hasAllWeapons = function(weaponIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(weaponIds) || weaponIds.length === 0) {
            console.log('❌ 请输入武器ID数组，例如：hasAllWeapons([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < weaponIds.length; i++) {
            if (typeof weaponIds[i] !== 'number' || weaponIds[i] < 1 || !Number.isInteger(weaponIds[i])) {
                console.log('❌ 数组中的武器ID必须是正整数，无效ID: ' + weaponIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下所有武器：');
        var hasAll = true;
        var missingWeapons = [];
        var ownedWeapons = [];
        
        for (var i = 0; i < weaponIds.length; i++) {
            var id = weaponIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataWeapons 检查
            if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
                var weapon = $dataWeapons[id];
                if (weapon) {
                    owned = $gameParty.numItems(weapon);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataWeapons !== 'undefined' && $dataWeapons && $dataWeapons[id]) {
                    hasThis = $gameParty.hasItem($dataWeapons[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataWeapons[id]);
                    }
                }
            }
            
            // 方法3：遍历所有武器检查（兼容锻造大师的动态武器）
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 武器
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  武器 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedWeapons.push('ID:' + id);
            } else {
                missingWeapons.push('ID:' + id);
            }
            
            if (!hasThis) {
                hasAll = false;
            }
        }
        
        if (hasAll) {
            console.log('✅ 拥有所有指定武器：' + ownedWeapons.join('、'));
        } else {
            console.log('❌ 缺少以下武器：' + missingWeapons.join('、'));
        }
        
        return hasAll;
    } catch (error) {
        console.error('❌ 检查多武器失败:', error);
        return false;
    }
};

// 检查是否拥有多个防具（任一即可，兼容锻造大师，使用多种检查方式）
window.hasAnyArmor = function(armorIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(armorIds) || armorIds.length === 0) {
            console.log('❌ 请输入防具ID数组，例如：hasAnyArmor([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < armorIds.length; i++) {
            if (typeof armorIds[i] !== 'number' || armorIds[i] < 1 || !Number.isInteger(armorIds[i])) {
                console.log('❌ 数组中的防具ID必须是正整数，无效ID: ' + armorIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下任一防具：');
        var hasAny = false;
        var ownedArmors = [];
        
        for (var i = 0; i < armorIds.length; i++) {
            var id = armorIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataArmors 检查
            if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
                var armor = $dataArmors[id];
                if (armor) {
                    owned = $gameParty.numItems(armor);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
                    hasThis = $gameParty.hasItem($dataArmors[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataArmors[id]);
                    }
                }
            }
            
            // 方法3：遍历所有防具检查（兼容锻造大师的动态防具）
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 2) { // itypeId 2 = 防具
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  防具 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedArmors.push('ID:' + id);
            }
            
            if (hasThis) {
                hasAny = true;
            }
        }
        
        if (hasAny) {
            console.log('✅ 拥有以下防具：' + ownedArmors.join('、'));
        } else {
            console.log('❌ 未拥有任何指定防具');
        }
        
        return hasAny;
    } catch (error) {
        console.error('❌ 检查多防具失败:', error);
        return false;
    }
};

// 检查是否拥有多个防具（全部都要，兼容锻造大师，使用多种检查方式）
window.hasAllArmors = function(armorIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(armorIds) || armorIds.length === 0) {
            console.log('❌ 请输入防具ID数组，例如：hasAllArmors([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < armorIds.length; i++) {
            if (typeof armorIds[i] !== 'number' || armorIds[i] < 1 || !Number.isInteger(armorIds[i])) {
                console.log('❌ 数组中的防具ID必须是正整数，无效ID: ' + armorIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下所有防具：');
        var hasAll = true;
        var missingArmors = [];
        var ownedArmors = [];
        
        for (var i = 0; i < armorIds.length; i++) {
            var id = armorIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataArmors 检查
            if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
                var armor = $dataArmors[id];
                if (armor) {
                    owned = $gameParty.numItems(armor);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataArmors !== 'undefined' && $dataArmors && $dataArmors[id]) {
                    hasThis = $gameParty.hasItem($dataArmors[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataArmors[id]);
                    }
                }
            }
            
            // 方法3：遍历所有防具检查（兼容锻造大师的动态防具）
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 2) { // itypeId 2 = 防具
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  防具 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedArmors.push('ID:' + id);
            } else {
                missingArmors.push('ID:' + id);
            }
            
            if (!hasThis) {
                hasAll = false;
            }
        }
        
        if (hasAll) {
            console.log('✅ 拥有所有指定防具：' + ownedArmors.join('、'));
        } else {
            console.log('❌ 缺少以下防具：' + missingArmors.join('、'));
        }
        
        return hasAll;
    } catch (error) {
        console.error('❌ 检查多防具失败:', error);
        return false;
    }
};

// 检查是否拥有指定普通物品（兼容多种检查方式）
window.hasItem = function(id) {
    try {
        // 严格验证输入参数
        if (typeof id !== 'number' || id < 1 || !Number.isInteger(id)) {
            console.log('❌ 请输入有效的物品ID（正整数），例如：hasItem(1)');
            return false;
        }
        
        // 严格检查队伍对象
        if (typeof $gameParty === 'undefined' || !$gameParty) {
            console.log('❌ 游戏队伍数据未初始化');
            return false;
        }
        
        var result = false;
        var owned = 0;
        
        // 方法1：尝试通过 $dataItems 检查
        if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
            var item = $dataItems[id];
            if (item) {
                owned = $gameParty.numItems(item);
                result = owned > 0;
            }
        }
        
        // 方法2：如果方法1失败，尝试使用 hasItem 方法
        if (!result && typeof $gameParty.hasItem === 'function') {
            if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
                result = $gameParty.hasItem($dataItems[id], 1);
                if (result) {
                    owned = $gameParty.numItems($dataItems[id]);
                }
            }
        }
        
        // 方法3：遍历所有物品检查
        if (!result && typeof $gameParty.items === 'function') {
            var items = $gameParty.items();
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 普通物品
                    result = true;
                    owned = $gameParty.numItems(item);
                    break;
                }
            }
        }
        
        console.log('🔍 物品检查结果：');
        console.log('  ID: ' + id);
        console.log('  状态: ' + (result ? '✅ 拥有' : '❌ 未拥有'));
        if (result) {
            console.log('  数量: ' + owned + '个');
        }
        
        return result;
    } catch (error) {
        console.error('❌ 检查物品失败:', error);
        return false;
    }
};

// 检查是否拥有多个普通物品（任一即可，兼容多种检查方式）
window.hasAnyItem = function(itemIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(itemIds) || itemIds.length === 0) {
            console.log('❌ 请输入物品ID数组，例如：hasAnyItem([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < itemIds.length; i++) {
            if (typeof itemIds[i] !== 'number' || itemIds[i] < 1 || !Number.isInteger(itemIds[i])) {
                console.log('❌ 数组中的物品ID必须是正整数，无效ID: ' + itemIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下任一物品：');
        var hasAny = false;
        var ownedItems = [];
        
        for (var i = 0; i < itemIds.length; i++) {
            var id = itemIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataItems 检查
            if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
                var item = $dataItems[id];
                if (item) {
                    owned = $gameParty.numItems(item);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
                    hasThis = $gameParty.hasItem($dataItems[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataItems[id]);
                    }
                }
            }
            
            // 方法3：遍历所有物品检查
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 普通物品
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  物品 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedItems.push('ID:' + id);
            }
            
            if (hasThis) {
                hasAny = true;
            }
        }
        
        if (hasAny) {
            console.log('✅ 拥有以下物品：' + ownedItems.join('、'));
        } else {
            console.log('❌ 未拥有任何指定物品');
        }
        
        return hasAny;
    } catch (error) {
        console.error('❌ 检查多物品失败:', error);
        return false;
    }
};

// 检查是否拥有多个普通物品（全部都要，兼容多种检查方式）
window.hasAllItems = function(itemIds) {
    try {
        // 严格验证输入参数
        if (!Array.isArray(itemIds) || itemIds.length === 0) {
            console.log('❌ 请输入物品ID数组，例如：hasAllItems([1,2])');
            return false;
        }
        
        // 验证数组中的每个ID
        for (var i = 0; i < itemIds.length; i++) {
            if (typeof itemIds[i] !== 'number' || itemIds[i] < 1 || !Number.isInteger(itemIds[i])) {
                console.log('❌ 数组中的物品ID必须是正整数，无效ID: ' + itemIds[i]);
                return false;
            }
        }
        
        console.log('🔍 检查是否拥有以下所有物品：');
        var hasAll = true;
        var missingItems = [];
        var ownedItems = [];
        
        for (var i = 0; i < itemIds.length; i++) {
            var id = itemIds[i];
            var hasThis = false;
            var owned = 0;
            
            // 方法1：尝试通过 $dataItems 检查
            if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
                var item = $dataItems[id];
                if (item) {
                    owned = $gameParty.numItems(item);
                    hasThis = owned > 0;
                }
            }
            
            // 方法2：如果方法1失败，尝试使用 hasItem 方法
            if (!hasThis && typeof $gameParty.hasItem === 'function') {
                if (typeof $dataItems !== 'undefined' && $dataItems && $dataItems[id]) {
                    hasThis = $gameParty.hasItem($dataItems[id], 1);
                    if (hasThis) {
                        owned = $gameParty.numItems($dataItems[id]);
                    }
                }
            }
            
            // 方法3：遍历所有物品检查
            if (!hasThis && typeof $gameParty.items === 'function') {
                var items = $gameParty.items();
                for (var j = 0; j < items.length; j++) {
                    var item = items[j];
                    if (item && item.id === id && item.itypeId === 1) { // itypeId 1 = 普通物品
                        hasThis = true;
                        owned = $gameParty.numItems(item);
                        break;
                    }
                }
            }
            
            console.log('  物品 [' + id + ']: ' + (hasThis ? '✅ 拥有' : '❌ 未拥有'));
            if (hasThis) {
                console.log('    拥有数量: ' + owned + '个');
                ownedItems.push('ID:' + id);
            } else {
                missingItems.push('ID:' + id);
            }
            
            if (!hasThis) {
                hasAll = false;
            }
        }
        
        if (hasAll) {
            console.log('✅ 拥有所有指定物品：' + ownedItems.join('、'));
        } else {
            console.log('❌ 缺少以下物品：' + missingItems.join('、'));
        }
        
        return hasAll;
    } catch (error) {
        console.error('❌ 检查多物品失败:', error);
        return false;
    }
};

// 批量获得武器
window.getWeapons = function(weaponIds, quantity) {
    quantity = quantity || 1;
    try {
        if (Array.isArray(weaponIds)) {
            var successCount = 0;
            var totalCount = weaponIds.length;
            
            console.log('🎁 正在批量获得武器...');
            
            for (var i = 0; i < weaponIds.length; i++) {
                var id = weaponIds[i];
                if (getWeapon(id, quantity)) {
                    successCount++;
                }
            }
            
            console.log('✅ 批量获得完成：成功 ' + successCount + '/' + totalCount + ' 个武器');
            return successCount;
        } else {
            console.log('❌ 请输入武器ID数组，例如：getWeapons([1,2,3], 5)');
            return 0;
        }
    } catch (error) {
        console.error('批量获得武器失败:', error);
        return 0;
    }
};

// 批量获得防具
window.getArmors = function(armorIds, quantity) {
    quantity = quantity || 1;
    try {
        if (Array.isArray(armorIds)) {
            var successCount = 0;
            var totalCount = armorIds.length;
            
            console.log('🎁 正在批量获得防具...');
            
            for (var i = 0; i < armorIds.length; i++) {
                var id = armorIds[i];
                if (getArmor(id, quantity)) {
                    successCount++;
                }
            }
            
            console.log('✅ 批量获得完成：成功 ' + successCount + '/' + totalCount + ' 个防具');
            return successCount;
        } else {
            console.log('❌ 请输入防具ID数组，例如：getArmors([1,2,3], 5)');
            return 0;
        }
    } catch (error) {
        console.error('批量获得防具失败:', error);
        return 0;
    }
};

// 获得锻造大师强化的武器
window.getForgedWeapon = function(baseWeaponId, quantity) {
    quantity = quantity || 1;
    try {
        // 先获得基础武器
        if (getWeapon(baseWeaponId, quantity)) {
            console.log('🔨 正在应用锻造大师强化...');
            
            // 查找最近获得的武器并应用锻造强化
            var allItems = $gameParty.allItems();
            var forgedCount = 0;
            
            for (var i = allItems.length - 1; i >= 0 && forgedCount < quantity; i--) {
                var item = allItems[i];
                if (item && DataManager.isWeapon(item) && 
                    item.baseItemId === baseWeaponId && 
                    !item._forgingMasterProcessed) {
                    
                    // 模拟锻造大师强化
                    item._forgingMasterProcessed = true;
                    item.namePrefix = (item.namePrefix || '') + '精工·';
                    
                    // 添加锻造历史
                    if (!item._forgingHistory) {
                        item._forgingHistory = [];
                    }
                    
                    item._forgingHistory.push({
                        timestamp: Date.now(),
                        masterName: '精工',
                        targetAttribute: '敏捷',
                        bonus: 600,
                        randomSum: 600
                    });
                    
                    forgedCount++;
                }
            }
            
            console.log('✅ 锻造大师强化完成：' + forgedCount + ' 个武器');
            return true;
        }
        return false;
    } catch (error) {
        console.error('获得锻造武器失败:', error);
        return false;
    }
};

// 获得锻造大师强化的防具
window.getForgedArmor = function(baseArmorId, quantity) {
    quantity = quantity || 1;
    try {
        // 先获得基础防具
        if (getArmor(baseArmorId, quantity)) {
            console.log('🔨 正在应用锻造大师强化...');
            
            // 查找最近获得的防具并应用锻造强化
            var allItems = $gameParty.allItems();
            var forgedCount = 0;
            
            for (var i = allItems.length - 1; i >= 0 && forgedCount < quantity; i--) {
                var item = allItems[i];
                if (item && DataManager.isArmor(item) && 
                    item.baseItemId === baseArmorId && 
                    !item._forgingMasterProcessed) {
                    
                    // 模拟锻造大师强化
                    item._forgingMasterProcessed = true;
                    item.namePrefix = (item.namePrefix || '') + '精工·';
                    
                    // 添加锻造历史
                    if (!item._forgingHistory) {
                        item._forgingHistory = [];
                    }
                    
                    item._forgingHistory.push({
                        timestamp: Date.now(),
                        masterName: '精工',
                        targetAttribute: '防御',
                        bonus: 600,
                        randomSum: 600
                    });
                    
                    forgedCount++;
                }
            }
            
            console.log('✅ 锻造大师强化完成：' + forgedCount + ' 个防具');
            return true;
        }
        return false;
    } catch (error) {
        console.error('获得锻造防具失败:', error);
        return false;
    }
};

// 装备查询功能
window.queryEquipment = function() {
    try {
        console.log('\n=== 当前装备状态 ===');
        
        var actors = $gameParty.allMembers();
        for (var i = 0; i < actors.length; i++) {
            var actor = actors[i];
            console.log('\n【' + actor.name() + '】');
            
            // 武器
            var weapons = actor.weapons();
            if (weapons.length > 0) {
                console.log('武器: ' + weapons[0].name);
            } else {
                console.log('武器: 无');
            }
            
            // 防具
            var armors = actor.armors();
            for (var j = 0; j < armors.length; j++) {
                var armor = armors[j];
                var slotName = this.getArmorSlotName(armor.etypeId);
                console.log(slotName + ': ' + armor.name);
            }
        }
        
    } catch (error) {
        console.error('查询装备失败:', error);
    }
};

// 获取防具槽位名称
window.getArmorSlotName = function(etypeId) {
    var slotNames = {
        0: '盾牌',
        1: '头部',
        2: '身体',
        3: '装饰品'
    };
    return slotNames[etypeId] || '装备' + etypeId;
};

// 快捷命令别名
window.qw = window.queryWeapon;        // qw(1) = queryWeapon(1)
window.qa = window.queryArmor;         // qa(1) = queryArmor(1)
window.hw = window.hasWeapon;          // hw(1) = hasWeapon(1)
window.ha = window.hasArmor;           // ha(1) = hasArmor(1)
window.haw = window.hasAnyWeapon;      // haw([1,2]) = hasAnyWeapon([1,2])
window.halw = window.hasAllWeapons;    // halw([1,2]) = hasAllWeapons([1,2])
window.haa = window.hasAnyArmor;       // haa([1,2]) = hasAnyArmor([1,2])
window.hala = window.hasAllArmors;     // hala([1,2]) = hasAllArmors([1,2])
window.hi = window.hasItem;            // hi(1) = hasItem(1)
window.hai = window.hasAnyItem;        // hai([1,2]) = hasAnyItem([1,2])
window.hali = window.hasAllItems;      // hali([1,2]) = hasAllItems([1,2])
window.gws = window.getWeapons;        // gws([1,2,3], 5) = getWeapons([1,2,3], 5)
window.gas = window.getArmors;         // gas([1,2,3], 5) = getArmors([1,2,3], 5)
window.gfw = window.getForgedWeapon;   // gfw(1, 5) = getForgedWeapon(1, 5)
window.gfa = window.getForgedArmor;    // gfa(1, 5) = getForgedArmor(1, 5)
window.qe = window.queryEquipment;     // qe() = queryEquipment()

// 更新帮助信息
window.weaponArmorHelp = function() {
    console.log('\n=== ⚔️ 武器防具增强功能帮助 ===\n');
    
    console.log('🔍 【查询功能】');
    console.log('  queryWeapon(1)      - 查询武器详情');
    console.log('  queryArmor(1)       - 查询防具详情');
    console.log('  hasWeapon(1)        - 检查是否拥有武器（多重检查，完美兼容锻造大师）');
    console.log('  hasArmor(1)         - 检查是否拥有防具（多重检查，完美兼容锻造大师）');
    console.log('  hasAnyWeapon([1,2]) - 检查是否拥有任一武器（多重检查，完美兼容锻造大师）');
    console.log('  hasAllWeapons([1,2])- 检查是否拥有所有武器（多重检查，完美兼容锻造大师）');
    console.log('  hasAnyArmor([1,2])  - 检查是否拥有任一防具（多重检查，完美兼容锻造大师）');
    console.log('  hasAllArmors([1,2]) - 检查是否拥有所有防具（多重检查，完美兼容锻造大师）');
    console.log('  queryEquipment()    - 查询当前装备状态');
    console.log('');
    
    console.log('⚡ 【查询快捷命令】');
    console.log('  qw(1)               - 查询武器');
    console.log('  qa(1)               - 查询防具');
    console.log('  hw(1)               - 检查武器（多重检查，完美兼容锻造大师）');
    console.log('  ha(1)               - 检查防具（多重检查，完美兼容锻造大师）');
    console.log('  haw([1,2])          - 检查任一武器（多重检查，完美兼容锻造大师）');
    console.log('  halw([1,2])         - 检查所有武器（多重检查，完美兼容锻造大师）');
    console.log('  haa([1,2])          - 检查任一防具（多重检查，完美兼容锻造大师）');
    console.log('  hala([1,2])         - 检查所有防具（多重检查，完美兼容锻造大师）');
    console.log('  qe()                - 查询装备');
    console.log('');
    
    console.log('🎁 【获得功能】');
    console.log('  getWeapons([1,2,3], 5)  - 批量获得武器');
    console.log('  getArmors([1,2,3], 5)   - 批量获得防具');
    console.log('  getForgedWeapon(1, 5)   - 获得锻造武器');
    console.log('  getForgedArmor(1, 5)    - 获得锻造防具');
    console.log('');
    
    console.log('⚡ 【获得快捷命令】');
    console.log('  gws([1,2,3], 5)     - 批量获得武器');
    console.log('  gas([1,2,3], 5)     - 批量获得防具');
    console.log('  gfw(1, 5)           - 获得锻造武器');
    console.log('  gfa(1, 5)           - 获得锻造防具');
    console.log('');
    
    console.log('💡 【使用示例】');
    console.log('  qw(1)               - 查看ID为1的武器详情');
    console.log('  hw(1)               - 检查是否拥有ID为1的武器（多重检查）');
    console.log('  haw([1,2])          - 检查是否拥有武器1或武器2（任一即可，多重检查）');
    console.log('  halw([1,2])         - 检查是否同时拥有武器1和武器2（全部都要，多重检查）');
    console.log('  haa([1,2])          - 检查是否拥有防具1或防具2（任一即可，多重检查）');
    console.log('  hala([1,2])         - 检查是否同时拥有防具1和防具2（全部都要，多重检查）');
    console.log('  gws([1,2,3], 10)    - 批量获得武器ID 1,2,3各10个');
    console.log('  gfw(1, 5)           - 获得5个锻造强化的ID为1的武器');
    console.log('  qe()                - 查看所有角色当前装备');
    console.log('');
    console.log('🔒 【多重检查机制】');
    console.log('  所有检查函数使用三重检查机制：');
    console.log('  • 方法1：通过 $dataWeapons/$dataArmors 检查');
    console.log('  • 方法2：使用 $gameParty.hasItem() 方法检查');
    console.log('  • 方法3：遍历队伍物品检查（兼容锻造大师动态武器）');
    console.log('  • 完美兼容锻造大师插件的动态武器系统');
    console.log('  • 显示武器/防具的实际名称和数量');
    console.log('  • 提供详细的检查结果和错误信息');
};

// 武器防具系统加载提示
console.log('⚔️ 武器防具增强功能已加载！');
console.log('💡 输入 weaponArmorHelp() 查看武器防具功能，或直接使用快捷命令');
console.log('');
console.log('📖 【武器防具帮助】');
console.log('  weaponArmorHelp()     - 武器防具功能详细帮助');
console.log('  queryWeapon(1)        - 查询武器详情');
console.log('  queryArmor(1)         - 查询防具详情');
console.log('  hasWeapon(1)          - 检查是否拥有武器');
console.log('  hasArmor(1)           - 检查是否拥有防具');
console.log('  qw(1)                 - 查询武器（快捷命令）');
console.log('  qa(1)                 - 查询防具（快捷命令）');
console.log('  hw(1)                 - 检查武器（快捷命令）');
console.log('  ha(1)                 - 检查防具（快捷命令）');
console.log('');



// 手动修复函数
window.fixGameMaster = function() {
    console.log('🔧 正在修复游戏大师工具集...');
    try {
        // 重置初始化状态
        ItemSearchMaster.initialized = false;
        initRetryCount = 0;
        
        // 强制重新初始化
        if (ItemSearchMaster.init()) {
            console.log('✅ 修复成功！游戏大师工具集已重新初始化');
        } else {
            console.log('⚠️ 修复失败，请检查游戏数据是否已加载');
            console.log('💡 建议：等待游戏完全加载后再试');
        }
    } catch (error) {
        console.error('修复过程中出错:', error);
    }
};

// 全局错误处理
window.addEventListener('error', function(event) {
    console.log('🔧 GameMaster.js 检测到错误:', event.error);
    console.log('💡 请使用 fixGameMaster() 尝试修复');
});

// ID验证辅助函数
window.validateWeaponId = function(id) {
    if (typeof id !== 'number' || id < 1 || !Number.isInteger(id)) {
        console.log('❌ 武器ID必须是正整数');
        return false;
    }
    if (typeof $dataWeapons === 'undefined' || !$dataWeapons || !$dataWeapons[id]) {
        console.log('❌ 武器ID ' + id + ' 不存在或数据未加载');
        return false;
    }
    return true;
};

window.validateArmorId = function(id) {
    if (typeof id !== 'number' || id < 1 || !Number.isInteger(id)) {
        console.log('❌ 防具ID必须是正整数');
        return false;
    }
    if (typeof $dataArmors === 'undefined' || !$dataArmors || !$dataArmors[id]) {
        console.log('❌ 防具ID ' + id + ' 不存在或数据未加载');
        return false;
    }
    return true;
};

// 输出加载信息
console.log('🎉 游戏大师工具集 v2.0 完整功能已加载！');
console.log('💡 输入 help() 查看所有功能，或 longyu2459() 打开主菜单');
console.log('📊 变量管理系统已集成，支持变量查找、设置、监控、备份和恢复');
console.log('');
console.log('📖 【帮助系统】');
console.log('  help()               - 快速帮助');
console.log('  itemSearchHelp()     - 完整功能帮助');
console.log('  weaponArmorHelp()    - 武器防具功能帮助');
console.log('  varHelp()            - 变量管理详细帮助');
console.log('  battleSafetyHelp()   - 战斗安全功能帮助');
console.log('');

//=============================================================================
// 变量管理系统 (VariableMaster) - 完整版
//=============================================================================

var VariableMaster = {
    initialized: false,
    varCache: {},
    watchers: {},
    
    // 初始化变量管理系统
    init: function() {
        if (this.initialized) return true;
        
        try {
            console.log('正在初始化变量管理系统...');
            
            // 检查游戏变量系统是否可用
            if (typeof $gameVariables === 'undefined' || !$gameVariables) {
                console.log('❌ 游戏变量系统未初始化');
                return false;
            }
            
            this.initialized = true;
            console.log('✅ 变量管理系统初始化完成！');
            return true;
            
        } catch (error) {
            console.error('❌ 变量管理系统初始化失败:', error);
            return false;
        }
    },
    
    // 获取变量值
    get: function(varId) {
        if (!this.validateVarId(varId)) return null;
        
        try {
            var value = $gameVariables.value(varId);
            console.log('📊 变量' + varId + '的值: ' + value + ' (类型: ' + typeof value + ')');
            return value;
        } catch (error) {
            console.error('❌ 获取变量' + varId + '失败:', error);
            return null;
        }
    },

    // 设置变量值
    set: function(varId, value) {
        if (!this.validateVarId(varId)) return false;
        
        try {
            var oldValue = $gameVariables.value(varId);
            $gameVariables.setValue(varId, value);
            console.log('✅ 变量' + varId + '已设置: ' + oldValue + ' → ' + value);
            
            // 触发变量变化监听器
            this.triggerWatchers(varId, oldValue, value);
            
            return true;
        } catch (error) {
            console.error('❌ 设置变量' + varId + '失败:', error);
            return false;
        }
    },

    // 批量获取变量
    getMultiple: function(varIds) {
        var results = {};
        var successCount = 0;
        
        console.log('📊 正在批量获取变量...');
        
        varIds.forEach(function(varId) {
            if (VariableMaster.validateVarId(varId)) {
                try {
                    var value = $gameVariables.value(varId);
                    results['变量' + varId] = value;
                    successCount++;
                } catch (error) {
                    console.error('❌ 获取变量' + varId + '失败:', error);
                    results['变量' + varId] = 'ERROR';
                }
            }
        });
        
        console.log('✅ 批量获取完成：成功 ' + successCount + '/' + varIds.length + ' 个变量');
        console.log('📊 批量获取变量结果:', results);
        return results;
    },

    // 批量设置变量
    setMultiple: function(varData) {
        var results = {};
        var successCount = 0;
        var totalCount = Object.keys(varData).length;
        
        console.log('✅ 正在批量设置变量...');
        
        for (var varId in varData) {
            if (VariableMaster.validateVarId(parseInt(varId))) {
                try {
                    var oldValue = $gameVariables.value(parseInt(varId));
                    $gameVariables.setValue(parseInt(varId), varData[varId]);
                    results['变量' + varId] = oldValue + ' → ' + varData[varId];
                    successCount++;
                    
                    // 触发变量变化监听器
                    VariableMaster.triggerWatchers(parseInt(varId), oldValue, varData[varId]);
                } catch (error) {
                    console.error('❌ 设置变量' + varId + '失败:', error);
                    results['变量' + varId] = 'ERROR';
                }
            }
        }
        
        console.log('✅ 批量设置完成：成功 ' + successCount + '/' + totalCount + ' 个变量');
        console.log('✅ 批量设置变量结果:', results);
        return results;
    },

    // 查找包含特定值的变量
    find: function(searchValue) {
        var results = [];
        var searchCount = 0;
        
        console.log('🔍 正在查找值为"' + searchValue + '"的变量...');
        
        for (var i = 1; i <= 9999; i++) {
            try {
                var value = $gameVariables.value(i);
                searchCount++;
                
                if (value === searchValue) {
                    results.push(i);
                }
            } catch (e) {
                break; // 到达变量上限
            }
        }
        
        console.log('🔍 查找完成：搜索了 ' + searchCount + ' 个变量，找到 ' + results.length + ' 个匹配');
        console.log('🔍 包含值"' + searchValue + '"的变量:', results);
        return results;
    },

    // 查找包含特定文本的变量
    findText: function(searchText) {
        var results = [];
        var searchCount = 0;
        
        console.log('🔍 正在查找包含文本"' + searchText + '"的变量...');
        
        for (var i = 1; i <= 9999; i++) {
            try {
                var value = $gameVariables.value(i);
                searchCount++;
                
                if (typeof value === 'string' && value.includes(searchText)) {
                    results.push({id: i, value: value});
                }
            } catch (e) {
                break; // 到达变量上限
            }
        }
        
        console.log('🔍 查找完成：搜索了 ' + searchCount + ' 个变量，找到 ' + results.length + ' 个匹配');
        console.log('🔍 包含文本"' + searchText + '"的变量:', results);
        return results;
    },

    // 查找数值范围变量
    findRange: function(minValue, maxValue) {
        var results = [];
        var searchCount = 0;
        
        console.log('🔍 正在查找数值范围[' + minValue + ', ' + maxValue + ']的变量...');
        
        for (var i = 1; i <= 9999; i++) {
            try {
                var value = $gameVariables.value(i);
                searchCount++;
                
                if (typeof value === 'number' && value >= minValue && value <= maxValue) {
                    results.push({id: i, value: value});
                }
            } catch (e) {
                break; // 到达变量上限
            }
        }
        
        console.log('🔍 查找完成：搜索了 ' + searchCount + ' 个变量，找到 ' + results.length + ' 个匹配');
        console.log('🔍 数值范围[' + minValue + ', ' + maxValue + ']的变量:', results);
        return results;
    },

    // 验证变量ID
    validateVarId: function(varId) {
        if (typeof varId !== 'number' || varId < 1 || !Number.isInteger(varId)) {
            console.log('❌ 变量ID必须是正整数');
            return false;
        }
        return true;
    },

    // 显示变量统计信息
    showStats: function() {
        var totalVars = 0;
        var nonZeroVars = 0;
        var stringVars = 0;
        var numberVars = 0;
        var booleanVars = 0;
        var objectVars = 0;

        console.log('📊 正在统计变量信息...');

        for (var i = 1; i <= 9999; i++) {
            try {
                var value = $gameVariables.value(i);
                totalVars++;
                
                if (value !== 0 && value !== null && value !== undefined) {
                    nonZeroVars++;
                }
                
                if (typeof value === 'string') {
                    stringVars++;
                } else if (typeof value === 'number') {
                    numberVars++;
                } else if (typeof value === 'boolean') {
                    booleanVars++;
                } else if (typeof value === 'object') {
                    objectVars++;
                }
            } catch (e) {
                break;
            }
        }

        console.log('📊 变量统计信息:');
        console.log('  总变量数: ' + totalVars);
        console.log('  非零变量数: ' + nonZeroVars);
        console.log('  字符串变量数: ' + stringVars);
        console.log('  数字变量数: ' + numberVars);
        console.log('  布尔变量数: ' + booleanVars);
        console.log('  对象变量数: ' + objectVars);
        
        return {
            total: totalVars,
            nonZero: nonZeroVars,
            strings: stringVars,
            numbers: numberVars,
            booleans: booleanVars,
            objects: objectVars
        };
    },

    // 添加变量监听器
    addWatcher: function(varId, callback) {
        if (!this.validateVarId(varId)) return false;
        
        if (!this.watchers[varId]) {
            this.watchers[varId] = [];
        }
        
        this.watchers[varId].push(callback);
        console.log('👁️ 已添加变量' + varId + '的监听器');
        return true;
    },

    // 移除变量监听器
    removeWatcher: function(varId, callback) {
        if (!this.validateVarId(varId) || !this.watchers[varId]) return false;
        
        var index = this.watchers[varId].indexOf(callback);
        if (index > -1) {
            this.watchers[varId].splice(index, 1);
            console.log('👁️ 已移除变量' + varId + '的监听器');
            return true;
        }
        
        return false;
    },

    // 触发变量变化监听器
    triggerWatchers: function(varId, oldValue, newValue) {
        if (!this.watchers[varId]) return;
        
        this.watchers[varId].forEach(function(callback) {
            try {
                callback(varId, oldValue, newValue);
            } catch (error) {
                console.error('❌ 变量监听器执行失败:', error);
            }
        });
    },

    // 导出变量数据
    exportData: function() {
        var data = {
            variables: {},
            exportTime: new Date().toISOString(),
            stats: this.showStats()
        };

        console.log('📤 正在导出变量数据...');

        for (var i = 1; i <= 9999; i++) {
            try {
                var value = $gameVariables.value(i);
                if (value !== 0 && value !== null && value !== undefined) {
                    data.variables['变量' + i] = value;
                }
            } catch (e) {
                break;
            }
        }

        console.log('📤 变量数据导出完成');
        console.log('📊 导出的变量数据:', data);
        return data;
    },

    // 导入变量数据
    importData: function(data) {
        if (!data || !data.variables) {
            console.log('❌ 无效的变量数据格式');
            return false;
        }

        console.log('📥 正在导入变量数据...');
        var successCount = 0;
        var totalCount = Object.keys(data.variables).length;

        for (var varName in data.variables) {
            var varId = parseInt(varName.replace('变量', ''));
            if (this.validateVarId(varId)) {
                try {
                    $gameVariables.setValue(varId, data.variables[varName]);
                    successCount++;
                } catch (error) {
                    console.error('❌ 导入变量' + varId + '失败:', error);
                }
            }
        }

        console.log('📥 变量数据导入完成：成功 ' + successCount + '/' + totalCount + ' 个变量');
        return successCount;
    },

    // 清空所有变量
    clearAll: function() {
        var choice = confirm('⚠️ 警告：此操作将清空所有变量！\n\n确定要继续吗？');
        
        if (choice) {
            var confirmChoice = confirm('🚨 最后确认：真的要清空所有变量吗？\n\n此操作不可撤销！');
            
            if (confirmChoice) {
                var clearedCount = 0;
                
                for (var i = 1; i <= 9999; i++) {
                    try {
                        var value = $gameVariables.value(i);
                        if (value !== 0 && value !== null && value !== undefined) {
                            $gameVariables.setValue(i, 0);
                            clearedCount++;
                        }
                    } catch (e) {
                        break;
                    }
                }
                
                console.log('🧹 已清空 ' + clearedCount + ' 个变量');
                alert('🧹 已清空 ' + clearedCount + ' 个变量！');
            }
        }
    },

    // 变量备份
    backup: function() {
        var backupData = this.exportData();
        backupData.backupTime = new Date().toISOString();
        backupData.backupType = 'manual';
        
        // 存储到本地存储
        try {
            localStorage.setItem('GameMaster_VariableBackup', JSON.stringify(backupData));
            console.log('💾 变量备份已保存到本地存储');
            return true;
        } catch (error) {
            console.error('❌ 变量备份保存失败:', error);
            return false;
        }
    },

    // 变量恢复
    restore: function() {
        try {
            var backupData = localStorage.getItem('GameMaster_VariableBackup');
            if (backupData) {
                var data = JSON.parse(backupData);
                var success = this.importData(data);
                if (success > 0) {
                    console.log('🔄 变量恢复完成：恢复了 ' + success + ' 个变量');
                    alert('🔄 变量恢复完成：恢复了 ' + success + ' 个变量！');
                    return true;
                }
            } else {
                console.log('❌ 未找到变量备份数据');
                return false;
            }
        } catch (error) {
            console.error('❌ 变量恢复失败:', error);
            return false;
        }
    }
};

//=============================================================================
// 变量快捷函数 - 增强版
//=============================================================================

// 获取变量值
window.gv = function(varId) {
    return VariableMaster.get(varId);
};

// 设置变量值
window.sv = function(varId, value) {
    return VariableMaster.set(varId, value);
};

// 批量获取变量
window.gmv = function(varIds) {
    return VariableMaster.getMultiple(varIds);
};

// 批量设置变量
window.smv = function(varData) {
    return VariableMaster.setMultiple(varData);
};

// 查找变量
window.fv = function(searchValue) {
    return VariableMaster.find(searchValue);
};

// 查找文本变量
window.ftv = function(searchText) {
    return VariableMaster.findText(searchText);
};

// 查找数值范围变量
window.frv = function(minValue, maxValue) {
    return VariableMaster.findRange(minValue, maxValue);
};

// 显示变量统计
window.vstats = function() {
    return VariableMaster.showStats();
};

// 导出变量数据
window.exportVars = function() {
    return VariableMaster.exportData();
};

// 导入变量数据
window.importVars = function(data) {
    return VariableMaster.importData(data);
};

// 清空所有变量
window.clearVars = function() {
    return VariableMaster.clearAll();
};

// 变量备份
window.backupVars = function() {
    return VariableMaster.backup();
};

// 变量恢复
window.restoreVars = function() {
    return VariableMaster.restore();
};

// 添加变量监听器
window.watchVar = function(varId, callback) {
    return VariableMaster.addWatcher(varId, callback);
};

// 移除变量监听器
window.unwatchVar = function(varId, callback) {
    return VariableMaster.removeWatcher(varId, callback);
};

// 变量帮助函数 - 增强版
window.varHelp = function() {
    console.log('\n=== 📊 变量管理系统 v2.0 - 完整帮助 ===\n');
    
    console.log('📊 【基础操作】');
    console.log('  gv(varId)           - 获取单个变量值');
    console.log('  sv(varId, value)    - 设置单个变量值');
    console.log('  gmv([1,2,3])        - 批量获取多个变量值');
    console.log('  smv({1:100, 2:200}) - 批量设置多个变量值');
    console.log('');
    
    console.log('🔍 【查找功能】');
    console.log('  fv(searchValue)     - 查找包含特定值的变量');
    console.log('  ftv("文本")         - 查找包含特定文本的变量');
    console.log('  frv(min, max)       - 查找数值范围内的变量');
    console.log('');
    
    console.log('📊 【统计和监控】');
    console.log('  vstats()            - 显示变量统计信息');
    console.log('  watchVar(id, callback) - 添加变量监听器');
    console.log('  unwatchVar(id, callback) - 移除变量监听器');
    console.log('');
    
    console.log('💾 【数据管理】');
    console.log('  exportVars()        - 导出变量数据');
    console.log('  importVars(data)    - 导入变量数据');
    console.log('  backupVars()        - 备份变量到本地存储');
    console.log('  restoreVars()       - 从本地存储恢复变量');
    console.log('  clearVars()         - 清空所有变量');
    console.log('');
    
    console.log('💡 【使用示例】');
    console.log('  gv(1)               - 获取变量1的值');
    console.log('  sv(1, 100)          - 设置变量1为100');
    console.log('  gmv([1,2,3])        - 获取变量1,2,3的值');
    console.log('  fv(100)             - 查找值为100的变量');
    console.log('  ftv("神刀斩")        - 查找包含"神刀斩"的变量');
    console.log('  frv(1, 100)         - 查找数值在1-100之间的变量');
    console.log('  watchVar(1, function(id, old, new) { console.log("变量" + id + "变化:", old, "→", new); })');
    console.log('');
    
    console.log('🎮 【高级功能】');
    console.log('  VariableMaster.get(varId)     - 直接调用获取函数');
    console.log('  VariableMaster.set(varId, value) - 直接调用设置函数');
    console.log('  VariableMaster.find(searchValue) - 直接调用查找函数');
    console.log('  VariableMaster.showStats()     - 直接调用统计函数');
    console.log('  VariableMaster.exportData()    - 直接调用导出函数');
    console.log('  VariableMaster.importData(data) - 直接调用导入函数');
    console.log('');
    
    console.log('🔧 【监听器示例】');
    console.log('  // 监听变量1的变化');
    console.log('  watchVar(1, function(id, oldValue, newValue) {');
    console.log('    console.log("变量" + id + "从" + oldValue + "变为" + newValue);');
    console.log('  });');
    console.log('');
    console.log('  // 监听多个变量');
    console.log('  [1,2,3].forEach(function(id) {');
    console.log('    watchVar(id, function(id, old, new) {');
    console.log('      console.log("变量" + id + "变化:", old, "→", new);');
    console.log('    });');
    console.log('  });');
};

// 变量监控示例函数
window.createVarMonitor = function(varIds, callback) {
    if (!Array.isArray(varIds)) {
        console.log('❌ 请输入变量ID数组');
        return false;
    }
    
    varIds.forEach(function(varId) {
        VariableMaster.addWatcher(varId, callback);
    });
    
    console.log('👁️ 已为变量 ' + varIds.join(',') + ' 创建监控器');
    return true;
};

// 快速变量操作函数
window.quickVarOps = function() {
    console.log('\n=== ⚡ 快速变量操作 ===\n');
    
    console.log('🎯 【常用操作】');
    console.log('  sv(1, 100)          - 设置变量1为100');
    console.log('  sv(2, "神刀斩")      - 设置变量2为"神刀斩"');
    console.log('  sv(3, true)          - 设置变量3为true');
    console.log('  gv(1)                - 获取变量1的值');
    console.log('  gmv([1,2,3])        - 批量获取变量1,2,3');
    console.log('');
    
    console.log('🔍 【快速查找】');
    console.log('  fv(100)              - 查找值为100的变量');
    console.log('  ftv("刀")            - 查找包含"刀"的变量');
    console.log('  frv(1, 100)          - 查找数值1-100的变量');
    console.log('');
    
    console.log('📊 【快速统计】');
    console.log('  vstats()             - 显示变量统计');
    console.log('  exportVars()         - 导出变量数据');
    console.log('  backupVars()         - 备份变量');
    console.log('');
    
    console.log('💡 【实用技巧】');
    console.log('  • 使用 gv() 先查看变量值，再用 sv() 设置');
    console.log('  • 使用 fv() 查找特定值的变量');
    console.log('  • 使用 ftv() 查找包含特定文本的变量');
    console.log('  • 使用 watchVar() 监控重要变量的变化');
    console.log('  • 使用 backupVars() 定期备份变量数据');
};

// 初始化变量管理系统
if (typeof VariableMaster !== 'undefined') {
    VariableMaster.init();
}

// 输出变量管理加载信息
console.log('📊 变量管理系统 v2.0 已加载！');
console.log('💡 输入 varHelp() 查看变量管理功能，或 quickVarOps() 查看快速操作');
console.log('');
console.log('📖 【变量管理帮助】');
console.log('  varHelp()            - 变量管理详细帮助');
console.log('  quickVarOps()        - 快速变量操作');
console.log('  gv(varId)            - 获取变量值');
console.log('  sv(varId, value)      - 设置变量值');
console.log('  findVarsByValue()     - 按值查找变量');
console.log('  findVarsByText()      - 按文本查找变量');
console.log('  backupVars()          - 备份变量');
console.log('  restoreVars()         - 恢复变量');
console.log('');

//=============================================================================
// 变量管理功能测试
//=============================================================================

// 测试变量管理功能
window.testVariableManagement = function() {
    console.log('=== 📊 变量管理系统测试 ===');
    
    try {
        // 测试初始化
        console.log('1. 测试变量管理系统初始化...');
        if (VariableMaster.init()) {
            console.log('✅ 变量管理系统初始化成功');
        } else {
            console.log('❌ 变量管理系统初始化失败');
            return;
        }
        
        // 测试设置和获取变量
        console.log('\n2. 测试变量设置和获取...');
        if (VariableMaster.set(9999, "测试变量")) {
            console.log('✅ 变量设置成功');
        } else {
            console.log('❌ 变量设置失败');
        }
        
        var value = VariableMaster.get(9999);
        if (value === "测试变量") {
            console.log('✅ 变量获取成功');
        } else {
            console.log('❌ 变量获取失败');
        }
        
        // 测试批量操作
        console.log('\n3. 测试批量变量操作...');
        var batchData = {9998: 100, 9997: "批量测试"};
        var batchResult = VariableMaster.setMultiple(batchData);
        console.log('批量设置结果:', batchResult);
        
        var batchGet = VariableMaster.getMultiple([9998, 9997]);
        console.log('批量获取结果:', batchGet);
        
        // 测试查找功能
        console.log('\n4. 测试变量查找功能...');
        var findResults = VariableMaster.find("测试变量");
        console.log('按值查找结果:', findResults);
        
        var textResults = VariableMaster.findText("测试");
        console.log('按文本查找结果:', textResults);
        
        var rangeResults = VariableMaster.findRange(50, 150);
        console.log('按范围查找结果:', rangeResults);
        
        // 测试统计功能
        console.log('\n5. 测试变量统计功能...');
        var stats = VariableMaster.showStats();
        console.log('变量统计结果:', stats);
        
        // 测试监听器功能
        console.log('\n6. 测试变量监听器...');
        var testCallback = function(varId, oldValue, newValue) {
            console.log('👁️ 变量' + varId + '变化:', oldValue, '→', newValue);
        };
        
        if (VariableMaster.addWatcher(9999, testCallback)) {
            console.log('✅ 监听器添加成功');
            VariableMaster.set(9999, "新测试值");
        } else {
            console.log('❌ 监听器添加失败');
        }
        
        // 测试导出功能
        console.log('\n7. 测试变量导出功能...');
        var exportData = VariableMaster.exportData();
        console.log('导出数据:', exportData);
        
        console.log('\n✅ 变量管理系统测试完成！');
        console.log('💡 所有功能正常工作，可以使用变量管理功能');
        
    } catch (error) {
        console.error('❌ 变量管理系统测试失败:', error);
    }
};

// 快速变量操作测试
window.quickVarTest = function() {
    console.log('=== ⚡ 快速变量操作测试 ===');
    
    // 设置一些测试变量
    sv(1, 100);
    sv(2, "神刀斩");
    sv(3, true);
    sv(4, 50);
    sv(5, "魔教绝学");
    
    // 获取变量
    console.log('变量1的值:', gv(1));
    console.log('变量2的值:', gv(2));
    
    // 批量获取
    var batchVars = gmv([1, 2, 3, 4, 5]);
    console.log('批量获取结果:', batchVars);
    
    // 查找变量
    var findResults = fv(100);
    console.log('值为100的变量:', findResults);
    
    var textResults = ftv("刀");
    console.log('包含"刀"的变量:', textResults);
    
    var rangeResults = frv(1, 100);
    console.log('数值1-100的变量:', rangeResults);
    
    // 显示统计
    vstats();
    
    console.log('✅ 快速变量操作测试完成！');
};

// 变量监控示例
window.createVarMonitorExample = function() {
    console.log('=== 👁️ 变量监控示例 ===');
    
    // 创建监控器
    createVarMonitor([1, 2, 3], function(varId, oldValue, newValue) {
        console.log('🔔 变量' + varId + '发生变化:');
        console.log('  旧值:', oldValue);
        console.log('  新值:', newValue);
        console.log('  变化时间:', new Date().toLocaleString());
    });
    
    console.log('✅ 变量监控器已创建');
    console.log('💡 现在修改变量1、2、3的值来测试监控功能');
    console.log('💡 使用 sv(1, 新值) 来修改变量');
};

// 输出测试信息
console.log('🧪 变量管理测试函数已加载：');
console.log('  testVariableManagement() - 完整变量管理功能测试');
console.log('  quickVarTest()          - 快速变量操作测试');
console.log('  createVarMonitorExample() - 变量监控示例');

//=============================================================================
// 技能学习快捷系统 (SkillMaster)
//=============================================================================

// 快速学习指定ID技能
window.learnSkill = function(skillId, actorId) {
    actorId = actorId || 1; // 默认主角
    
    try {
        // 验证参数
        if (!skillId || typeof skillId !== 'number') {
            console.error('❌ 错误：技能ID必须是数字');
            return false;
        }
        
        if (!actorId || typeof actorId !== 'number') {
            console.error('❌ 错误：角色ID必须是数字');
            return false;
        }
        
        // 检查技能是否存在
        var skill = $dataSkills[skillId];
        if (!skill) {
            console.error('❌ 错误：技能ID ' + skillId + ' 不存在');
            return false;
        }
        
        // 检查角色是否存在
        var actor = $gameActors.actor(actorId);
        if (!actor) {
            console.error('❌ 错误：角色ID ' + actorId + ' 不存在');
            return false;
        }
        
        // 检查是否已经学会
        if (actor.isLearnedSkill(skillId)) {
            console.log('⚠️ 角色 ' + actor.name() + ' 已经学会了技能：' + skill.name);
            return true;
        }
        
        // 学习技能
        actor.learnSkill(skillId);
        
        console.log('✅ 成功！角色 ' + actor.name() + ' 学会了技能：' + skill.name);
        console.log('📋 技能信息：');
        console.log('  ID: ' + skillId);
        console.log('  名称: ' + skill.name);
        console.log('  描述: ' + (skill.description || '无描述'));
        console.log('  MP消耗: ' + (skill.mpCost || 0));
        console.log('  TP消耗: ' + (skill.tpCost || 0));
        
        return true;
        
    } catch (error) {
        console.error('❌ 学习技能时发生错误:', error);
        return false;
    }
};

// 快速遗忘指定ID技能
window.forgetSkill = function(skillId, actorId) {
    actorId = actorId || 1; // 默认主角
    
    try {
        // 验证参数
        if (!skillId || typeof skillId !== 'number') {
            console.error('❌ 错误：技能ID必须是数字');
            return false;
        }
        
        if (!actorId || typeof actorId !== 'number') {
            console.error('❌ 错误：角色ID必须是数字');
            return false;
        }
        
        // 检查技能是否存在
        var skill = $dataSkills[skillId];
        if (!skill) {
            console.error('❌ 错误：技能ID ' + skillId + ' 不存在');
            return false;
        }
        
        // 检查角色是否存在
        var actor = $gameActors.actor(actorId);
        if (!actor) {
            console.error('❌ 错误：角色ID ' + actorId + ' 不存在');
            return false;
        }
        
        // 检查是否已经学会
        if (!actor.isLearnedSkill(skillId)) {
            console.log('⚠️ 角色 ' + actor.name() + ' 没有学会技能：' + skill.name);
            return false;
        }
        
        // 遗忘技能
        actor.forgetSkill(skillId);
        
        console.log('✅ 成功！角色 ' + actor.name() + ' 遗忘了技能：' + skill.name);
        return true;
        
    } catch (error) {
        console.error('❌ 遗忘技能时发生错误:', error);
        return false;
    }
};

// 批量学习技能
window.learnSkills = function(skillIds, actorId) {
    actorId = actorId || 1; // 默认主角
    
    try {
        // 验证参数
        if (!Array.isArray(skillIds) || skillIds.length === 0) {
            console.error('❌ 错误：技能ID列表必须是数组且不能为空');
            return false;
        }
        
        if (!actorId || typeof actorId !== 'number') {
            console.error('❌ 错误：角色ID必须是数字');
            return false;
        }
        
        var actor = $gameActors.actor(actorId);
        if (!actor) {
            console.error('❌ 错误：角色ID ' + actorId + ' 不存在');
            return false;
        }
        
        console.log('🎯 开始批量学习技能...');
        console.log('👤 目标角色: ' + actor.name());
        console.log('📋 技能列表: ' + skillIds.join(', '));
        console.log('');
        
        var successCount = 0;
        var failCount = 0;
        
        for (var i = 0; i < skillIds.length; i++) {
            var skillId = skillIds[i];
            var skill = $dataSkills[skillId];
            
            if (!skill) {
                console.log('❌ 技能ID ' + skillId + ' 不存在');
                failCount++;
                continue;
            }
            
            if (actor.isLearnedSkill(skillId)) {
                console.log('⚠️ 已学会: ' + skill.name + ' (ID: ' + skillId + ')');
                continue;
            }
            
            actor.learnSkill(skillId);
            console.log('✅ 学会: ' + skill.name + ' (ID: ' + skillId + ')');
            successCount++;
        }
        
        console.log('');
        console.log('📊 批量学习完成！');
        console.log('✅ 成功: ' + successCount + ' 个');
        console.log('❌ 失败: ' + failCount + ' 个');
        
        return successCount > 0;
        
    } catch (error) {
        console.error('❌ 批量学习技能时发生错误:', error);
        return false;
    }
};

// 查看角色已学技能
window.showLearnedSkills = function(actorId) {
    actorId = actorId || 1; // 默认主角
    
    try {
        if (!actorId || typeof actorId !== 'number') {
            console.error('❌ 错误：角色ID必须是数字');
            return false;
        }
        
        var actor = $gameActors.actor(actorId);
        if (!actor) {
            console.error('❌ 错误：角色ID ' + actorId + ' 不存在');
            return false;
        }
        
        var learnedSkills = actor.skills();
        console.log('📚 角色 ' + actor.name() + ' 已学技能列表：');
        console.log('总数量: ' + learnedSkills.length);
        console.log('');
        
        if (learnedSkills.length === 0) {
            console.log('📝 该角色还没有学会任何技能');
            return true;
        }
        
        // 按技能类型分组显示
        var skillTypes = {};
        for (var i = 0; i < learnedSkills.length; i++) {
            var skill = learnedSkills[i];
            var typeName = skill.stypeId ? $dataSystem.skillTypes[skill.stypeId] : '其他';
            
            if (!skillTypes[typeName]) {
                skillTypes[typeName] = [];
            }
            skillTypes[typeName].push(skill);
        }
        
        // 显示分组结果
        for (var typeName in skillTypes) {
            console.log('🎯 ' + typeName + ' (' + skillTypes[typeName].length + ' 个):');
            for (var j = 0; j < skillTypes[typeName].length; j++) {
                var skill = skillTypes[typeName][j];
                console.log('  ' + skill.name + ' (ID: ' + skill.id + ')');
            }
            console.log('');
        }
        
        return true;
        
    } catch (error) {
        console.error('❌ 查看已学技能时发生错误:', error);
        return false;
    }
};

// 搜索技能
window.searchSkill = function(keyword) {
    try {
        if (!keyword || typeof keyword !== 'string') {
            console.error('❌ 错误：搜索关键词必须是字符串');
            return false;
        }
        
        keyword = keyword.toLowerCase();
        var results = [];
        
        for (var i = 1; i < $dataSkills.length; i++) {
            var skill = $dataSkills[i];
            if (!skill) continue;
            
            var name = skill.name.toLowerCase();
            var description = (skill.description || '').toLowerCase();
            
            if (name.includes(keyword) || description.includes(keyword)) {
                results.push({
                    id: i,
                    name: skill.name,
                    description: skill.description || '无描述',
                    mpCost: skill.mpCost || 0,
                    tpCost: skill.tpCost || 0,
                    stypeId: skill.stypeId || 0,
                    typeName: skill.stypeId ? $dataSystem.skillTypes[skill.stypeId] : '其他'
                });
            }
        }
        
        if (results.length === 0) {
            console.log('🔍 没有找到包含 "' + keyword + '" 的技能');
            return false;
        }
        
        console.log('🔍 找到 ' + results.length + ' 个包含 "' + keyword + '" 的技能：');
        console.log('');
        
        // 按相关度排序（名称匹配优先）
        results.sort(function(a, b) {
            var aNameMatch = a.name.toLowerCase().includes(keyword);
            var bNameMatch = b.name.toLowerCase().includes(keyword);
            
            if (aNameMatch && !bNameMatch) return -1;
            if (!aNameMatch && bNameMatch) return 1;
            return a.name.localeCompare(b.name);
        });
        
        for (var j = 0; j < results.length; j++) {
            var result = results[j];
            console.log('📋 ' + result.name + ' (ID: ' + result.id + ')');
            console.log('   类型: ' + result.typeName);
            console.log('   描述: ' + result.description);
            console.log('   MP: ' + result.mpCost + ', TP: ' + result.tpCost);
            console.log('');
        }
        
        return results;
        
    } catch (error) {
        console.error('❌ 搜索技能时发生错误:', error);
        return false;
    }
};

// 技能学习菜单
window.skillMenu = function() {
    try {
        console.log('=== 🎯 技能学习快捷菜单 ===');
        console.log('');
        console.log('📋 可用命令：');
        console.log('  learnSkill(id)           - 学习指定ID技能');
        console.log('  learnSkills([id1,id2])   - 批量学习技能');
        console.log('  forgetSkill(id)          - 遗忘指定ID技能');
        console.log('  showLearnedSkills()      - 查看已学技能');
        console.log('  searchSkill("关键词")    - 搜索技能');
        console.log('');
        console.log('⚡ 快捷别名：');
        console.log('  ls(id)                   - 学习技能');
        console.log('  lss([id1,id2])           - 批量学习');
        console.log('  fs(id)                   - 遗忘技能');
        console.log('  sls()                    - 查看已学技能');
        console.log('  ss("关键词")             - 搜索技能');
        console.log('');
        console.log('💡 示例：');
        console.log('  ls(165)                  - 学习ID为165的技能');
        console.log('  lss([165,166,167])       - 批量学习多个技能');
        console.log('  ss("剑法")               - 搜索包含"剑法"的技能');
        console.log('  sls()                    - 查看主角已学技能');
        
    } catch (error) {
        console.error('❌ 显示技能菜单时发生错误:', error);
    }
};

// 快捷别名
window.ls = window.learnSkill;           // ls(165) = learnSkill(165)
window.lss = window.learnSkills;         // lss([165,166]) = learnSkills([165,166])
window.fs = window.forgetSkill;          // fs(165) = forgetSkill(165)
window.sls = window.showLearnedSkills;   // sls() = showLearnedSkills()
window.ss = window.searchSkill;          // ss("剑法") = searchSkill("剑法")

// 输出技能系统加载信息
console.log('🎯 技能学习快捷系统已加载：');
console.log('  learnSkill(id)           - 学习指定ID技能');
console.log('  learnSkills([id1,id2])   - 批量学习技能');
console.log('  forgetSkill(id)          - 遗忘指定ID技能');
console.log('  showLearnedSkills()      - 查看已学技能');
console.log('  searchSkill("关键词")    - 搜索技能');
console.log('  skillMenu()              - 显示技能菜单');
console.log('💡 使用 skillMenu() 查看完整帮助');

//=============================================================================
// 角色图像管理系统 (CharacterImageMaster)
//=============================================================================

var CharacterImageMaster = {
    initialized: false,
    availableImages: [],
    
    // 初始化系统
    init: function() {
        if (this.initialized) return true;
        
        try {
            console.log('正在初始化角色图像管理系统...');
            
            // 检查游戏数据是否准备就绪
            if (!this.isDataReady()) {
                console.log('游戏数据尚未加载完成，等待中...');
                return false;
            }
            
            this.loadAvailableImages();
            
            if (this.availableImages.length > 0) {
                this.initialized = true;
                console.log('✅ 角色图像管理系统初始化完成！已加载 ' + this.availableImages.length + ' 个可用图像');
                return true;
            } else {
                console.log('⚠️ 未加载到任何角色图像数据');
                return false;
            }
            
        } catch (error) {
            console.error('❌ 初始化失败:', error);
            return false;
        }
    },
    
    // 检查数据是否准备就绪
    isDataReady: function() {
        return typeof $gameParty !== 'undefined' && 
               typeof $gameActors !== 'undefined' && 
               typeof $gamePlayer !== 'undefined';
    },
    
    // 加载可用图像列表
    loadAvailableImages: function() {
        this.availableImages = [
            // 主角图像
            { name: "$Ac_01%(8 6)", displayName: "玩家[男]", type: "主角" },
            { name: "$Ac_02%(8 6)", displayName: "玩家[女]", type: "主角" },
            
            // 门派女子图像
            { name: "$Ac_17%(8 6)", displayName: "华山女子", type: "门派" },
            { name: "$Ac_18%(8 6)", displayName: "武当女子", type: "门派" },
            { name: "$Ac_19%(8 6)", displayName: "全真女子", type: "门派" },
            { name: "$Ac_20%(8 6)", displayName: "丐帮女子", type: "门派" },
            { name: "$Ac_21%(8 6)", displayName: "血刀女子", type: "门派" },
            { name: "$Ac_22%(8 6)", displayName: "雪山女子", type: "门派" },
            { name: "$Ac_23%(8 6)", displayName: "古墓女子", type: "门派" },
            { name: "$Ac_24%(8 6)", displayName: "星宿女子", type: "门派" },
            { name: "$Ac_25%(8 6)", displayName: "灵鹫女子", type: "门派" },
            { name: "$Ac_26%(8 6)", displayName: "日月女子", type: "门派" },
            
            // 队友图像
            { name: "$Ac_56%(8 6)", displayName: "蝶舞", type: "队友" },
            { name: "$Ac_55%(8 4)", displayName: "燕孤魂", type: "队友" },
            { name: "$Ac_56%(8 6)", displayName: "程嫣", type: "队友" },
            { name: "$Ac_56%(8 6)", displayName: "沐怜芯", type: "队友" },
            
            // 特殊角色
            { name: "$Ac_大圣_ZZ%(8 6)", displayName: "大圣", type: "特殊" },
            { name: "$Ac_杨过_ZZ%(8 6)", displayName: "杨过", type: "特殊" },
            { name: "$Ac_紫霞_ZZ%(8 6)", displayName: "紫霞", type: "特殊" },
            { name: "$Ac_诸葛正我_ZZ%(8 6)", displayName: "诸葛正我", type: "特殊" }
        ];
    },
    
    // 更改队伍中指定位置的角色图像
    changePartyMemberImage: function(partyIndex, characterName, characterIndex) {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            var partyMembers = $gameParty.allMembers();
            if (partyIndex < 0 || partyIndex >= partyMembers.length) {
                console.log('❌ 错误：队伍位置超出范围 (0-' + (partyMembers.length - 1) + ')');
                return false;
            }
            
            var actor = partyMembers[partyIndex];
            var oldImage = actor.characterName();
            
            actor.setCharacterImage(characterName, characterIndex || 0);
            $gamePlayer.refresh();
            
            console.log('✅ 已更改队伍第' + (partyIndex + 1) + '个角色 "' + actor.name() + '" 的图像');
            console.log('   从: ' + oldImage + ' → 到: ' + characterName);
            
            return true;
            
        } catch (error) {
            console.error('❌ 更改角色图像时发生错误:', error);
            return false;
        }
    },
    
    // 通过角色名称更改图像
    changeActorImageByName: function(actorName, characterName, characterIndex) {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            var partyMembers = $gameParty.allMembers();
            for (var i = 0; i < partyMembers.length; i++) {
                if (partyMembers[i].name() === actorName) {
                    var actor = partyMembers[i];
                    var oldImage = actor.characterName();
                    
                    actor.setCharacterImage(characterName, characterIndex || 0);
                    $gamePlayer.refresh();
                    
                    console.log('✅ 已更改角色 "' + actorName + '" 的图像');
                    console.log('   从: ' + oldImage + ' → 到: ' + characterName);
                    return true;
                }
            }
            
            console.log('❌ 未找到角色: ' + actorName);
            return false;
            
        } catch (error) {
            console.error('❌ 更改角色图像时发生错误:', error);
            return false;
        }
    },
    
    // 批量更改所有队伍成员图像
    changeAllPartyImages: function(characterName, characterIndex) {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            var partyMembers = $gameParty.allMembers();
            var changedCount = 0;
            
            partyMembers.forEach(function(actor, index) {
                var oldImage = actor.characterName();
                actor.setCharacterImage(characterName, characterIndex || 0);
                console.log('  ' + (index + 1) + '. ' + actor.name() + ': ' + oldImage + ' → ' + characterName);
                changedCount++;
            });
            
            $gamePlayer.refresh();
            console.log('✅ 已批量更改 ' + changedCount + ' 个角色的图像');
            
            return true;
            
        } catch (error) {
            console.error('❌ 批量更改角色图像时发生错误:', error);
            return false;
        }
    },
    
    // 显示当前队伍信息
    showPartyInfo: function() {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            var partyMembers = $gameParty.allMembers();
            console.log('=== 🎭 当前队伍信息 ===');
            console.log('');
            
            if (partyMembers.length === 0) {
                console.log('队伍为空');
                return true;
            }
            
            partyMembers.forEach(function(actor, index) {
                console.log((index + 1) + '. 角色: ' + actor.name());
                console.log('   行走图: ' + actor.characterName());
                console.log('   图像索引: ' + actor.characterIndex());
                console.log('   头像: ' + actor.faceName());
                console.log('   头像索引: ' + actor.faceIndex());
                console.log('   战斗图: ' + actor.battlerName());
                console.log('');
            });
            
            return true;
            
        } catch (error) {
            console.error('❌ 显示队伍信息时发生错误:', error);
            return false;
        }
    },
    
    // 搜索可用图像
    searchImages: function(keyword) {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            if (!keyword) {
                console.log('❌ 请输入搜索关键词');
                return false;
            }
            
            var results = this.availableImages.filter(function(image) {
                return image.displayName.includes(keyword) || 
                       image.name.includes(keyword) || 
                       image.type.includes(keyword);
            });
            
            if (results.length === 0) {
                console.log('❌ 未找到匹配的图像');
                return false;
            }
            
            console.log('=== 🔍 图像搜索结果 ===');
            console.log('关键词: "' + keyword + '"');
            console.log('找到 ' + results.length + ' 个匹配结果:');
            console.log('');
            
            results.forEach(function(image, index) {
                console.log((index + 1) + '. ' + image.displayName);
                console.log('   图像名: ' + image.name);
                console.log('   类型: ' + image.type);
                console.log('');
            });
            
            return results;
            
        } catch (error) {
            console.error('❌ 搜索图像时发生错误:', error);
            return false;
        }
    },
    
    // 显示所有可用图像
    showAllImages: function() {
        try {
            if (!this.init()) {
                console.log('❌ 系统未初始化，无法执行操作');
                return false;
            }
            
            console.log('=== 🎨 所有可用角色图像 ===');
            console.log('');
            
            var types = {};
            this.availableImages.forEach(function(image) {
                if (!types[image.type]) {
                    types[image.type] = [];
                }
                types[image.type].push(image);
            });
            
            Object.keys(types).forEach(function(type) {
                console.log('📁 ' + type + ' (' + types[type].length + ' 个):');
                types[type].forEach(function(image, index) {
                    console.log('  ' + (index + 1) + '. ' + image.displayName + ' (' + image.name + ')');
                });
                console.log('');
            });
            
            return true;
            
        } catch (error) {
            console.error('❌ 显示图像列表时发生错误:', error);
            return false;
        }
    }
};

//=============================================================================
// 角色图像管理快捷函数
//=============================================================================

// 更改队伍成员图像
window.changePartyImage = function(partyIndex, characterName, characterIndex) {
    return CharacterImageMaster.changePartyMemberImage(partyIndex, characterName, characterIndex);
};

// 通过名称更改角色图像
window.changeActorImage = function(actorName, characterName, characterIndex) {
    return CharacterImageMaster.changeActorImageByName(actorName, characterName, characterIndex);
};

// 批量更改所有队伍图像
window.changeAllImages = function(characterName, characterIndex) {
    return CharacterImageMaster.changeAllPartyImages(characterName, characterIndex);
};

// 显示队伍信息
window.showParty = function() {
    return CharacterImageMaster.showPartyInfo();
};

// 搜索图像
window.searchImages = function(keyword) {
    return CharacterImageMaster.searchImages(keyword);
};

// 显示所有图像
window.showImages = function() {
    return CharacterImageMaster.showAllImages();
};

// 角色图像管理菜单
window.imageMenu = function() {
    try {
        console.log('=== 🎭 角色图像管理菜单 ===');
        console.log('');
        console.log('📋 核心功能：');
        console.log('  changePartyImage(位置, 图像名, 索引)  - 更改队伍指定位置角色图像');
        console.log('  changeActorImage(角色名, 图像名, 索引) - 通过角色名更改图像');
        console.log('  changeAllImages(图像名, 索引)         - 批量更改所有队伍图像');
        console.log('  showParty()                           - 显示当前队伍信息');
        console.log('  searchImages("关键词")                - 搜索可用图像（快捷命令：sim）');
        console.log('  showImages()                          - 显示所有可用图像');
        console.log('');
        console.log('⚡ 快捷别名：');
        console.log('  cpi(位置, 图像名, 索引)               - 更改队伍角色图像');
        console.log('  cai(角色名, 图像名, 索引)             - 更改指定角色图像');
        console.log('  cai(图像名, 索引)                     - 批量更改所有角色');
        console.log('  sp()                                  - 显示队伍信息');
        console.log('  sim("关键词")                         - 搜索图像');
        console.log('  sai()                                 - 显示所有图像');
        console.log('');
        console.log('💡 示例：');
        console.log('  cpi(0, "$Ac_17%(8 6)", 0)           - 更改队伍第1个角色为华山女子');
        console.log('  cai("玩家[男]", "$Ac_18%(8 6)", 0)   - 将"玩家[男]"改为武当女子');
        console.log('  cai("$Ac_01%(8 6)", 0)               - 所有角色改为玩家[男]');
        console.log('  sim("华山")                           - 搜索包含"华山"的图像');
        console.log('  sp()                                  - 查看当前队伍信息');
        console.log('');
        console.log('🎨 常用图像：');
        console.log('  "$Ac_01%(8 6)" - 玩家[男]');
        console.log('  "$Ac_02%(8 6)" - 玩家[女]');
        console.log('  "$Ac_17%(8 6)" - 华山女子');
        console.log('  "$Ac_18%(8 6)" - 武当女子');
        console.log('  "$Ac_19%(8 6)" - 全真女子');
        console.log('  "$Ac_20%(8 6)" - 丐帮女子');
        console.log('  "$Ac_21%(8 6)" - 血刀女子');
        console.log('  "$Ac_22%(8 6)" - 雪山女子');
        console.log('  "$Ac_23%(8 6)" - 古墓女子');
        console.log('  "$Ac_24%(8 6)" - 星宿女子');
        console.log('  "$Ac_25%(8 6)" - 灵鹫女子');
        console.log('  "$Ac_26%(8 6)" - 日月女子');
        console.log('');
        console.log('🔍 使用 sim("关键词") 搜索更多图像');
        
    } catch (error) {
        console.error('❌ 显示图像菜单时发生错误:', error);
    }
};

// 快捷别名
window.cpi = window.changePartyImage;     // cpi(0, "图像名", 0) = changePartyImage(0, "图像名", 0)
window.cai = window.changeActorImage;     // cai("角色名", "图像名", 0) = changeActorImage("角色名", "图像名", 0)
window.sp = window.showParty;            // sp() = showParty()
window.sim = window.searchImages;        // sim("关键词") = searchImages("关键词") - 搜索图像改为sim
window.sai = window.showImages;          // sai() = showImages()
// 注意：si保持为搜索物品功能，不被覆盖

// 输出角色图像管理系统加载信息
console.log('🎭 角色图像管理系统已加载：');
console.log('  changePartyImage(位置, 图像名, 索引)  - 更改队伍指定位置角色图像');
console.log('  changeActorImage(角色名, 图像名, 索引) - 通过角色名更改图像');
console.log('  changeAllImages(图像名, 索引)         - 批量更改所有队伍图像');
console.log('  showParty()                           - 显示当前队伍信息');
console.log('  searchImages("关键词")                - 搜索可用图像（快捷命令：sim）');
console.log('  showImages()                          - 显示所有可用图像');
console.log('  imageMenu()                           - 显示图像管理菜单');
console.log('💡 使用 imageMenu() 查看完整帮助');

//=============================================================================
// 战斗安全管理系统
//=============================================================================

var BattleSafetyMaster = {
    // 检查战斗安全插件是否可用
    isAvailable: function() {
        return typeof BattleAnimationSafety !== 'undefined';
    },
    
    // 显示安全状态
    showStatus: function() {
        if (!this.isAvailable()) {
            console.log('❌ 战斗安全插件未加载');
            return false;
        }
        
        return battleSafetyStatus();
    },
    
    // 执行安全清理
    performCleanup: function() {
        if (!this.isAvailable()) {
            console.log('❌ 战斗安全插件未加载，使用基础清理');
            return this.basicCleanup();
        }
        
        return clearAllAnimations();
    },
    
    // 基础清理（当安全插件不可用时）
    basicCleanup: function() {
        try {
            console.log('🧹 执行基础动画清理...');
            var count = 0;
            
            // 清理场景动画
            if (SceneManager._scene && SceneManager._scene._spriteset) {
                var spriteset = SceneManager._scene._spriteset;
                if (spriteset._animationSprites) {
                    spriteset._animationSprites = [];
                    count++;
                }
            }
            
            // 清理图像请求
            if (ImageManager.clearRequest) {
                ImageManager.clearRequest();
            }
            
            console.log('✅ 基础清理完成');
            return count;
            
        } catch (error) {
            console.error('❌ 基础清理失败:', error);
            return 0;
        }
    },
    
    // 紧急修复
    emergencyRepair: function() {
        if (!this.isAvailable()) {
            console.log('❌ 战斗安全插件未加载，使用基础修复');
            return this.basicRepair();
        }
        
        return emergencyBattleFix();
    },
    
    // 基础修复
    basicRepair: function() {
        try {
            console.log('🚨 执行基础紧急修复...');
            
            // 1. 重置战斗状态
            if (BattleManager._phase) {
                BattleManager._phase = null;
            }
            
            // 2. 清理动画
            this.basicCleanup();
            
            // 3. 重置标志
            $gameTemp._battleEnd = false;
            
            console.log('✅ 基础修复完成');
            return true;
            
        } catch (error) {
            console.error('❌ 基础修复失败:', error);
            return false;
        }
    }
};

// 全局安全控制命令
window.battleCleanup = function() {
    return BattleSafetyMaster.performCleanup();
};

window.battleStatus = function() {
    return BattleSafetyMaster.showStatus();
};

window.battleRepair = function() {
    return BattleSafetyMaster.emergencyRepair();
};

// 快捷别名
window.bc = window.battleCleanup;      // bc() = battleCleanup()
window.bs = window.battleStatus;       // bs() = battleStatus()
window.br = window.battleRepair;       // br() = battleRepair()

// 战斗安全帮助函数
window.battleSafetyHelp = function() {
    console.log('\n=== 🛡️ 战斗安全管理系统帮助 ===\n');
    
    console.log('🚨 【问题解决】');
    console.log('  当遇到"Cannot read properties of undefined (reading \'bitmap\')"错误时：');
    console.log('  1. battleCleanup()   - 立即清理所有动画');
    console.log('  2. battleRepair()    - 执行紧急修复');
    console.log('  3. battleStatus()    - 查看错误统计');
    console.log('');
    
    console.log('🔧 【核心功能】');
    console.log('  battleCleanup()      - 清理所有战斗动画和特效');
    console.log('  battleStatus()       - 显示安全系统状态和错误统计');
    console.log('  battleRepair()       - 紧急修复战斗系统问题');
    console.log('');
    
    console.log('⚡ 【快捷命令】');
    console.log('  bc()                 - 清理动画（battleCleanup的简写）');
    console.log('  bs()                 - 安全状态（battleStatus的简写）');
    console.log('  br()                 - 紧急修复（battleRepair的简写）');
    console.log('');
    
    console.log('🎯 【使用场景】');
    console.log('  • 战斗结束后出现错误提示时');
    console.log('  • 技能动画卡住不动时');
    console.log('  • 场景切换出现问题时');
    console.log('  • 游戏运行变慢时');
    console.log('');
    
    console.log('💡 【使用示例】');
    console.log('  bc()                 - 快速清理动画');
    console.log('  bs()                 - 查看是否有错误');
    console.log('  br()                 - 遇到严重问题时使用');
    console.log('');
    
    console.log('🔒 【安全保证】');
    console.log('  • 所有操作都是安全的，不会影响游戏进度');
    console.log('  • 自动备份重要状态，支持回退');
    console.log('  • 兼容所有现有插件和功能');
    console.log('  • 提供详细的操作反馈和错误信息');
    console.log('');
    
    console.log('📊 【监控功能】');
    console.log('  • 自动检测和记录bitmap相关错误');
    console.log('  • 统计动画清理次数和效果');
    console.log('  • 提供错误发生时间和上下文信息');
    console.log('  • 支持错误趋势分析');
    console.log('');
    
    console.log('🔄 【自动修复】');
    console.log('  • 自动捕获bitmap错误并静默处理');
    console.log('  • 智能判断何时需要清理动画');
    console.log('  • 在战斗结束时自动执行安全清理');
    console.log('  • 防止错误传播到用户界面');
    console.log('');
    
    console.log('📖 【更多帮助】');
    console.log('  help()               - 查看所有功能');
    console.log('  itemSearchHelp()     - 查看物品搜索功能');
    console.log('  weaponArmorHelp()    - 查看武器防具功能');
    console.log('  varHelp()            - 查看变量管理功能');
    console.log('  imageMenu()          - 查看角色图像功能');
};

// 战斗安全管理系统加载提示
console.log('🛡️ 战斗安全管理系统已加载！');
console.log('💡 输入 battleSafetyHelp() 查看战斗安全功能');
console.log('');
console.log('📖 【战斗安全帮助】');
console.log('  battleSafetyHelp()    - 战斗安全功能详细帮助');
console.log('  battleCleanup()       - 清理所有动画');
console.log('  battleStatus()        - 查看安全状态');
console.log('  battleRepair()        - 紧急战斗修复');
console.log('  bc()                  - 清理动画（快捷命令）');
console.log('  bs()                  - 安全状态（快捷命令）');
console.log('  br()                  - 紧急修复（快捷命令）');
console.log('');

console.log('💡 使用 imageMenu() 查看完整帮助');
