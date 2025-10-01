//=============================================================================
// Yanfly Engine Plugins - Battle Engine Extension - Action Sequence Pack 1
// YEP_X_ActSeqPack1.js
//=============================================================================

var Imported = Imported || {};
Imported.YEP_X_ActSeqPack1 = true;

var Yanfly = Yanfly || {};
Yanfly.ASP1 = Yanfly.ASP1 || {};
Yanfly.ASP1.version = 1.13;

//=============================================================================
 /*:
 * @plugindesc v1.13 (Requires YEP_BattleEngineCore.js) 战斗序列扩展插件。基本功能已添加到战斗引擎核心的动作序列中。

 * @author Yanfly Engine Plugins
 *

 * @param Default Volume

 * @desc 这将是播放的背景音乐（BGM）的音量

 * @type number

 * @min 0

 * @max 100

 * @default 90
 *

 * @param Default Pitch

 * @type number

 * @min 0

 * @max 100

 * @desc 这将是播放的背景音乐（BGM）的音调.

 * @default 100
 *

 * @param Default Pan

 * @type number

 * @min 0

 * @max 100

 * @desc 这将是播放的背景音乐（BGM）的声道平移.

 * @default 0
 *

 * @help

 * ============================================================================

 * Introduction

 * ============================================================================
 *

 * Action Sequence Pack 1 插件是Yanfly引擎插件的战斗引擎核心（Battle Engine Core）的扩展插件。此扩展插件必须依赖主插件（Battle Engine Core）才能运行，单独使用将无法工作。
    *

 * 此扩展插件包含用于在技术层面上定制动作序列的较基础功能。在这里，你可以更改开关、操作变量、添加状态、改变伤害倍率，以及进行更多其他操作。
    *

 * ============================================================================

 * Action Sequences - ala Melody

 * ============================================================================
 *

 * 战斗引擎核心包含了Yanfly Engine Melody的战斗引擎系统，在该系统中，技能和道具效果的每个单独方面都可以被一定程度地控制。这些被称为动作序列，其中动作序列中的每个命令都会使游戏执行一个独特的单独动作。
    *

 * 每个技能和道具都包含五个不同的动作序列。它们分别是如下所示：:
    *

 * 1. Setup Actions

 * 它们在执行主要动作及其个别效果之前，为当前战斗者做准备。通常在这里你会看到诸如当前战斗者向前移动一点、拔出武器等动作。这个步骤会在当前战斗者消耗技能或道具的费用之前发生。
    *

 * 2. Whole Actions

 * 这些动作将同时影响所有目标。虽然这个部分不是必须使用的，但大多数动作在这里用于在所有敌人身上显示动画。（全屏动画）这个步骤在技能和道具费用消耗之后发生。
    *

 * 3. Target Actions

 * 这个部分将单独影响每个目标。主要用于物理攻击，以造成更个性化的伤害形式。这里发生的动作不会影响其他目标，除非特别指定这样做。
    *

 * 4. Follow Actions

 * 这个部分专注于在单独针对目标的动作之后进行清理工作。在这里，它会执行诸如移除不死标志、启动公共事件等操作。
    *

 * 5. Finish Actions

 * 这个部分将由当前战斗者完成动作序列的收尾工作。通常包括诸如为技能和道具执行最后的等待和保持、返回原位等操作。
    *

 * 现在你已经了解了动作序列的五个步骤，下面是你可以在技能和道具中插入的标签。请注意每个标签的名称。
    *

 * 1. <setup action>                                5. <finish action>

 * action list                                      action list

 * action list                                      action list

 * </setup action>                                  </finish action>
   *

 * 2. <whole action>       3. <target action>       4. <follow action>

 * action list             action list              action list

 * action list             action list              action list

 * </whole action>         </target action>         </follow action>
   *

 * 它们将执行各自的动作集合。动作列表的插入方法可以在帮助手册的核心部分找到。
    *

 * 此外，为了避免在数据库中每个项目的备注框中充斥着动作序列列表，你可以使用一个快捷方式，只需一行代码即可复制所有设置动作、整体动作、目标动作、后续动作和结束动作。
    *

 * <action copy: x:y>
 *

 * 将 x 替换为‘item’或‘skill’，以设置动作列表代码直接复制的类型。整数 y 是为该特定对象类型分配的 ID。例如，要复制第 45 个技能的动作序列，代码应为 `<action copy: skill:45>`，适用于任何接受这些动作代码的地方。如果使用了这个备注标签，它将优先于你在备注框中放置的任何自定义内容。
    *

 * ============================================================================

 * Target Typing

 * ============================================================================
 *

 * 你可能会注意到，在下面的一些动作中会提到‘参考目标类型’，这就是本节内容。这里是对你可以选择的不同目标类型的快速概述。
    *

 * **user**: 选择当前正在行动的战斗单位（即使用者）。

* **target, targets**: 选择当前被选中的目标（一个或多个）。

* **actors, existing actors**: 选择所有存活的角色（玩家控制的单位）。

* **all actors**: 选择所有角色，包括死亡的角色。

* **dead actors**: 仅选择死亡的角色。

* **actors not user**: 选择所有存活的角色，但不包括使用者。

* **actor x**: 选择在位置 x 的角色（x 为具体位置编号）。

* **character x**: 选择具有角色 ID x 的特定角色。

* **enemies, existing enemies**: 选择所有存活的敌人。

* **all enemies**: 选择所有敌人，包括死亡的敌人。

* **dead enemies**: 仅选择死亡的敌人。

* **enemies not user**: 选择所有敌人，但不包括使用者。

* **enemy x**: 选择在位置 x 的敌人。

* **friends**: 选择使用者的存活盟友。

* **all friends**: 选择使用者的所有盟友，包括死亡的。

* **dead friends**: 选择使用者的死亡盟友。

* **friends not user**: 选择使用者的盟友，但不包括使用者自身。

* **friend x**: 选择使用者在位置 x 的盟友。

* **opponents**: 选择使用者的存活对手。

* **all opponents**: 选择使用者的所有对手，包括死亡的。

* **dead opponents**: 选择使用者的死亡对手。

* **opponent x**: 选择使用者在位置 x 的对手。

* **all alive**: 选择所有存活的角色和敌人。

* **all members**: 选择所有角色和敌人，包括存活和死亡的。

* **all dead**: 选择所有死亡的角色和敌人。

* **all not user**: 选择所有存活的战斗单位，但不包括使用者。

* **focus**: 选择当前行动的使用者及其目标。

* **not focus**: 选择除当前行动的使用者及其目标外的所有单位。 

* *

 * ============================================================================

 * Action Sequences - Action List

 * ============================================================================
 *

 * 以下是可以在五个动作序列中使用的动作列表。每个动作都有独特的功能，并需要特定的格式才能正常运行。.
    *
   *=============================================================================

 * ACTION ANIMATION: (target), (mirror)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 播放分配给技能或道具的动画。动画将自动选择技能或道具所指定的目标。如果使用‘target’，则会指定一个目标来播放动画。如果使用‘mirror’，则会将动画镜像显示。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: action animation

 * action animation: target

 * action animation: user, mirror
   *=============================================================================
   *
   *=============================================================================

 * ACTION COMMON EVENT
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 播放技能或道具特性列表中找到的公共事件。只会播放列表中的最后一个公共事件，遵循游戏引擎的原始流程。在公共事件完成之前，动作列表中的其他内容不会继续执行（除非是强制动作，在这种情况下，会先等到动作完成）。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: action common event
 *=============================================================================
    *
    *=============================================================================

 * ACTION EFFECT: target
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使目标受到技能或道具的伤害/治疗，并触发对目标的任何更改，例如增益效果和状态变化。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: action effect
 *=============================================================================
    *
    *=============================================================================

 * ADD stat BUFF: target, (turns), (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使目标获得‘stat’增益效果。将‘stat’替换为‘hp’、‘mp’、‘atk’、‘def’、‘mat’、‘mdf’、‘agi’或‘luk’。如果在目标后包含一个数字，则增益效果将持续该回合数。包含‘show’后，会在战斗日志中显示目标获得增益效果的过程。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: add atk buff: user, 3, show

 * add def buff: target, 8
   *=============================================================================
   *
   *=============================================================================

 * ADD stat DEBUFF: target, (turns), (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使目标受到‘stat’减益效果。将‘stat’替换为‘hp’、‘mp’、‘atk’、‘def’、‘mat’、‘mdf’、‘agi’或‘luk’。如果在目标后包含一个数字，则减益效果将持续该回合数。包含‘show’后，会在战斗日志中显示目标受到减益效果的过程。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: add atk debuff: user, 3, show

 * add def debuff: target, 8
   *=============================================================================
   *
   *=============================================================================

 * ADD STATE X: target, (show)

 * ADD STATE X, Y, Z: target (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使目标受到X状态的影响（如果使用该格式，还包括Y和Z状态）。如果包含‘show’，则会显示与状态相关的任何消息。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: add state 5: target

 * add state 6, 7, 8: user, show
   *=============================================================================
   *
   *=============================================================================

 * ANIMATION X: target, (mirror)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在目标上播放X动画。‘Mirror’将使动画显示为镜像。请注意，在角色上播放的动画会自动镜像，设置镜像选项会反转它，使其显示为非镜像。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: animation 5: user

 * animation 6: target, mirror
   *=============================================================================
   *
   *=============================================================================

 * ANIMATION WAIT: X
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 等待X个动画帧。动画的每一帧并非持续一个游戏帧，而是持续多个帧。为了简化操作，你可以使用这个功能让游戏等待动画播放的X帧。（也就是说不做任何操作的单纯等待）
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: animation 5: user

 * animation 6: target, mirror
   *=============================================================================
   *
   *=============================================================================

 * BGM: STOP

 * BGM: MEMORIZE

 * BGM: MEMORY

 * BGM: filename, (volume), (pitch), (pan)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 更改当前的背景音乐（BGM）。‘Stop’将停止播放任何背景音乐。‘Memorize’会记住当前的背景音乐。‘Memory’会重播已记住的背景音乐（如果有正在播放的背景音乐）。如果你选择一个文件名（不包括文件扩展名），游戏将播放该背景音乐。使用此选项可以调整音量、音调和声像控制，这些都是可选的。如果没有为音量、音调和声像输入值，游戏将使用插件参数中的设置。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: bgm: stop

 * bgm: memorize

 * bgm: memory

 * bgm: Battle7

 * bgm: Theme2, 80, 100, 0
   *=============================================================================
   *

   

   *=============================================================================

 * BREAK ACTION
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 这将强制终止技能/物品动作序列的剩余部分，关闭并跳过它们。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: break action
 *=============================================================================
    *
    *=============================================================================

 * CAST ANIMATION
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在技能使用者身上播放一个动画。如果动作是物品或使用者的默认普通攻击，则不会播放动画。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: cast animation
 *=============================================================================
    *
    *=============================================================================

 * CLEAR BATTLE LOG
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 清除屏幕顶部的所有消息。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: clear battle log
 *=============================================================================
    *
    *=============================================================================

 * CHANGE SWITCH X: on/off/toggle/switch z

 * CHANGE SWITCH X..Y: on/off/toggle/switch z

 * CHANGE SWITCH X TO Y: on/off/toggle/switch z
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 将游戏开关 X 更改为开启（on）、关闭（off）、切换（在开启和关闭之间切换），或者设置为开关 Y 的值。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: change switch 1: on

 * change switch 2..4: off

 * change switch 5 to 8: toggle

 * change switch 9: switch 5
   *=============================================================================
   *
   *=============================================================================

 * CHANGE VARIABLE X = Y

 * CHANGE VARIABLE X += Y

 * CHANGE VARIABLE X -= Y

 * CHANGE VARIABLE X *= Y

 * CHANGE VARIABLE X /= Y

 * CHANGE VARIABLE X %= Y
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在动作序列中间将变量 X 更改为由值 Y 修改。Y 可以是整数或一段代码。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: change variable 1 = 2

 * change variable 3 += 4

 * change variable 5 -= 6

 * change variable 7 *= 8

 * change variable 9 /= 10

 * change variable 11 %= 12
   *=============================================================================
   *
   *=============================================================================

 * COLLAPSE: target, (force)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 如果此时目标应该死亡，这将是动作序列中可以提示游戏杀死目标的点，前提是目标的生命值（HP）为0。如果想强制目标死亡，请在目标后包含‘force’命令。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: collapse: user

 * collapse: target, force
   *=============================================================================
   *
   *=============================================================================

 * COMMON EVENT: X
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在动作序列的该点播放公共事件 X。在此期间，除非是强制动作，否则其他内容不会继续进行，直到公共事件完成（如果是强制动作，则会先等待动作完成）。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: common event: 1
 *=============================================================================
    *
    *=============================================================================

 * DEATH BREAK
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 如果在技能执行过程中，出于任何原因（例如反击或反射）导致使用者死亡，这将强制终止技能/物品的剩余动作序列，并跳过它们
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: death break
 *=============================================================================
    *
    *=============================================================================

 * DISPLAY ACTION
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在战斗日志的顶部显示动作的名称。它将一直显示在那里，直到战斗日志被清除。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: display action
 *=============================================================================
    *
    *=============================================================================

 * EVAL: code
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 对于那些希望实现当前战斗引擎不支持的功能的用户，可以使用 eval 函数来执行一段代码。用户需注意，
    
 * 如果不熟悉 JavaScript，应避免使用此动作序列命令。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: eval: $gameParty.loseItem($dataItems[3], 10)
 *=============================================================================
    *
    *=============================================================================

 * GAIN ITEM X: Y           LOSE ITEM X: Y

 * GAIN WEAPON X: Y         LOSE WEAPON X: Y

 * GAIN ARMOR X: Y          LOSE ARMOR X: Y
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 你的队伍将获得或失去 y 个物品 x、武器 x 或盔甲 x。如果不指定 y 的数量，默认值为 1。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: gain item 1: 20

 * lose weapon 2

 * gain armor 3: 50
   *=============================================================================
   *
   *=============================================================================

 * GOLD +x

 * GOLD -x
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 你的队伍将在战斗中获得或失去 x 数量的金币。
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: gold +2000

 * gold -500
   *=============================================================================
   *
   *=============================================================================

 * IF ... ELSE STATEMENTS
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 对于熟悉编程的用户，你可以使用 if...else 语句根据不同条件执行不同动作。使用 'if' 来指定当某个条件
    
 * 为真时执行的代码块。使用 'else' 来指定当相同条件为假时执行的代码块。
    
 * 使用 'else if' 来指定当第一个条件为假时测试的新条件。使用 'end' 来指定条件判断的结束位置。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example:

 * if $gameSwitches.value(1)

 * action effect

 * else if $gameSwitches.value(2)

 * action effect

 * action effect

 * else

 * action effect

 * action effect

 * action effect

 * end
   *

 * *Note: 你不需要在动作序列中缩进代码也能让它正常工作。只是那样缩进会让你的动作序列代码看起来
    
 * 更美观。
    *=============================================================================
   *
   *=============================================================================

 * IMMORTAL: targets, true/false
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 将目标设置为不死状态，以防止他们在攻击过程中死亡。这是为了确保每个动作效果都能顺利执行。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: immortal: targets true
 *=============================================================================
    *
    *=============================================================================

 * HP +X: target, (show)

 * HP -X: target, (show)

 * HP +X%: target, (show)

 * HP -X%: target, (show)

 * HP +VARIABLE X: target, (show)

 * HP -VARIABLE X: target, (show)

 * HP +VARIABLE X%: target, (show)

 * HP -VARIABLE X%: target, (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 目标（一个或多个）获得等于 X 值的生命值（HP）。如果想显示弹出提示，在动作序列行中目标后面插入 'show'。
    
 * 包含 'show' 是完全可选的。如果省略 'show'，将不会显示弹出提示。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: hp +500: user

 * hp -variable 5: target

 * hp +25%: target

 * hp -variable 7: user
   *=============================================================================
   *
   *=============================================================================

 * ME: STOP

 * ME: filename, (volume), (pitch), (pan)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使战斗播放一段音乐胜利音效（fanfare）。使用 'Stop' 将停止任何正在播放的音乐效果（ME）。如果
    
 * 你选择了一个文件名（不包括文件扩展名），游戏将播放该音乐效果。使用此选项可以控制音量（volume）
    
 * 、音高（pitch）和声像（pan），这些都是可选的。如果没有为音量、音高和声像输入任何值，游戏将使用
    
 * 该插件参数中的默认设置。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: me: stop

 * me: Victory1

 * me: Darkness, 80, 100, 0
   *=============================================================================
   *
   *=============================================================================

 * MOTION WAIT: target
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 如果执行动作的目标是角色（actor），游戏将等待12帧。如果目标不是角色，则不会进行任何等待。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: motion wait: user
 *=============================================================================
    *
    *=============================================================================

 * MP +X: target, (show)

 * MP -X: target, (show)

 * MP +X%: target, (show)

 * MP -X%: target, (show)

 * MP +VARIABLE X: target, (show)

 * MP -VARIABLE X: target, (show)

 * MP +VARIABLE X%: target, (show)

 * MP -VARIABLE X%: target, (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 目标（一个或多个）获得等于 X 值的魔法值（MP）。如果想显示弹出提示，在动作序列行中目标后面插入 
    
 * 'show'。包含 'show' 是完全可选的。如果省略 'show'，将不会显示弹出提示。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: mp +500: user

 * mp -variable 5: target

 * mp +25%: target

 * mp -variable 7: user
   *=============================================================================
   *
   *=============================================================================

 * PERFORM ACTION
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使角色（actors）向前迈步并挥动武器、刺出武器，或以游戏自动确定的动作方式执行动作。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: perform action
 *=============================================================================
    *
    *=============================================================================

 * PERFORM FINISH
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使角色（actor）回到其初始位置（home spot）。
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: perform finish
 *=============================================================================
    *
    *=============================================================================

 * PERFORM START
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 使角色（actor）返回到它的起始位置（home spot）。
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: perform start
 *=============================================================================
    *
    *=============================================================================

 * REFRESH STATUS
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 在动作序列中刷新状态窗口。
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: refresh status
 *=============================================================================
    *
    *=============================================================================

 * REMOVE stat BUFF: target, (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 从目标身上移除‘stat’增益效果。将‘stat’替换为‘hp’（生命值）、‘mp’（魔法值）、‘atk’（攻击力）、
    
 * ‘def’（防御力）、‘mat’（魔法攻击力）、‘mdf’（魔法防御力）、‘agi’（敏捷）或‘luk’（幸运）。如果
    
 * 包含‘show’，则会在战斗日志中显示目标被移除增益效果的信息。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: remove atk buff: user, show

 * remove def buff: target
   *=============================================================================
   *
   *=============================================================================

 * REMOVE stat DEBUFF: target, (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 从目标身上移除‘stat’减益效果。将‘stat’替换为‘hp’（生命值）、‘mp’（魔法值）、‘atk’（攻击力）、‘def’（防御力）、
    
 * ‘mat’（魔法攻击力）、‘mdf’（魔法防御力）、‘agi’（敏捷）或‘luk’（幸运）。如果包含‘show’，则会在战斗日志中
    
 * 显示目标被移除减益效果的信息。
    *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: remove atk debuff: user, show

 * remove def debuff: target
   *=============================================================================
   *
   *=============================================================================

 * REMOVE STATE X: target (show)

 * REMOVE STATE X, Y, Z: target (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * 从目标中移除X状态（如果使用该格式，还包括Y和Z）。如果包含“show”选项，它将显示与状态相关的消息。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: remove state 5: target

 * remove state 6, 7, 8: user, show
   *=============================================================================
   *
   *=============================================================================
   
 * SE: filename, (volume), (pitch), (pan)

 * SE: PLAY OK

 * SE: PLAY CURSOR

 * SE: PLAY CANCEL

 * SE: PLAY BUZZER

 * SE: PLAY EQUIP

 * SE: PLAY SAVE

 * SE: PLAY LOAD

 * SE: PLAY BATTLE START

 * SE: PLAY ESCAPE

 * SE: PLAY ENEMY ATTACK

 * SE: PLAY ENEMY DAMAGE

 * SE: PLAY ENEMY COLLAPSE

 * SE: PLAY BOSS COLLAPSE 1

 * SE: PLAY BOSS COLLAPSE 2

 * SE: PLAY ACTOR DAMAGE

 * SE: PLAY ACTOR COLLAPSE

 * SE: PLAY RECOVERY

 * SE: PLAY MISS

 * SE: PLAY EVASION

 * SE: PLAY MAGIC EVASION

 * SE: PLAY REFLECTION

 * SE: PLAY SHOP

 * SE: PLAY USE ITEM

 * SE: PLAY USE SKILL
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 使战斗播放一个音效。如果选择一个文件名（不包括文件扩展名），游戏将播放那个ME（音乐效果）。

 * 使用这个选项可以访问音量、音高和声道控制，所有这些控制都是可选的。如果没有输入音量、音高

 * 和声道的值，游戏将使用插件参数中的设置。使用包含“play x”动作序列将导致游戏播放RPG Maker

 * 数据库中设置的系统声音。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: se: play enemy attack

 * se: Ice1

 * se: Laser2, 80, 100, 0
   *=============================================================================
   *
   *=============================================================================
   
 * TP +X: target, (show)

 * TP -X: target, (show)

 * TP +X%: target, (show)

 * TP -X%: target, (show)

 * TP +VARIABLE X: target, (show)

 * TP -VARIABLE X: target, (show)

 * TP +VARIABLE X%: target, (show)

 * TP -VARIABLE X%: target, (show)
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 目标获得与X值相等的TP。要显示弹出窗口，可以在动作序列行中的目标后插入“show”。包括“show”是

 * 完全可选的。如果省略“show”，则不会显示弹出窗口。为了让TP实际显示弹出窗口，还需要另一个插件

 * 来显示TP弹出窗口。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: tp +500: user

 * tp -variable 5: target

 * tp +25%: target

 * tp -variable 7: user
   *=============================================================================
   *
   *=============================================================================
   
 * WAIT: frames
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 使游戏在继续执行动作序列中的下一个动作之前，等待一定数量的帧。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait: 60
 *=============================================================================
    *
    *=============================================================================
    
 * WAIT FOR ANIMATION
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 在继续执行动作序列中的下一个动作之前，等待所有动画完成。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for animation
 *=============================================================================
    *
    *=============================================================================
    
 * WAIT FOR EFFECT
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 在继续进行下一个步骤之前，等待所有特效播放完毕。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for effect
 *=============================================================================
    *
    *=============================================================================
    
 * WAIT FOR MOVEMENT
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 在继续执行动作序列中的下一个动作之前，等待所有战斗角色的移动完成。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for movement
 *=============================================================================
    *
    *=============================================================================
    
 * WAIT FOR NEW LINE
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 在继续执行动作序列中的下一个动作之前，等待日志窗口中出现新的一行。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for new line
 *=============================================================================
    *
    *=============================================================================
    
 * WAIT FOR POPUPS
 *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
 
 * 在继续执行下一个动作之前，等待所有弹出窗口的播放完成。

 * *- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -

 * Usage Example: wait for popups
 *=============================================================================
    *
    
 * ============================================================================

 * Changelog

 * ============================================================================
 *
 
 * Version 1.13:

 * - Bypass the isDevToolsOpen() error when bad code is inserted into a script

 * call or custom Lunatic Mode code segment due to updating to MV 1.6.1.
 *
 
 * Version 1.12:

 * - Updated for RPG Maker MV version 1.5.0.
   *
   
 * Version 1.11:

 * - Lunatic Mode fail safes added.
   *
   
 * Version 1.10a:

 * - Changed the 'Change Variable' action sequence to read more effectively.

 * - Documentation update for 'Action Common Event' and 'Common Event' to

 * indicate that they will not work immediately if used as a forced action

 * since another event is already running.
 *
 
 * Version 1.09:

 * - Fixed a bug that didn't allow for HP and MP buff/debuff removal.
   *
   
 * Version 1.08:

 * - Added 'Break Action' action sequence effect to completely cancel out all

 * of the remaining action effects.
 *
 
 * Version 1.07:

 * - Fixed a bug with the forcing a Collapse action sequence.
   *
   
 * Version 1.06:

 * - If using the Add State action sequence to add the Death state, it will

 * remove immortality settings.
 *
 
 * Version 1.05:

 * - Optimized status window to refresh at a minimum.
   *
   
 * Version 1.04:

 * - Updated help file to include Character X for target typing.
   *
   
 * Version 1.03:

 * - Fixed a bug that didn't make the sounds played work properly (again).
   *
   
 * Version 1.02:

 * - Fixed a bug that didn't make the sounds played work properly.
   *
   
 * Version 1.01:

 * - Fixed a small bug that didn't allow Change Variable to work properly with

 * evaluated strings.
 *
 
 * Version 1.00:

 * - Finished plugin!
   */
   //=============================================================================

if (Imported.YEP_BattleEngineCore) {

//=============================================================================
// Parameters
//=============================================================================

Yanfly.Parameters = PluginManager.parameters('YEP_X_ActSeqPack1');
Yanfly.Param = Yanfly.Param || {};

Yanfly.Param.SoundVolume = Number(Yanfly.Parameters['Default Volume']);
Yanfly.Param.SoundPitch = Number(Yanfly.Parameters['Default Pitch']);
Yanfly.Param.SoundPan = Number(Yanfly.Parameters['Default Pan']);

//=============================================================================
// BattleManager
//=============================================================================

Yanfly.ASP1.BattleManager_processActionSequence =
    BattleManager.processActionSequence;
BattleManager.processActionSequence = function(actionName, actionArgs) {
  // ADD X BUFF
  if (actionName.match(/ADD[ ](.*)[ ]BUFF/i)) {
    return this.actionAddBuff(actionName, actionArgs);
  }
  // ADD X DEBUFF
  if (actionName.match(/ADD[ ](.*)[ ]DEBUFF/i)) {
    return this.actionAddDebuff(actionName, actionArgs);
  }
  // ADD STATE X
  if (actionName.match(/(?:ADD_STATE|ADD STATE)[ ](\d+(?:\s*,\s*\d+)*)/i)) {
    return this.actionAddState(actionName, actionArgs);
  }
  // ANIMATION X
  if (actionName.match(/ANIMATION[ ](\d+)/i)) {
    return this.actionAnimation(parseInt(RegExp.$1), actionArgs);
  }
  // BGM, MUSIC, SONG
  if (['BGM', 'MUSIC', 'SONG'].contains(actionName)) {
    return this.actionBgmPlay(actionArgs);
  }
  // BGS, AMBIENCE
  if (['BGS', 'AMBIENCE'].contains(actionName)) {
    return this.actionBgsPlay(actionArgs);
  }
  // BREAK ACTION
  if (actionName === 'BREAK ACTION') {
    return this.actionBreakAction();
  }
  // COLLAPSE: target, (force)
  if (actionName === 'COLLAPSE') {
    return this.actionCollapse(actionArgs);
  }
  // COMMON EVENT: event id
  if (actionName === 'COMMON EVENT') {
    return this.actionCommonEvent(actionArgs[0]);
  }
  // CHANGE SWITCH X
  if (actionName.match(/CHANGE[ ]SWITCH[ ](.*)/i)) {
    return this.actionChangeSwitch(actionName, actionArgs);
  }
  // CHANGE VARIABLE X
  if (actionName.match(/CHANGE[ ]VARIABLE[ ](.*)/i)) {
    return this.actionChangeVariable(actionName);
  }
  // EVAL, SCRIPT
  if (['EVAL', 'SCRIPT'].contains(actionName)) {
    return this.actionEval(actionArgs);
  }
  // GAIN ITEM (item, weapon, armor) X
  if (actionName.match(/GAIN[ ](.*)[ ](\d+)/i) ||
  actionName.match(/LOSE[ ](.*)[ ](\d+)/i)) {
    return this.actionGainItem(actionName, actionArgs);
  }
  // GOLD +/- VALUE
  if (actionName.match(/GOLD[ ]([\+\-]\d+)/i)) {
    return this.actionGoldModify(parseInt(RegExp.$1));
  }
  // ME, FANFARE
  if (['ME', 'FANFARE'].contains(actionName)) {
    return this.actionMePlay(actionArgs);
  }
  // REFRESH STATUS, REFRESH WINDOW
  if (['REFRESH STATUS', 'REFRESH WINDOW'].contains(actionName)) {
    return this.actionRefreshStatus();
  }
  // REMOVE X BUFF
  if (actionName.match(/REMOVE[ ](.*)[ ]BUFF/i)) {
    return this.actionRemoveBuff(actionName, actionArgs);
  }
  // REMOVE X DEBUFF
  if (actionName.match(/REMOVE[ ](.*)[ ]DEBUFF/i)) {
    return this.actionRemoveDebuff(actionName, actionArgs);
  }
  // REMOVE STATE X
  if
  (actionName.match(/(?:REMOVE_STATE|REMOVE STATE)[ ](\d+(?:\s*,\s*\d+)*)/i)) {
    return this.actionRemoveState(actionName, actionArgs);
  }
  // SE, SOUND, SFX
  if (['SE', 'SOUND', 'SFX'].contains(actionName)) {
    return this.actionSePlay(actionArgs);
  }
  // HP +/- VALUE
  if (actionName.match(/HP[ ](.*)/i)) {
    return this.actionHpModify(actionName, actionArgs);
  }
  // MP +/- VALUE
  if (actionName.match(/MP[ ](.*)/i)) {
    return this.actionMpModify(actionName, actionArgs);
  }
  // TP +/- VALUE
  if (actionName.match(/TP[ ](.*)/i)) {
    return this.actionTpModify(actionName, actionArgs);
  }
  return Yanfly.ASP1.BattleManager_processActionSequence.call(this,
    actionName, actionArgs);
};

BattleManager.getParamId = function(stat) {
    switch (stat) {
    case 'HP':
    case 'MAXHP':
    case 'MAX HP':
      return 0;
      break;
    case 'MP':
    case 'MAXMP':
    case 'MAX MP':
    case 'SP':
    case 'MAXSP':
    case 'MAX SP':
      return 1;
      break;
    case 'ATK':
    case 'STR':
      return 2;
      break;
    case 'DEF':
      return 3;
      break;
    case 'MAT':
    case 'INT' || 'SPI':
      return 4;
      break;
    case 'MDF':
    case 'RES':
      return 5;
      break;
    case 'AGI':
    case 'SPD':
      return 6;
      break;
    case 'LUK':
      return 7;
      break;
    }
    return -1;
};

BattleManager.actionAddBuff = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if (actionName.match(/ADD[ ](.*)[ ]BUFF/i)) {
    var paramId = this.getParamId(String(RegExp.$1).toUpperCase());
  } else {
    return true;
  }
  if (actionArgs[1] && parseInt(actionArgs[1]) > 0) {
    var turns = parseInt(actionArgs[1]);
  } else {
    var turns = 5;
  }
  if (paramId < 0) return true;
  targets.forEach(function(target) {
    target.addBuff(paramId, turns);
    if (show) this._logWindow.displayActionResults(this._subject, target);
  }, this);
  return true;
};

BattleManager.actionAddDebuff = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if (actionName.match(/ADD[ ](.*)[ ]DEBUFF/i)) {
    var paramId = this.getParamId(String(RegExp.$1).toUpperCase());
  } else {
    return true;
  }
  if (actionArgs[1] && parseInt(actionArgs[1]) > 0) {
    var turns = parseInt(actionArgs[1]);
  } else {
    var turns = 5;
  }
  if (paramId < 0) return true;
  targets.forEach(function(target) {
    target.addDebuff(paramId, turns);
    if (show) this._logWindow.displayActionResults(this._subject, target);
  }, this);
  return true;
};

BattleManager.actionAddState = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if (actionName.match(/(?:ADD_STATE|ADD STATE)[ ](\d+(?:\s*,\s*\d+)*)/i)) {
    var states = JSON.parse('[' + RegExp.$1.match(/\d+/g) + ']');
  } else {
    return true;
  }
  targets.forEach(function(target) {
    for (var i = 0; i < states.length; ++i) {
      stateId = states[i];
      if (stateId === target.deathStateId()) {
        if (target._prevImmortalState === false) target.forceRemoveImmortal();
      }
      target.addState(stateId);
      if (show) this._logWindow.displayActionResults(this._subject, target);
    }
  }, this);
  return true;
};

BattleManager.actionAnimation = function(aniId, actionArgs) {
  if (aniId <= 0) return;
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var mirror = false;
  if (actionArgs[1] && actionArgs[1].toUpperCase() === 'MIRROR') mirror = true;
  this._logWindow.showNormalAnimation(targets, aniId, mirror);
  return true;
};

BattleManager.actionBgmPlay = function(actionArgs) {
  if (actionArgs.length < 1) return true;
  if (actionArgs[0].toUpperCase() === 'STOP') {
    AudioManager.stopBgm();
  } else if (actionArgs[0].toUpperCase() === 'MEMORIZE') {
    this._battleMemorizedBgm = AudioManager.saveBgm();
    return true;
  } else if (actionArgs[0].toUpperCase() === 'MEMORY') {
    if (this._battleMemorizedBgm) {
      AudioManager.replayBgm(this._battleMemorizedBgm);
    }
  } else {
    var name = actionArgs[0];
    if (!name) return true;
    var vol = actionArgs[1] || Yanfly.Param.SoundVolume;
    var pitch = actionArgs[2] || Yanfly.Param.SoundPitch;
    var pan = actionArgs[3] || Yanfly.Param.SoundPan;
    var bgm = {
      name: name,
      volume: vol,
      pitch: pitch,
      pan: pan
    };
    AudioManager.playBgm(bgm);
  }
  return true;
};

BattleManager.actionBgsPlay = function(actionArgs) {
  if (actionArgs.length < 1) return true;
  if (actionArgs[0].toUpperCase() === 'STOP') {
    AudioManager.stopBgs();
  } else if (actionArgs[0].toUpperCase() === 'MEMORIZE') {
    this._battleMemorizedBgs = AudioManager.saveBgs();
    return true;
  } else if (actionArgs[0].toUpperCase() === 'MEMORY') {
    if (this._battleMemorizedBgs) {
      AudioManager.replayBgs(this._battleMemorizedBgs);
    }
  } else {
    var name = actionArgs[0];
    if (!name) return true;
    var vol = actionArgs[1] || Yanfly.Param.SoundVolume;
    var pitch = actionArgs[2] || Yanfly.Param.SoundPitch;
    var pan = actionArgs[3] || Yanfly.Param.SoundPan;
    var bgs = {
      name: name,
      volume: vol,
      pitch: pitch,
      pan: pan
    };
    AudioManager.playBgs(bgs);
  }
  return true;
};

BattleManager.actionBreakAction = function() {
    this._targets = [];
    this._actionList = [];
    this._individualTargets = [];
    this._phase = 'phaseChange';
    return false;
};

BattleManager.actionCollapse = function(actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  var force = false;
  if (actionArgs[1]) var force = (actionArgs[1].toUpperCase() === 'FORCE');
  targets.forEach(function(target) {
    if (force) {
      target.removeImmortal();
      target.addState(target.deathStateId());
    }
    if (target.isDeathStateAffected()) target.performCollapse();

  }, this);
  return false;
};

BattleManager.actionCommonEvent = function(id) {
  if ($gameTroop.isEventRunning()) {
    var ev = $dataCommonEvents[id];
    if (!ev) return;
    var list = ev.list;
    var interpreter = $gameTroop._interpreter;
    interpreter.setupChild(list, 0);
  } else {
    $gameTemp.reserveCommonEvent(id);
  }
  return false;
};

BattleManager.actionChangeSwitch = function(actionName, actionArgs) {
  var subject = this._subject;
  var user = this._subject;
  var target = this._targets[0];
  var targets = this._targets;
  var action = this._action;
  var item = this._action.item();
  var switches = [];
  if (actionName.match(/SWITCH[ ](\d+)/i)) {
    switches = [parseInt(RegExp.$1)];
  } else if (actionName.match(/SWITCH[ ](\d+)..(\d+)/i)) {
    switches = [getRange(parseInt(RegExp.$1), parseInt(RegExp.$2))];
  } else if (actionName.match(/SWITCH[ ](\d+)[ ]TO[ ](\d+)/i)) {
      switches = [getRange(parseInt(RegExp.$1), parseInt(RegExp.$2))];
  } else {
    return true;
  }
  var result = actionArgs[0].toUpperCase();
  var value;
  if (['ON', 'TRUE'].contains(result)) {
    value = true;
  } else if (['OFF', 'FALSE'].contains(result)) {
    value = false;
  } else if (['TOGGLE', 'OPPOSITE', 'REVERSE'].contains(result)) {
    value = 'toggle';
  } else if (result.match(/SWITCH[ ](\d+)/i)) {
    value = $gameSwitches.value(parseInt(RegExp.$1));
  }
  switches.forEach(function(switchId) {
    if (value === 'toggle') {
      $gameSwitches.setValue(switchId, !$gameSwitches.value(switchId));
    } else {
      $gameSwitches.setValue(switchId, value);
    }
  }, this);
  return true;
};

BattleManager.actionChangeVariable = function(actionName) {
  var cV1 =
  /CHANGE[ ](?:VARIABLE|VAR)[ ](\d+)[ ](.*)[ ](?:VARIABLE|VAR)[ ](\d+)/i;
  var cV2 = /CHANGE[ ](?:VARIABLE|VAR)[ ](\d+)[ ](.*?)[ ](.*)/i;
  var subject = this._subject;
  var user = this._subject;
  var target = this._targets[0];
  var targets = this._targets;
  var action = this._action;
  var item = this._action.item();
  if (this._actSeq[0].match(cV1)) {
    var mainVar = parseInt(RegExp.$1);
    var operation = String(RegExp.$2);
    var editVar = $gameVariables.value(parseInt(RegExp.$3));
  } else if (this._actSeq[0].match(cV2)) {
    var mainVar = parseInt(RegExp.$1);
    var operation = String(RegExp.$2);
    var editVar = eval(String(RegExp.$3));
  } else {
    return true;
  }
  var mainValue = $gameVariables.value(mainVar);
  if (['='].contains(operation)) {
    $gameVariables.setValue(mainVar, eval(editVar));
  } else if (['+=', '+'].contains(operation)) {
    $gameVariables.setValue(mainVar, mainValue + eval(editVar));
  } else if (['-=', '-'].contains(operation)) {
    $gameVariables.setValue(mainVar, mainValue - eval(editVar));
  } else if (['*=', '*'].contains(operation)) {
    $gameVariables.setValue(mainVar, mainValue * eval(editVar));
  } else if (['/=', '/'].contains(operation)) {
    $gameVariables.setValue(mainVar, mainValue / eval(editVar));
  } else if (['%=', '%'].contains(operation)) {
    $gameVariables.setValue(mainVar, mainValue % eval(editVar));
  }
  return true;
};

BattleManager.actionEval = function(actionArgs) {
    if (actionArgs.length < 1) return true;
    var subject = this._subject;
    var user = this._subject;
    var target = this._targets[0];
    var targets = this._targets;
    var action = this._action;
    var item = this._action.item();
    var text = String(actionArgs[0]);
    for (var i = 1; i < actionArgs.length; ++i) {
        text = text + ', ' + String(actionArgs[i]);
    }
    try {
      eval(text);
    } catch (e) {
      Yanfly.Util.displayError(e, text, 'ACTION SEQUENCE EVAL ERROR');
    }
    return false;
};

BattleManager.actionGainItem = function(actionName, actionArgs) {
    var gainItem;
    var type;
    var itemId;
    if (actionName.match(/GAIN[ ](.*)[ ](\d+)/i)) {
      gainItem = true;
      type = String(RegExp.$1).toUpperCase();
      itemId = parseInt(RegExp.$2);
    } else if (actionName.match(/LOSE[ ](.*)[ ](\d+)/i)) {
      gainItem = false;
      type = String(RegExp.$1).toUpperCase();
      itemId = parseInt(RegExp.$2);
    } else {
      return true;
    }
    var item;
    if (type === 'ITEM') {
      item = $dataItems[itemId];
    } else if (['WPN', 'WEAPON'].contains(type)) {
      item = $dataWeapons[itemId];
    } else if (['ARM', 'ARMOR', 'ARMOUR'].contains(type)) {
      item = $dataArmors[itemId];
    } else {
      return true;
    }
    var amount = Math.max(1, parseInt(actionArgs[0]));
    if (isNaN(amount)) amount = 1;
    if (gainItem)  $gameParty.gainItem(item, amount);
    if (!gainItem) $gameParty.loseItem(item, amount);
    return true;
};

BattleManager.actionGoldModify = function(value) {
    $gameParty.gainGold(value);
    return true;
};

BattleManager.actionHpModify = function(actionName, actionArgs) {
    var targets = this.makeActionTargets(actionArgs[0]);
    if (targets.length < 1) return false;
    var change;
    var percent;
    if (actionName.match(/HP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = false;
    } else if
    (actionName.match(/HP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)([%％])/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = true;
    } else if (actionName.match(/HP[ ]([\+\-]\d+)([%％])/i)) {
      change = parseInt(RegExp.$1);
      percent = true;
    } else if (actionName.match(/HP[ ]([\+\-]\d+)/i)) {
      change = parseInt(RegExp.$1);
      percent = false;
    } else {
      return false;
    }
    var show = false;
    for (var i = 0; i < actionArgs.length; ++i) {
      var actionArg = actionArgs[i];
      if (actionArg.toUpperCase() === 'SHOW') show = true;
    }
    var value;
    targets.forEach(function(target) {
      target.clearResult();
      value = percent ? (target.mhp * change * 0.01) : change;
      target.gainHp(parseInt(value));
      if (show) {
        target.startDamagePopup();
        this._logWindow.displayActionResults(this._subject, target);
      }
    }, this);
    return true;
};

BattleManager.actionMePlay = function(actionArgs) {
  if (actionArgs.length < 1) return true;
  if (actionArgs[0].toUpperCase() === 'STOP') {
    AudioManager.stopMe();
  } else {
    var name = actionArgs[0];
    if (!name) return true;
    var vol = actionArgs[1] || Yanfly.Param.SoundVolume;
    var pitch = actionArgs[2] || Yanfly.Param.SoundPitch;
    var pan = actionArgs[3] || Yanfly.Param.SoundPan;
    var me = {
      name: name,
      volume: vol,
      pitch: pitch,
      pan: pan
    };
    AudioManager.playMe(me);
  }
  return true;
};

BattleManager.actionMpModify = function(actionName, actionArgs) {
    var targets = this.makeActionTargets(actionArgs[0]);
    if (targets.length < 1) return false;
    var change;
    var percent;
    if (actionName.match(/MP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = false;
    } else if
    (actionName.match(/MP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)([%％])/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = true;
    } else if (actionName.match(/MP[ ]([\+\-]\d+)([%％])/i)) {
      change = parseInt(RegExp.$1);
      percent = true;
    } else if (actionName.match(/MP[ ]([\+\-]\d+)/i)) {
      change = parseInt(RegExp.$1);
      percent = false;
    } else {
      return false;
    }
    var show = false;
    for (var i = 0; i < actionArgs.length; ++i) {
      var actionArg = actionArgs[i];
      if (actionArg.toUpperCase() === 'SHOW') show = true;
    }
    var value;
    targets.forEach(function(target) {
      target.clearResult();
      value = percent ? (target.mmp * change * 0.01) : change;
      target.gainMp(parseInt(value));
      if (show) {
        target.startDamagePopup();
        this._logWindow.displayActionResults(this._subject, target);
      }
    }, this);
    return true;
};

BattleManager.actionRefreshStatus = function() {
    this._statusWindow.refresh();
    return false;
};

BattleManager.actionRemoveBuff = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if (actionName.match(/REMOVE[ ](.*)[ ]BUFF/i)) {
    var paramId = this.getParamId(String(RegExp.$1).toUpperCase());
  } else {
    return true;
  }
  if (paramId < 0) return true;
  targets.forEach(function(target) {
    if (target.isBuffAffected(paramId)) {
      target.removeBuff(paramId);
      if (show) this._logWindow.displayActionResults(this._subject, target);
    }
  }, this);
  return true;
};

BattleManager.actionRemoveDebuff = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if (actionName.match(/REMOVE[ ](.*)[ ]DEBUFF/i)) {
    var paramId = this.getParamId(String(RegExp.$1).toUpperCase());
  } else {
    return true;
  }
  if (paramId < 0) return true;
  targets.forEach(function(target) {
    if (target.isDebuffAffected(paramId)) {
      target.removeBuff(paramId);
      if (show) this._logWindow.displayActionResults(this._subject, target);
    }
  }, this);
  return true;
};

BattleManager.actionRemoveState = function(actionName, actionArgs) {
  var targets = this.makeActionTargets(actionArgs[0]);
  if (targets.length < 1) return false;
  var show = false;
  for (var i = 0; i < actionArgs.length; ++i) {
    var actionArg = actionArgs[i];
    if (actionArg.toUpperCase() === 'SHOW') show = true;
  }
  if
  (actionName.match(/(?:REMOVE_STATE|REMOVE STATE)[ ](\d+(?:\s*,\s*\d+)*)/i)) {
    var states = JSON.parse('[' + RegExp.$1.match(/\d+/g) + ']');
  } else {
    return true;
  }
  targets.forEach(function(target) {
    for (var i = 0; i < states.length; ++i) {
      stateId = states[i];
      if (target.isStateAffected(stateId)) {
        target.removeState(stateId);
        if (show) this._logWindow.displayActionResults(this._subject, target);
      }
    }
  }, this);
  return true;
};

BattleManager.actionSePlay = function(actionArgs) {
  if (actionArgs.length < 1) return true;
  if (actionArgs[0].toUpperCase() === 'PLAY CURSOR') {
    SoundManager.playCursor();
  } else if (actionArgs[0].toUpperCase() === 'PLAY OK') {
    SoundManager.playOk();
  } else if (actionArgs[0].toUpperCase() === 'PLAY CANCEL') {
    SoundManager.playCancel();
  } else if (actionArgs[0].toUpperCase() === 'PLAY BUZZER') {
    SoundManager.playBuzzer();
  } else if (actionArgs[0].toUpperCase() === 'PLAY EQUIP') {
    SoundManager.playEquip();
  } else if (actionArgs[0].toUpperCase() === 'PLAY SAVE') {
    SoundManager.playSave();
  } else if (actionArgs[0].toUpperCase() === 'PLAY LOAD') {
    SoundManager.playLoad();
  } else if (actionArgs[0].toUpperCase() === 'PLAY BATTLE START') {
    SoundManager.playBattleStart();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ESCAPE') {
    SoundManager.playEscape();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ENEMY ATTACK') {
    SoundManager.playEnemyAttack();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ENEMY DAMAGE') {
    SoundManager.playEnemyDamage();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ENEMY COLLAPSE') {
    SoundManager.playEnemyCollapse();
  } else if (actionArgs[0].toUpperCase() === 'PLAY BOSS COLLAPSE 1') {
    SoundManager.playBossCollapse1();
  } else if (actionArgs[0].toUpperCase() === 'PLAY BOSS COLLAPSE 2') {
    SoundManager.playBossCollapse2();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ACTOR DAMAGE') {
    SoundManager.playActorDamage();
  } else if (actionArgs[0].toUpperCase() === 'PLAY ACTOR COLLAPSE') {
    SoundManager.playActorCollapse();
  } else if (actionArgs[0].toUpperCase() === 'PLAY RECOVERY') {
    SoundManager.playRecovery();
  } else if (actionArgs[0].toUpperCase() === 'PLAY MISS') {
    SoundManager.playMiss();
  } else if (actionArgs[0].toUpperCase() === 'PLAY EVASION') {
    SoundManager.playEvasion();
  } else if (actionArgs[0].toUpperCase() === 'PLAY MAGIC EVASION') {
    SoundManager.playMagicEvasion();
  } else if (actionArgs[0].toUpperCase() === 'PLAY REFLECTION') {
    SoundManager.playReflection();
  } else if (actionArgs[0].toUpperCase() === 'PLAY SHOP') {
    SoundManager.playShop();
  } else if (actionArgs[0].toUpperCase() === 'PLAY USE ITEM') {
    SoundManager.playUseItem();
  } else if (actionArgs[0].toUpperCase() === 'PLAY USE SKILL') {
    SoundManager.playUseSkill();
  } else {
    var name = actionArgs[0];
    if (!name) return true;
    var vol = actionArgs[1] || Yanfly.Param.SoundVolume;
    var pitch = actionArgs[2] || Yanfly.Param.SoundPitch;
    var pan = actionArgs[3] || Yanfly.Param.SoundPan;
    var se = {
      name: name,
      volume: vol,
      pitch: pitch,
      pan: pan
    };
    AudioManager.playSe(se);
  }
  return true;
};

BattleManager.actionTpModify = function(actionName, actionArgs) {
    var targets = this.makeActionTargets(actionArgs[0]);
    if (targets.length < 1) return false;
    var change;
    var percent;
    if (actionName.match(/TP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = false;
    } else if
    (actionName.match(/TP[ ]([+-])(?:VARIABLE|VAR)[ ](\d+)([%％])/i)) {
      change = parseInt($gameVariables.value(parseInt(RegExp.$2)));
      if (String(RegExp.$1) === '-') change *= -1;
      percent = true;
    } else if (actionName.match(/TP[ ]([\+\-]\d+)([%％])/i)) {
      change = parseInt(RegExp.$1);
      percent = true;
    } else if (actionName.match(/TP[ ]([\+\-]\d+)/i)) {
      change = parseInt(RegExp.$1);
      percent = false;
    } else {
      return false;
    }
    var show = false;
    for (var i = 0; i < actionArgs.length; ++i) {
      var actionArg = actionArgs[i];
      if (actionArg.toUpperCase() === 'SHOW') show = true;
    }
    var value;
    targets.forEach(function(target) {
      target.clearResult();
      value = percent ? (target.maxTp() * change * 0.01) : change;
      target.gainTp(parseInt(value));
      if (show) {
        target.startDamagePopup();
        this._logWindow.displayActionResults(this._subject, target);
      }
    }, this);
    return true;
};

//=============================================================================
// Utilities
//=============================================================================

Yanfly.Util = Yanfly.Util || {};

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
};
