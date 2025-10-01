//=============================================================================
// Yanfly Engine Plugins - Steal & Snatch
// YEP_StealSnatch.js
//=============================================================================

var Imported = Imported || {};
Imported.YEP_StealSnatch = true;

var Yanfly = Yanfly || {};
Yanfly.Steal = Yanfly.Steal || {};
Yanfly.Steal.version = 1.10;

//=============================================================================
 /*:
 * @plugindesc v1.10 允许你的角色能够从敌人那里偷窃和抢夺物品。
 * @author Yanfly Engine Plugins
 *
 * @param ---General---
 * @default
 *
 * @param Bonus Formula
 * @parent ---General---
 * @desc 用于确定偷窃奖励率的自定义公式。
 * @default (user.luk / (512 + user.luk)) / 3
 *
 * @param ---Auto Setup---
 * @default
 *
 * @param Gold Drop
 * @parent ---Auto Setup---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 这段英文的意思是：是否自动将敌人的金币掉落包括在可偷窃的物品中？
 * NO - false     YES - true
 * @default true
 *
 * @param Gold Rate
 * @parent ---Auto Setup---
 * @type number
 * @decimals 2
 * @min 0
 * @desc 如果自动包括金币掉落，偷窃的成功率是多少？
 * 0.00 - 0%     1.00 - 100%
 * @default 0.50
 *
 * @param Gold Removal
 * @parent ---Auto Setup---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 如果使用自动金币，是否在敌人被击败时移除敌人的金币奖励？
 * NO - false   YES - true
 * @default true
 *
 * @param Drop Items
 * @parent ---Auto Setup---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 是否自动将掉落的物品包括在可偷窃的物品中？
 * NO - false     YES - true
 * @default true
 *
 * @param Drop Rates
 * @parent ---Auto Setup---
 * @type number
 * @decimals 2
 * @min 0
 * @desc 如果掉落物品被包括在内，调整偷窃率为这个数值。
 * 0.00 - 0%     1.00 - 100%
 * @default 0.80
 *
 * @param Drop Removal
 * @parent ---Auto Setup---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 如果使用自动掉落，是否在敌人被击败时移除敌人的掉落奖励？
 *  NO - false   YES - true
 * @default true
 *
 * @param Automatic Debuff
 * @parent ---Auto Setup---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 如果一件武器或盔甲被偷走，是否自动通过装备的属性降低敌人的能力？
 *  NO - false   YES - true
 * @default true
 *
 * @param ---Battle Log---
 * @default
 *
 * @param Center Text
 * @parent ---Battle Log---
 * @type boolean
 * @on YES
 * @off NO
 * @desc 如果你使用的是 Battle Engine Core，是否将文本居中显示？
 * NO - false     YES - true
 * @default true
 *
 * @param Fail Text
 * @parent ---Battle Log---
 * @desc 如果偷窃物品失败时显示的文本。
 * %1 - Actor     %2 - Target
 * @default %1 couldn't steal from %2.
 *
 * @param Success Text
 * @parent ---Battle Log---
 * @desc 如果成功偷窃物品时显示的文本。
 * %1 - Actor   %2 - Target   %3 - Item   %4 - Icon
 * @default %1 steals %4%3 from %2!
 *
 * @param Steal Empty
 * @parent ---Battle Log---
 * @desc 如果目标身上没有剩下可偷窃的物品时显示的文本。
 * %1 - Target
 * @default %1 has nothing left to steal.
 *
 * @param Gold Format
 * @parent ---Battle Log---
 * @desc 当金币被偷窃时，它的格式将是什么样的。
 * %1 - Amount     %2 - Gold
 * @default %1 %2
 *
 * @param Steal Wait
 * @parent ---Battle Log---
 * @type number
 * @min 0
 * @desc 如果使用 Battle Engine Core，这是消息等待的帧数
 * @default 60
 *
 * @param ---Snatch Window---
 * @default
 *
 * @param Gold Help Text
 * @parent ---Snatch Window---
 * @desc 在帮助窗口中用于显示金币的文本。
 * %1 - Amount     %2 - Gold
 * @default There's %1 %2 for you to steal!
 *
 * @param Success Font Size
 * @parent ---Snatch Window---
 * @type number
 * @min 1
 * @desc 这段英文的意思是：用于显示成功率的字体大小。
 * Default: 28
 * @default 20
 *
 * @param Decimal Places
 * @parent ---Snatch Window---
 * @type number
 * @min 0
 * @desc 显示比率时的小数位数。
 * @default 0
 *
 * @param Already Stolen
 * @parent ---Snatch Window---
 * @desc 用于表示已经被盗取物品的文本。
 * @default Stolen
 *
 * @param ---Sound Effects---
 * @default
 *
 * @param Failure Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 失败偷窃时播放的音效。如果不想播放音效，可以留空。
 * @default Buzzer2
 *
 * @param Failure Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量。
 * @default 80
 *
 * @param Failure Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音调。
 * @default 120
 * 
 * @param Failure Pan
 * @parent ---Sound Effects---
 * @desc 此音效的音频左右平衡。
 * @default 0
 *
 * @param Empty Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 当没有东西可偷时播放的音效。
* 如果不想播放音效，可以留空
 * @default Evasion1
 *
 * @param Empty Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量。
 * @default 80
 *
 * @param Empty Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音高。
 * @default 120
 * 
 * @param Empty Pan
 * @parent ---Sound Effects---
 * @desc 此音效的音频左右平衡。
 * @default 0
 *
 * @param Item Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 当偷到物品时播放的音效。
 * 如果不想播放音效，可以留空。
 * @default Item1
 *
 * @param Item Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量设置。
 * @default 80
 *
 * @param Item Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音高设置。
 * @default 120
 * 
 * @param Item Pan
 * @parent ---Sound Effects---
 * @desc 此音效的左右声道平衡设置。
 * @default 0
 *
 * @param Weapon Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 当偷到武器时播放的音效。
* 如果不想播放音效，可以留空。
 * @default Equip1
 *
 * @param Weapon Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量设置。
 * @default 80
 *
 * @param Weapon Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音高设置。
 * @default 120
 * 
 * @param Weapon Pan
 * @parent ---Sound Effects---
 * @desc 此音效的左右声道平衡设置。
 * @default 0
 *
 * @param Armor Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 当偷到盔甲时播放的音效。
 * 如果不想播放音效，可以留空。
 * @default Equip2
 *
 * @param Armor Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量设置。
 * @default 80
 *
 * @param Armor Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音高设置。
 * @default 150
 * 
 * @param Armor Pan
 * @parent ---Sound Effects---
 * @desc 此音效的左右声道平衡设置。
 * @default 0
 *
 * @param Gold Sound
 * @parent ---Sound Effects---
 * @type file
 * @dir audio/se/
 * @require 1
 * @desc 当偷到金币时播放的音效。
* 如果不想播放音效，可以留空。
 * @default Shop2
 *
 * @param Gold Volume
 * @parent ---Sound Effects---
 * @desc 此音效的音量设置。
 * @default 80
 *
 * @param Gold Pitch
 * @parent ---Sound Effects---
 * @desc 此音效的音高设置。
 * @default 120
 * 
 * @param Gold Pan
 * @parent ---Sound Effects---
 * @desc 此音效的左右声道平衡设置。
 * @default 0
 *
 * @help
 * ============================================================================
 * Introduction
 * ============================================================================
 *
 * 偷窃是许多传统角色扮演游戏中常见的机制。
* 这个插件使您能够复制这个机制，并在此基础上增加更多的深度。
* *
 * 敌人除了默认掉落物品外，还可以有多个可偷取的物品。
* 当角色尝试从敌人那里偷东西时，角色有一定的概率使偷窃尝试成功。
* 如果成功，角色将从可偷取物品池中随机获得一个物品，且队伍会获得该物品。
* *
 * 除了偷窃之外，还有一个新机制叫做“抢夺”。
* 虽然偷窃允许你的角色从敌人那里随机获得物品，但抢夺则让你的角色可以锁定想要偷的物品，并只专注于偷取该物品。
* *
 * 这个插件的另一个功能是，偷取装备现在可以对敌人造成“ debuff”。
* 如果一个角色偷取了给予10点攻击力的剑，敌人将失去10点攻击力。这个功能是可以关闭的。
* 另一个新的（也是可选的）功能是能够偷取敌人的掉落物品。敌人在被击败后不一定总是掉落物品，但直接从敌人那里偷取会让玩家获得这些物品。一旦物品被偷取，它将不会在战斗结束时再次掉落。
* *
 * ============================================================================
 * Notetags
 * ============================================================================
 *
 * 使用以下标记来设置你的偷窃效果。
 *
 * Enemy Notetags:
 *   <Steal Item x: y%>
 *   <Steal Weapon x: y%>
 *   <Steal Armor x: y%>
 *   <Steal Gold x: y%>
 *   给敌人指定一个可以被偷取的物品。x 是物品的ID，y% 是该物品被偷取的概率。
 *    *
 *   <Steal Potion: y%>
 *   <Steal Short Sword: y%>
 *   <Steal Round Shield: y%>
 *   如果你决定使用物品名称而不是物品ID，可以使用上述标记格式。如果有多个物品具有相同的名称，系统将根据物品、武器和防具的顺序，优先选择ID最高的物品。
 *    *
 *   <Steal Resist: +x%>
 *   <Steal Resist: -x%>
 *   这是敌人对偷窃的固有抵抗力。
 *
 * Skill and Item Notetags:
 *   <Steal>
 *   <Steal: +x%>
 *   <Steal: -x%>
 *   这使得技能/物品具有偷窃属性。具有偷窃属性的行动将有机会偷取物品。这个标记适用于所有物品类型。如果使用带有 +x% 或 -x% 的标记，偷窃率将增加/减少 x%。
 *    *
 *   <Steal Item>
 *   <Steal Item: +x%>
 *   <Steal Item: -x%>
 *   这使得技能/物品具有偷窃属性。具有偷窃属性的行动将有机会偷取物品。这个标记将物品类型添加到可偷取物品池中。如果使用带有 +x% 或 -x% 的标记，物品类型的偷窃率将增加/减少 x%。
 *    *
 *   <Steal Weapon>
 *   <Steal Weapon: +x%>
 *   <Steal Weapon: -x%>
 *   这使得技能/物品具有偷窃属性。具有偷窃属性的行动将有机会偷取物品。这个标记将武器类型添加到可偷取物品池中。如果使用带有 +x% 或 -x% 的标记，武器物品类型的偷窃率将增加/减少 x%。
 *    *
 *   <Steal Armor>
 *   <Steal Armor: +x%>
 *   <Steal Armor: -x%>
 *   这使得技能/物品具有偷窃属性。具有偷窃属性的行动将有机会偷取物品。这个标记将盔甲类型添加到可偷取物品池中。如果使用带有 +x% 或 -x% 的标记，盔甲物品类型的偷窃率将增加/减少 x%。
 *    *
 *   <Steal Gold>
 *   <Steal Gold: +x%>
 *   <Steal Gold: -x%>
 *   这使得技能/物品具有偷窃属性。具有偷窃属性的行动将有机会偷取物品。这个标记将金币类型添加到可偷取物品池中。如果使用带有 +x% 或 -x% 的标记，金币的偷窃率将增加/减少 x%。
 *    *
 *   <Snatch>
 *   <Snatch: +x%>
 *   <Snatch: -x%>
 *   这使得技能/物品具有抢夺属性。具有抢夺属性的行动能够选择他们希望偷取的具体物品。这个标记适用于所有物品类型。如果使用带有 +x% 或 -x% 的标记，抢夺率将增加/减少 x%。
 *   * Note: 抢夺仅适用于有目标的技能/物品。
 *
 *   <Snatch Item>
 *   <Snatch Item: +x%>
 *   <Snatch Item: -x%>
 *   这使得技能/物品具有抢夺属性。具有抢夺属性的行动能够选择他们希望偷取的具体物品。这个标记将物品添加到物品池中。如果使用带有 +x% 或 -x% 的标记，物品的抢夺率将增加/减少 x%。
 * Note: 抢夺仅适用于有目标的技能/物品。
  *
 *   <Snatch Weapon>
 *   <Snatch Weapon: +x%>
 *   <Snatch Weapon: -x%>
 *   这使得技能/物品具有抢夺属性。具有抢夺属性的行动能够选择他们希望偷取的具体物品。这个标记将武器添加到物品池中。如果使用带有 +x% 或 -x% 的标记，武器的抢夺率将增加/减少 x%。
 *   * Note: 抢夺仅适用于有目标的技能/物品。
 *
 *   <Snatch Armor>
 *   <Snatch Armor: +x%>
 *   <Snatch Armor: -x%>
 *   这使得技能/物品具有抢夺属性。具有抢夺属性的行动能够选择他们希望偷取的具体物品。这个标记将盔甲添加到物品池中。如果使用带有 +x% 或 -x% 的标记，盔甲的抢夺率将增加/减少 x%。
 *   * Note: 抢夺仅适用于有目标的技能/物品。
 *
 *   <Snatch Gold>
 *   <Snatch Gold: +x%>
 *   <Snatch Gold: -x%>
 *   这使得技能/物品具有抢夺属性。具有抢夺属性的行动能够选择他们希望偷取的具体物品。这个标记将金币添加到物品池中。如果使用带有 +x% 或 -x% 的标记，金币的抢夺率将增加/减少 x%。
 *   * Note: 抢夺仅适用于有目标的技能/物品。
 *
 * Item, Weapon, and Armor Notetags:
 *   <Enable Automatic Debuff>
 *   <Disable Automatic Debuff>
 *   这让你覆盖该物品在参数中的“自动效果”设置。启用它将导致任何武器和盔甲根据偷取的装备降低敌人的参数。禁用它将不会发生这种情况。自动 debuff 只适用于武器和盔甲。
 *    *
 *   <Steal Sound Name: filename>
 *   如果你希望在物品被偷取时播放独特的音效，可以使用这个标记来实现。请在“文件名”中排除文件扩展名。
 *    *
 *   <Steal Sound Volume: x>
 *   要更改该物品在被偷取时播放的音效的音量，可以使用这个标记，并将 x 替换为你希望的音量级别。
 *    *
 *   <Steal Sound Pitch: x>
 *   要更改该物品在被偷取时播放的音效的音高，可以使用这个标记，并将 x 替换为你希望的音高。
 *    *
 *   <Steal Sound Pan: x>
 *   要更改该物品在被偷取时播放的音效的平衡（声音左右位置），可以使用这个标记，并将 x 替换为你希望的平移值。
 *    *
 * Actor, Class, Weapon, Armor, and State Notetags:
 *   <Steal Rate: +x%>
 *   <Steal Rate: -x%>
 *   <Steal Type Rate: +x%>
 *   <Steal Type Rate: -x%>
 *   增加/减少用户的偷窃率 x%。如果你使用了 'Type' 标记，请将 'Type' 替换为 'Item'、'Weapon'、'Armor' 或 'Gold'，以便仅对这些类型应用单独的偷窃率加成。
 *    *
 * ============================================================================
 * Lunatic Mode - Custom Steal Effects
 * ============================================================================
 *
 * 对于有 JavaScript 经验并且希望为单个技能和/或物品创建自定义偷窃率的用户，你可以使用这个标记来实现：
 * *
 * Skill and Item Notetags:
 *   <Custom Steal Rate>
 *   rate += user.hp / user.mhp;
 *   rate += user.level * 0.01;
 *   </Custom Steal Rate>
 *   'rate' 变量已经预先定义了默认的计算方式。你可以在此基础上添加或覆盖它。之后，'rate' 变量会被返回用于计算偷窃或抢夺的概率。这个公式适用于偷窃和抢夺。
 *    *
 *   <Custom Steal Success Effect>
 *   if (item) {
 *     user.gainHp(item.price);
 *   }
 *   </Custom Steal Success Effect>
 *   这允许在成功偷窃任何类型的物品后执行自定义效果。'item' 变量指的是被偷窃的物品。
 *    *
 * Item, Weapon, and Armor Notetags:
 *   <After Steal Effect>
 *   target.atk -= 10;
 *   user.addBuff(3, 5);
 *   </After Steal Effect>
 *   当这个物品、武器或盔甲被偷窃时，这段代码将会执行，并影响被偷窃物品的目标敌人。'item' 将指被偷窃的物品。'target' 将指被偷窃物品的目标敌人。'user' 将指偷窃物品的角色。
 *    *
 * ============================================================================
 * Changelog
 * ============================================================================
 *
 * Version 1.10:
 * - Bypass the isDevToolsOpen() error when bad code is inserted into a script
 * call or custom Lunatic Mode code segment due to updating to MV 1.6.1.
 *
 * Version 1.09:
 * - Updated for RPG Maker MV version 1.5.0.
 *
 * Version 1.08:
 * - Lunatic Mode fail safes added.
 *
 * Version 1.07:
 * - Fixed a bug with the <Steal Rate: +/-x%> notetags not working.
 *
 * Version 1.06:
 * - Added <Custom Steal Success Effect> Lunatic Mode notetag for skills and
 * item usage.
 *
 * Version 1.05a:
 * - Updated for RPG Maker MV version 1.1.0.
 * - Updated Imported name to YEP_StealSnatch.
 *
 * Version 1.04:
 * - Fixed a bug with <Steal Rate: +x%> notetag that caused the game to freeze.
 *
 * Version 1.03:
 * - Added 'Steal Wait' plugin parameter to add a wait time for those using the
 * Battle Engine Core.
 *
 * Version 1.02:
 * - Message Core's WordWrap will now apply to snatch item descriptions.
 *
 * Version 1.01:
 * - 'Success Text' plugin parameter now has %4 for you to add in an icon for
 * the item you just stole. This requires the most recent Battle Engine Core if
 * you are using it.
 * - If enemies have 0 gold, they will not be automatically included in the
 * list of stealable items.
 *
 * Version 1.00:
 * - Finished Plugin!
 */
 //=============================================================================

//=============================================================================
// Parameter Variables
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_StealSnatch');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.StealBonusFormula = String(Yanfly.Parameters['Bonus Formula']);

Yanfly.Param.StealGold = eval(String(Yanfly.Parameters['Gold Drop']));
Yanfly.Param.StealGoldRate = Number(Yanfly.Parameters['Gold Rate']);
Yanfly.Param.StealGoldRemove = eval(String(Yanfly.Parameters['Gold Removal']));
Yanfly.Param.StealDrops = eval(String(Yanfly.Parameters['Drop Items']));
Yanfly.Param.StealDropRate = Number(Yanfly.Parameters['Drop Rates']);
Yanfly.Param.StealDropRemove = eval(String(Yanfly.Parameters['Drop Removal']));
Yanfly.Param.StealAutoEff = eval(String(Yanfly.Parameters['Automatic Debuff']));

Yanfly.Param.StealCenter = eval(String(Yanfly.Parameters['Center Text']));
Yanfly.Param.StealFail = String(Yanfly.Parameters['Fail Text']);
Yanfly.Param.StealSuccess = String(Yanfly.Parameters['Success Text']);
Yanfly.Param.StealEmpty = String(Yanfly.Parameters['Steal Empty']);
Yanfly.Param.StealGoldFmt = String(Yanfly.Parameters['Gold Format']);
Yanfly.Param.StealWait = Number(Yanfly.Parameters['Steal Wait']);

Yanfly.Param.SnatchHelpText = String(Yanfly.Parameters['Gold Help Text']);
Yanfly.Param.SnatchFontSize = Number(Yanfly.Parameters['Success Font Size']);
Yanfly.Param.SnatchDecimal = Number(Yanfly.Parameters['Decimal Places']);
Yanfly.Param.SnatchStolen = String(Yanfly.Parameters['Already Stolen']);

Yanfly.Param.StealSEFail = {
  name:   String(Yanfly.Parameters['Failure Sound']),
  volume: Number(Yanfly.Parameters['Failure Volume']),
  pitch:  Number(Yanfly.Parameters['Failure Pitch']),
  pan:    Number(Yanfly.Parameters['Failure Pan'])
};
Yanfly.Param.StealSEEmpty = {
  name:   String(Yanfly.Parameters['Empty Sound']),
  volume: Number(Yanfly.Parameters['Empty Volume']),
  pitch:  Number(Yanfly.Parameters['Empty Pitch']),
  pan:    Number(Yanfly.Parameters['Empty Pan'])
};
Yanfly.Param.StealSEItem = {
  name:   String(Yanfly.Parameters['Item Sound']),
  volume: Number(Yanfly.Parameters['Item Volume']),
  pitch:  Number(Yanfly.Parameters['Item Pitch']),
  pan:    Number(Yanfly.Parameters['Item Pan'])
};
Yanfly.Param.StealSEWeapon = {
  name:   String(Yanfly.Parameters['Weapon Sound']),
  volume: Number(Yanfly.Parameters['Weapon Volume']),
  pitch:  Number(Yanfly.Parameters['Weapon Pitch']),
  pan:    Number(Yanfly.Parameters['Weapon Pan'])
};
Yanfly.Param.StealSEArmor = {
  name:   String(Yanfly.Parameters['Armor Sound']),
  volume: Number(Yanfly.Parameters['Armor Volume']),
  pitch:  Number(Yanfly.Parameters['Armor Pitch']),
  pan:    Number(Yanfly.Parameters['Armor Pan'])
};
Yanfly.Param.StealSEGold = {
  name:   String(Yanfly.Parameters['Gold Sound']),
  volume: Number(Yanfly.Parameters['Gold Volume']),
  pitch:  Number(Yanfly.Parameters['Gold Pitch']),
  pan:    Number(Yanfly.Parameters['Gold Pan'])
};

//=============================================================================
// DataManager
//=============================================================================

Yanfly.Steal.DataManager_isDatabaseLoaded = DataManager.isDatabaseLoaded;
DataManager.isDatabaseLoaded = function() {
  if (!Yanfly.Steal.DataManager_isDatabaseLoaded.call(this)) return false;
  if (!Yanfly._loaded_YEP_StealSnatch) {
    this.processStealNotetagsI($dataItems);
    this.processStealNotetagsW($dataWeapons);
    this.processStealNotetagsA($dataArmors);
    this.processStealNotetags1($dataEnemies);
    this.processStealNotetags2($dataSkills);
    this.processStealNotetags2($dataItems);
    this.processStealNotetags3($dataItems);
    this.processStealNotetags3($dataWeapons);
    this.processStealNotetags3($dataArmors);
    this.processStealNotetags4($dataActors);
    this.processStealNotetags4($dataClasses);
    this.processStealNotetags4($dataWeapons);
    this.processStealNotetags4($dataArmors);
    this.processStealNotetags4($dataStates);
    Yanfly._loaded_YEP_StealSnatch = true;
  }
  return true;
};

DataManager.processStealNotetagsI = function(group) {
  if (Yanfly.ItemIdRef) return;
  Yanfly.ItemIdRef = {};
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    if (obj.name.length <= 0) continue;
    Yanfly.ItemIdRef[obj.name.toUpperCase()] = n;
  }
};

DataManager.processStealNotetagsW = function(group) {
  if (Yanfly.WeaponIdRef) return;
  Yanfly.WeaponIdRef = {};
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    if (obj.name.length <= 0) continue;
    Yanfly.WeaponIdRef[obj.name.toUpperCase()] = n;
  }
};

DataManager.processStealNotetagsA = function(group) {
  if (Yanfly.ArmorIdRef) return;
  Yanfly.ArmorIdRef = {};
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    if (obj.name.length <= 0) continue;
    Yanfly.ArmorIdRef[obj.name.toUpperCase()] = n;
  }
};

DataManager.processStealNotetags1 = function(group) {
  var note1i = /<(?:STEAL I|STEAL ITEM)[ ](\d+):[ ](\d+)([%％])>/i;
  var note1w = /<(?:STEAL W|STEAL WEAPON)[ ](\d+):[ ](\d+)([%％])>/i;
  var note1a = /<(?:STEAL A|STEAL ARMOR)[ ](\d+):[ ](\d+)([%％])>/i;
  var note1g = /<(?:STEAL G|STEAL GOLD)[ ](\d+):[ ](\d+)([%％])>/i;
  var note1t = /<(?:STEAL)[ ](.*):[ ](\d+)([%％])>/i;
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    var notedata = obj.note.split(/[\r\n]+/);

    this.processAutoSetupSteal(obj);
    obj.stealResist = 0;
    
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(note1i)) {
        var type = 'item';
        var id = parseInt(RegExp.$1);
        var rate = parseFloat(RegExp.$2);
        var entry = this.processCreateStealItem(type, id, rate);
        obj.stealableItems.push(entry);
      } else if (line.match(note1w)) {
        var type = 'weapon';
        var id = parseInt(RegExp.$1);
        var rate = parseFloat(RegExp.$2);
        var entry = this.processCreateStealItem(type, id, rate);
        obj.stealableItems.push(entry);
      } else if (line.match(note1a)) {
        var type = 'armor';
        var id = parseInt(RegExp.$1);
        var rate = parseFloat(RegExp.$2);
        var entry = this.processCreateStealItem(type, id, rate);
        obj.stealableItems.push(entry);
      } else if (line.match(note1g)) {
        var type = 'gold';
        var id = parseInt(RegExp.$1);
        var rate = parseFloat(RegExp.$2);
        var entry = this.processCreateStealItem(type, id, rate);
        obj.stealableItems.push(entry);
      } else if (line.match(note1t)) {
        var name = String(RegExp.$1).toUpperCase();
        var rate = parseFloat(RegExp.$2);
        if (Yanfly.ItemIdRef[name]) {
          var type = 'item';
          var id = Yanfly.ItemIdRef[name];
        } else if (Yanfly.WeaponIdRef[name]) {
          var type = 'weapon';
          var id = Yanfly.WeaponIdRef[name];
        } else if (Yanfly.ArmorIdRef[name]) {
          var type = 'armor';
          var id = Yanfly.ArmorIdRef[name];
        } else {
          continue;
        }
        var entry = this.processCreateStealItem(type, id, rate);
        obj.stealableItems.push(entry);
      } else if (line.match(/<(?:STEAL RESIST):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.stealResist = parseFloat(RegExp.$1) * 0.01;
      }
    }
  }
};

DataManager.processAutoSetupSteal = function(obj) {
    obj.stealableItems = [];
    if (Yanfly.Param.StealGold && obj.gold > 0) {
      var rate = Yanfly.Param.StealGoldRate * 100;
      var entry = this.processCreateStealItem('gold', obj.gold, rate, true)
      obj.stealableItems.push(entry);
    }
    if (Yanfly.Param.StealDrops) {
      var max = obj.dropItems.length;
      for (var i = 0; i < max; ++i) {
        var drop = obj.dropItems[i];
        this.processConvertDropStealable(obj, drop);
      }
    }
};

DataManager.processConvertDropStealable = function(obj, drop) {
    if (!drop) return;
    if (drop.kind <= 0) return;
    switch (drop.kind) {
    case 1:
      var type = 'item';
      break;
    case 2:
      var type = 'weapon';
      break;
    case 3:
      var type = 'armor';
      break;
    }
    var id = drop.dataId;
    var rate = 1 / drop.denominator || 1;
    rate *= Yanfly.Param.StealDropRate;
    rate *= 100;
    var entry = this.processCreateStealItem(type, id, rate, true);
    obj.stealableItems.push(entry);
};

DataManager.processCreateStealItem = function(type, id, rate, drop) {
    drop = drop || false;
    var obj = {
      type: String(type).toLowerCase(),
      id: parseInt(id),
      rate: parseFloat(rate) * 0.01,
      isStolen: false,
      isDrop: drop
    }
    return obj;
};

DataManager.processStealNotetags2 = function(group) {
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    var notedata = obj.note.split(/[\r\n]+/);

    obj.steal = 'none';
    obj.stealRate = {
      all: 0,
      item: 0,
      weapon: 0,
      armor: 0,
      gold: 0
    };
    obj.stealType = [];
    var evalMode = 'none';
    obj.stealRateEval = '';
    obj.stealSuccessEval = '';
    
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(/<(?:STEAL)>/i)) {
        obj.steal = 'steal';
        obj.stealType = ['all'];
      } else if (line.match(/<(?:STEAL):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'steal';
        obj.stealType = ['all'];
        obj.stealRate['all'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:STEAL ITEM)>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('item');
      } else if (line.match(/<(?:STEAL ITEM):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('item');
        obj.stealRate['item'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:STEAL WEAPON)>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('weapon');
      } else if (line.match(/<(?:STEAL WEAPON):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('weapon');
        obj.stealRate['weapon'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:STEAL ARMOR)>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('armor');
      } else if (line.match(/<(?:STEAL ARMOR):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('armor');
        obj.stealRate['armor'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:STEAL GOLD)>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('gold');
      } else if (line.match(/<(?:STEAL GOLD):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'steal';
        obj.stealType.push('gold');
        obj.stealRate['gold'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:SNATCH)>/i)) {
        obj.steal = 'snatch';
        obj.stealType = ['all'];
      } else if (line.match(/<(?:SNATCH):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'snatch';
        obj.stealType = ['all'];
        obj.stealRate['all'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:SNATCH ITEM)>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('item');
      } else if (line.match(/<(?:SNATCH ITEM):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('item');
        obj.stealRate['item'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:SNATCH WEAPON)>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('weapon');
      } else if (line.match(/<(?:SNATCH WEAPON):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('weapon');
        obj.stealRate['weapon'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:SNATCH ARMOR)>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('armor');
      } else if (line.match(/<(?:SNATCH ARMOR):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('armor');
        obj.stealRate['armor'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:SNATCH GOLD)>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('gold');
      } else if (line.match(/<(?:SNATCH GOLD):[ ]([\+\-]\d+)([%％])>/i)) {
        obj.steal = 'snatch';
        obj.stealType.push('gold');
        obj.stealRate['gold'] = parseFloat(RegExp.$1) * 0.01;
      } else if (line.match(/<(?:CUSTOM STEAL RATE)>/i)) {
        evalMode = 'custom steal rate';
      } else if (line.match(/<\/(?:CUSTOM STEAL RATE)>/i)) {
        evalMode = 'none';
      } else if (evalMode === 'custom steal rate') {
        obj.stealRateEval = obj.stealRateEval + line + '\n';
      } else if (line.match(/<(?:CUSTOM STEAL SUCCESS EFFECT)>/i)) {
        evalMode = 'custom steal success effect';
      } else if (line.match(/<\/(?:CUSTOM STEAL SUCCESS EFFECT)>/i)) {
        evalMode = 'none';
      } else if (evalMode === 'custom steal success effect') {
        obj.stealSuccessEval = obj.stealSuccessEval + line + '\n';
      }
    }
  }
};

DataManager.processStealNotetags3 = function(group) {
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    var notedata = obj.note.split(/[\r\n]+/);

    this.createStealSound(obj);
    obj.autoDebuff = Yanfly.Param.StealAutoEff;
    obj.afterStealEval = '';
    var evalMode = 'none';
    
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(/<(?:STEAL SOUND NAME):[ ](.*)>/i)) {
        var value = String(RegExp.$1);
        obj.stealSound['name'] = value;
      } else if (line.match(/<(?:STEAL SOUND VOLUME):[ ](\d+)>/i)) {
        var value = parseInt(RegExp.$1);
        obj.stealSound['volume'] = value;
      } else if (line.match(/<(?:STEAL SOUND PITCH):[ ](\d+)>/i)) {
        var value = parseInt(RegExp.$1);
        obj.stealSound['pitch'] = value;
      } else if (line.match(/<(?:STEAL SOUND PAN):[ ](\d+)>/i)) {
        var value = parseInt(RegExp.$1);
        obj.stealSound['pan'] = value;
      } else if (line.match(/<(?:ENABLE AUTOMATIC DEBUFF)>/i)) {
        obj.autoDebuff = true;
      } else if (line.match(/<(?:DISABLE AUTOMATIC DEBUFF)>/i)) {
        obj.autoDebuff = false;
      }
    }
    if (obj.autoDebuff) this.processAutomaticStealDebuff(obj);
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(/<(?:AFTER STEAL EFFECT)>/i)) {
        evalMode = 'after steal effect';
      } else if (line.match(/<\/(?:AFTER STEAL EFFECT)>/i)) {
        evalMode = 'none';
      } else if (evalMode === 'after steal effect') {
        obj.afterStealEval = obj.afterStealEval + line + '\n';
      }
    }
  }
};

DataManager.processAutomaticStealDebuff = function(obj) {
    if (this.isItem(obj)) return;
    for (var i = 0; i < 8; ++i) {
      var line = 'target._paramPlus[' + i + '] -= item.params[' + i + ']';
      obj.afterStealEval = obj.afterStealEval + line + '\n';
    }
};

DataManager.createStealSound = function(obj) {
    if (this.isWeapon(obj)) {
      obj.stealSound = JsonEx.makeDeepCopy(Yanfly.Param.StealSEWeapon);
    } else if (this.isArmor(obj)) {
      obj.stealSound = JsonEx.makeDeepCopy(Yanfly.Param.StealSEArmor);
    } else {
      obj.stealSound = JsonEx.makeDeepCopy(Yanfly.Param.StealSEItem);
    }
};

DataManager.processStealNotetags4 = function(group) {
  for (var n = 1; n < group.length; n++) {
    var obj = group[n];
    var notedata = obj.note.split(/[\r\n]+/);

    obj.stealRateBonus = [0, 0, 0, 0, 0];
    
    for (var i = 0; i < notedata.length; i++) {
      var line = notedata[i];
      if (line.match(/<(?:STEAL RATE):[ ]([\+\-]\d+)([%％])>/i)) {
        var rate = parseFloat(RegExp.$1) * 0.01;
        for (var j = 0; j < 5; ++j) {
          obj.stealRateBonus[j] += rate;
        }
      } else if (line.match(/<(?:STEAL ITEM RATE):[ ]([\+\-]\d+)([%％])>/i)) {
        var rate = parseFloat(RegExp.$1) * 0.01;
        obj.stealRateBonus[1] += rate;
      } else if (line.match(/<(?:STEAL WEAPON RATE):[ ]([\+\-]\d+)([%％])>/i)) {
        var rate = parseFloat(RegExp.$1) * 0.01;
        obj.stealRateBonus[2] += rate;
      } else if (line.match(/<(?:STEAL ARMOR RATE):[ ]([\+\-]\d+)([%％])>/i)) {
        var rate = parseFloat(RegExp.$1) * 0.01;
        obj.stealRateBonus[3] += rate;
      } else if (line.match(/<(?:STEAL GOLD RATE):[ ]([\+\-]\d+)([%％])>/i)) {
        var rate = parseFloat(RegExp.$1) * 0.01;
        obj.stealRateBonus[4] += rate;
      }
    }
  }
};

//=============================================================================
// Game_Battler
//=============================================================================

Game_Battler.prototype.stealableItems = function() {
    return [];
};

Game_Battler.prototype.allItemsStolen = function(skill) {
    return false;
};

Game_Battler.prototype.stealRateBonus = function(type) {
    var rate = 0;
    for (var i = 0; i < this.states().length; ++i) {
      var state = this.states()[i];
      if (!state) continue;
      rate += state.stealRateBonus[type];
    }
    return rate;
};

Game_Battler.prototype.stealRateBonusType = function(type) {
    var arr = ['all', 'item', 'weapon', 'armor', 'gold'];
    var index = arr.indexOf(type);
    return this.stealRateBonus(index);
};

Game_Battler.prototype.afterStealEval = function(target, skill, item) {
    if (item.afterStealEval === '') return;
    var a = this;
    var user = this;
    var subject = this;
    var b = target;
    var s = $gameSwitches._data;
    var v = $gameVariables._data;
    var code = item.afterStealEval;
    try {
      eval(code);
    } catch (e) {
      Yanfly.Util.displayError(e, code, 'AFTER STEAL CUSTOM EFFECT ERROR');
    }
    user.refresh();
    target.refresh();
};

Game_Battler.prototype.afterStealSuccessEval = function(target, skill, item) {
    if (skill.stealSuccessEval === '') return;
    var a = this;
    var user = this;
    var subject = this;
    var b = target;
    var s = $gameSwitches._data;
    var v = $gameVariables._data;
    var code = skill.stealSuccessEval;
    try {
      eval(code);
    } catch (e) {
      Yanfly.Util.displayError(e, code, 'AFTER STEAL SUCCESS EFFECT ERROR');
    }
    user.refresh();
    target.refresh();
};

//=============================================================================
// Game_Actor
//=============================================================================

Game_Actor.prototype.stealRateBonus = function(type) {
    var rate = Game_Battler.prototype.stealRateBonus.call(this, type);
    rate += this.actor().stealRateBonus[type];
    rate += this.currentClass().stealRateBonus[type];
    for (var i = 0; i < this.equips().length; ++i) {
      var equip = this.equips()[i];
      if (!equip) continue;
      if (!equip.stealRateBonus) continue;
      rate += equip.stealRateBonus[type];
    }
    return rate;
};

//=============================================================================
// Game_Enemy
//=============================================================================

Yanfly.Steal.Game_Enemy_setup = Game_Enemy.prototype.setup;
Game_Enemy.prototype.setup = function(enemyId, x, y) {
    Yanfly.Steal.Game_Enemy_setup.call(this, enemyId, x, y);
    this.createStealableItems();
};

Game_Enemy.prototype.createStealableItems = function() {
    this._stealableItems = JsonEx.makeDeepCopy(this.enemy().stealableItems);
};

Game_Enemy.prototype.stealableItems = function() {
    if (this._stealableItems === undefined) this.createStealableItems();
    return this._stealableItems;
};

Game_Enemy.prototype.allItemsStolen = function(skill) {
    if (this.stealableItems().length <= 0) return true;
    var max = this.stealableItems().length;
    for (var i = 0; i < max; ++i) {
      var stealable = this.stealableItems()[i];
      if (!skill.stealType.contains('all')) {
        if (!skill.stealType.contains(stealable.type)) continue;
      }
      if (!stealable.isStolen) return false;
    }
    return true;
};

Game_Enemy.prototype.stealResist = function() {
    var value = this.enemy().stealResist;
    return value;
};

if (Yanfly.Param.StealGoldRemove) {

Yanfly.Steal.Game_Enemy_gold = Game_Enemy.prototype.gold;
Game_Enemy.prototype.gold = function() {
    var gold = Yanfly.Steal.Game_Enemy_gold.call(this);
    var max = this.stealableItems().length;
    for (var i = 0; i < max; ++i) {
      var stealable = this.stealableItems()[i];
      if (stealable.type !== 'gold') continue;
      if (!stealable.isStolen) continue;
      if (!stealable.isDrop) continue;
      stealable.isDrop = false;
      gold = 0;
    }
    return gold;
};

} // Yanfly.Param.StealGoldRemove

if (Yanfly.Param.StealDropRemove) {

Yanfly.Steal.Game_Enemy_makeDropItems = Game_Enemy.prototype.makeDropItems;
Game_Enemy.prototype.makeDropItems = function() {
    var drops = Yanfly.Steal.Game_Enemy_makeDropItems.call(this);
    var max = this.stealableItems().length;
    for (var i = 0; i < max; ++i) {
      var stealable = this.stealableItems()[i];
      if (stealable.type === 'gold') continue;
      if (!stealable.isStolen) continue;
      if (!stealable.isDrop) continue;
      stealable.isDrop = false;
      var id = stealable.id;
      if (stealable.type === 'item') {
        var item = $dataItems[id];
      } else if (stealable.type === 'weapons') {
        var item = $dataWeapons[id];
      } else {
        var item = $dataArmors[id];
      }
      var index = drops.indexOf(item);
      drops.splice(index, 1);
    }
    return drops;
};

} // Yanfly.Param.StealDropRemove

//=============================================================================
// Game_Action
//=============================================================================

Yanfly.Steal.Game_Action_applyItemUserEffect =
    Game_Action.prototype.applyItemUserEffect;
Game_Action.prototype.applyItemUserEffect = function(target) {
    Yanfly.Steal.Game_Action_applyItemUserEffect.call(this, target);
    this.applyItemStealEffect(target);
    this.applyItemSnatchEffect(target);
};

Game_Action.prototype.applyItemStealEffect = function(target) {
    if (!this.canProcessSteal(target)) return;
    if (target.allItemsStolen(this.item())) {
      return this.displayStealEmpty(target);
    }
    for (var i = 0; i < target.stealableItems().length; ++i) {
      var stealable = target.stealableItems()[i];
      if (!this.matchStealType(target, stealable)) continue;
      var rate = this.getStealableRate(target, stealable);
      var result = this.makeStealRandom(target, stealable) < rate;
      if (result) {
        this.getStealableItem(target, stealable);
        return;
      }
    }
    this.displayStealFailure(target);
};

Game_Action.prototype.applyItemSnatchEffect = function(target) {
    if (!this.canProcessSnatch(target)) return;
    var index = this._snatchTargetIndex || 0;
    var stealable = target.stealableItems()[index];
    if (this.matchStealType(target, stealable)) {
      var rate = this.getStealableRate(target, stealable);
      var result = this.makeStealRandom(target, stealable) < rate;
      if (result) {
        this.getStealableItem(target, stealable);
        return;
      }
    }
    this.displayStealFailure(target);
};

Game_Action.prototype.canProcessSteal = function(target) {
    if (!this.item()) return false;
    if (!this.subject().isActor()) return false;
    if (!target.isEnemy()) return false;
    return this.isStealAction();
};

Game_Action.prototype.isStealAction = function() {
    return this.item().steal === 'steal';
};

Game_Action.prototype.canProcessSnatch = function(target) {
    if (!this.item()) return false;
    if (!this.subject().isActor()) return false;
    if (!target.isEnemy()) return false;
    return this.isSnatchAction();
};

Game_Action.prototype.isSnatchAction = function() {
    if (!this.needsSelection()) return false;
    return this.item().steal === 'snatch';
};

Game_Action.prototype.matchStealType = function(target, stealable) {
    if (stealable.isStolen) return false;
    var skill = this.item();
    if (skill.stealType.contains('all')) return true;
    return skill.stealType.contains(stealable.type);
};

Game_Action.prototype.getStealableRate = function(target, stealable) {
    var rate = parseFloat(stealable.rate);
    rate += this.item().stealRate['all'];
    rate += this.item().stealRate[stealable.type];
    rate += this.subject().stealRateBonusType(stealable.type);
    rate += this.stealBonusFormula(target);
    rate -= target.stealResist();
    rate = this.customStealRateEval(target, stealable, rate);
    return rate;
};

Game_Action.prototype.stealBonusFormula = function(target) {
    var rate = 0;
    var item = this.item();
    var skill = this.item();
    var a = this.subject();
    var user = this.subject();
    var subject = this.subject();
    var b = target;
    var s = $gameSwitches._data;
    var v = $gameVariables._data;
    var code = Yanfly.Param.StealBonusFormula;
    try {
      rate = eval(code);
    } catch (e) {
      Yanfly.Util.displayError(e, code, 'STEAL BONUS FORMULA ERROR');
    }
    return rate;
};

Game_Action.prototype.customStealRateEval = function(target, stealable, rate) {
    if (this.item().stealRateEval === '') return rate;
    var item = this.item();
    var skill = this.item();
    var a = this.subject();
    var user = this.subject();
    var subject = this.subject();
    var b = target;
    var s = $gameSwitches._data;
    var v = $gameVariables._data;
    var code = skill.stealRateEval;
    try {
      eval(code);
    } catch (e) {
      Yanfly.Util.displayError(e, code, 'STEAL RATE FORMULA ERROR');
    }
    return rate;
};

Game_Action.prototype.makeStealRandom = function(target, stealable) {
    var rate = Math.random();
    return rate;
};

Game_Action.prototype.getStealableItem = function(target, stealable) {
    stealable.isStolen = true;
    var id = stealable.id;
    var name = '';
    var icon = '';
    switch (stealable.type) {
    case 'item':
      var item = $dataItems[id];
      this.playStealSound(item.stealSound);
      $gameParty.gainItem(item, 1);
      var name = item.name;
      var icon = '\\i[' + item.iconIndex + ']';
      this.afterStealEffect(target, item);
      break;
    case 'weapon':
      var item = $dataWeapons[id];
      this.playStealSound(item.stealSound);
      $gameParty.gainItem(item, 1);
      var name = item.name;
      var icon = '\\i[' + item.iconIndex + ']';
      this.afterStealEffect(target, item);
      break;
    case 'armor':
      var item = $dataArmors[id];
      this.playStealSound(item.stealSound);
      $gameParty.gainItem(item, 1);
      var name = item.name;
      var icon = '\\i[' + item.iconIndex + ']';
      this.afterStealEffect(target, item);
      break;
    case 'gold':
      $gameParty.gainGold(id);
      this.playStealSound(Yanfly.Param.StealSEGold);
      var fmt = Yanfly.Param.StealGoldFmt;
      var name = fmt.format(Yanfly.Util.toGroup(id), TextManager.currencyUnit);
      if (Imported.YEP_CoreEngine && Yanfly.Icon.Gold > 0) {
        var icon = '\\i[' + Yanfly.Icon.Gold + ']';
      }
      this.subject().afterStealSuccessEval(target, this.item(), null);
      break;
    }
    this.makeBattleEngineCoreStealWait();
    var fmt = Yanfly.Param.StealSuccess;
    if (fmt === '') return;
    var text = fmt.format(this.subject().name(), target.name(), name, icon);
    this.displayStealText(text);
};

Game_Action.prototype.afterStealEffect = function(target, item) {
    this.subject().afterStealSuccessEval(target, this.item(), item);
    this.subject().afterStealEval(target, this.item(), item);
};

Game_Action.prototype.makeBattleEngineCoreStealWait = function() {
    if (!Imported.YEP_BattleEngineCore) return;
    var frames = Yanfly.Param.StealWait;
    if (frames > 0) BattleManager._actionList.push(['WAIT', [frames]]);
};

Game_Action.prototype.displayStealText = function(text) {
    if (!$gameParty.inBattle()) return;
    var scene = SceneManager._scene;
    if (text === '') return;
    if (!scene._logWindow) return;
    if (Yanfly.Param.StealCenter) text = '<CENTER>' + text;
    var win = scene._logWindow;
    win._lines.push(text);
    win.refresh();
};

Game_Action.prototype.playStealSound = function(sound) {
    if (!sound) return;
    if (sound.name && sound.name !== '') AudioManager.playSe(sound);
};

Game_Action.prototype.displayStealFailure = function(target) {
    this.playStealSound(Yanfly.Param.StealSEFail);
    var fmt = Yanfly.Param.StealFail;
    if (fmt === '') return;
    var text = fmt.format(this.subject().name(), target.name());
    this.displayStealText(text);
    this.makeBattleEngineCoreStealWait();
};

Game_Action.prototype.displayStealEmpty = function(target) {
    this.playStealSound(Yanfly.Param.StealSEEmpty);
    var fmt = Yanfly.Param.StealEmpty;
    if (fmt === '') return;
    var text = fmt.format(target.name());
    this.displayStealText(text);
    this.makeBattleEngineCoreStealWait();
};

Game_Action.prototype.setSnatchTarget = function(index) {
    this._snatchTargetIndex = index;
};

//=============================================================================
// Window_SnatchItem
//=============================================================================

function Window_SnatchItem() {
    this.initialize.apply(this, arguments);
}

Window_SnatchItem.prototype = Object.create(Window_ItemList.prototype);
Window_SnatchItem.prototype.constructor = Window_BattleItem;

Window_SnatchItem.prototype.initialize = function(itemWindow) {
    var wx = itemWindow.x;
    var wy = itemWindow.y;
    var ww = itemWindow.width;
    var wh = itemWindow.height;
    this._wordWrap = false;
    if (Imported.YEP_MessageCore && eval(Yanfly.Param.MSGDescWrap)) {
      this._wordWrap = true;
    }
    Window_ItemList.prototype.initialize.call(this, wx, wy, ww, wh);
    this.hide();
    this._enemy = null;
    this._action = null;
};

Window_SnatchItem.prototype.show = function() {
    this.select(0);
    this.showHelpWindow();
    Window_ItemList.prototype.show.call(this);
    this.activate();
};

Window_SnatchItem.prototype.hide = function() {
    this.hideHelpWindow();
    Window_ItemList.prototype.hide.call(this);
};

Window_SnatchItem.prototype.setDetails = function(enemy, action) {
    this._enemy = enemy;
    this._action = action;
    this.refresh();
    this.show();
};

Window_SnatchItem.prototype.isEnabled = function(stealable) {
    if (!stealable) return false;
    if (!this._action) return false;
    if (!this._action.item()) return false;
    if (stealable.isStolen) return false;
    if (this._action.item().stealType.contains('all')) return true;
    return this._action.item().stealType.contains(stealable.type);
};

Window_SnatchItem.prototype.makeItemList = function() {
    this._data = [];
    if (!this._enemy) return;
    this._data = this._enemy.stealableItems().clone();
};

Window_SnatchItem.prototype.drawItem = function(index) {
    var stealable = this._data[index];
    if (!stealable) return;
    var rect = this.itemRect(index);
    rect.width -= this.textPadding();
    this.resetFontSettings();
    this.drawStealable(stealable, rect.x, rect.y, rect.width);
    this.drawStealRate(stealable, rect.x, rect.y, rect.width);
};

Window_SnatchItem.prototype.drawStealable = function(stealable, wx, wy, ww) {
    var id = stealable.id;
    switch (stealable.type) {
    case 'item':
      var item = $dataItems[id];
      break;
    case 'weapon':
      var item = $dataWeapons[id];
      break;
    case 'armor':
      var item = $dataArmors[id];
      break;
    case 'gold':
      this.drawStealGold(stealable, wx, wy, ww)
      return;
      break;
    }
    this.changePaintOpacity(this.isEnabled(stealable));
    this.drawItemName(item, wx, wy, ww);
};

Window_SnatchItem.prototype.drawStealGold = function(stealable, wx, wy, ww) {
    var icon = (Imported.YEP_CoreEngine) ? Yanfly.Icon.Gold : 0;
    var iconBoxWidth = Window_Base._iconWidth + 4;
    this.resetTextColor();
    this.changePaintOpacity(this.isEnabled(stealable));
    this.drawIcon(icon, wx + 2, wy + 2);
    var fmt = Yanfly.Param.StealGoldFmt;
    var id = stealable.id;
    var text = fmt.format(Yanfly.Util.toGroup(id), TextManager.currencyUnit);
    this.drawText(text, wx + iconBoxWidth, wy, ww - iconBoxWidth);
};

Window_SnatchItem.prototype.drawStealRate = function(stealable, wx, wy, ww) {
    var decimals = Yanfly.Param.SnatchDecimal;
    if (stealable.isStolen) {
      var text = Yanfly.Param.SnatchStolen;
    } else {
      var rate = this._action.getStealableRate(this._enemy, stealable);
      rate = (rate * 100).clamp(0, 100);
      var text = rate.toFixed(decimals) + '%';
    }
    this.contents.fontSize = Yanfly.Param.SnatchFontSize;
    this.changePaintOpacity(this.isEnabled(stealable));
    this.drawText(text, wx, wy, ww, 'right');
};

Window_SnatchItem.prototype.updateHelp = function() {
    var stealable = this.item();
    if (!stealable) {
      this._helpWindow.setItem(null);
    } else {
      var text = this.getHelpText(stealable);
      this._helpWindow.setText(text);
    }
};

Window_SnatchItem.prototype.getHelpText = function(stealable) {
    var id = stealable.id;
    switch (stealable.type) {
    case 'item':
      var item = $dataItems[id];
      break;
    case 'weapon':
      var item = $dataWeapons[id];
      break;
    case 'armor':
      var item = $dataArmors[id];
      break;
    case 'gold':
      var fmt = Yanfly.Param.SnatchHelpText;
      var text = fmt.format(Yanfly.Util.toGroup(id), TextManager.currencyUnit);
      if (this._wordWrap) text = '<WordWrap>' + text;
      return text;
      break;
    }
    var text = item.description;
    if (this._wordWrap) text = '<WordWrap>' + text;
    return text;
};

//=============================================================================
// Scene_Battle
//=============================================================================

Yanfly.Steal.Scene_Battle_createDisplayObjects =
    Scene_Battle.prototype.createDisplayObjects;
Scene_Battle.prototype.createDisplayObjects = function() {
    Yanfly.Steal.Scene_Battle_createDisplayObjects.call(this);
    this.createSnatchWindow();
};

Yanfly.Steal.Scene_Battle_isAnyInputWindowActive =
    Scene_Battle.prototype.isAnyInputWindowActive;
Scene_Battle.prototype.isAnyInputWindowActive = function() {
    if (this._snatchWindow && this._snatchWindow.active) return true;
    return Yanfly.Steal.Scene_Battle_isAnyInputWindowActive.call(this);
};

Scene_Battle.prototype.createSnatchWindow = function() {
    this._snatchWindow = new Window_SnatchItem(this._itemWindow);
    this._snatchWindow.setHelpWindow(this._helpWindow);
    this._snatchWindow.setHandler('ok',     this.onSnatchOk.bind(this));
    this._snatchWindow.setHandler('cancel', this.onSnatchCancel.bind(this));
    this.addWindow(this._snatchWindow);
};

Yanfly.Steal.Scene_Battle_onEnemyOk = Scene_Battle.prototype.onEnemyOk;
Scene_Battle.prototype.onEnemyOk = function() {
    if (this.isShowSnatchWindow()) {
      this.activateSnatchWindow();
    } else {
      Yanfly.Steal.Scene_Battle_onEnemyOk.call(this);
    }
};

Scene_Battle.prototype.isShowSnatchWindow = function() {
    var action = BattleManager.inputtingAction();
    return action.isSnatchAction();
};

Scene_Battle.prototype.activateSnatchWindow = function() {
    var enemy = this._enemyWindow.enemy();
    var action = BattleManager.inputtingAction();
    this._snatchWindow.setDetails(enemy, action);
};

Scene_Battle.prototype.onSnatchOk = function() {
    var index = this._snatchWindow.index();
    var action = BattleManager.inputtingAction();
    action.setSnatchTarget(index);
    this._snatchWindow.hide();
    Yanfly.Steal.Scene_Battle_onEnemyOk.call(this);
};

Scene_Battle.prototype.onSnatchCancel = function() {
    this._snatchWindow.hide();
    this.selectEnemySelection();
};

//=============================================================================
// Utilities
//=============================================================================

Yanfly.Util = Yanfly.Util || {};

if (!Yanfly.Util.toGroup) {
    Yanfly.Util.toGroup = function(inVal) {
        return inVal;
    }
};

Yanfly.Util.displayError = function(e, code, message) {
  console.log(message);
  console.log(code || 'NON-EXISTENT');
  console.error(e);
  if (Utils.RPGMAKER_VERSION && Utils.RPGMAKER_VERSION >= "1.6.0") return;
  if (Utils.isNwjs() && Utils.isOptionValid('test')) {
    if (!require('nw.gui').Window.get().isDevToolsOpen()) {
      require('nw.gui').Window.get().showDevTools();
    }
  }
};

//=============================================================================
// End of File
//=============================================================================
