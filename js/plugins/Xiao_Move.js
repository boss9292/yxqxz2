//=============================================================================
//  ExtraMovementFrames.js
//=============================================================================
//  Version: 1.0.3
//  Date: 10 November 2015
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
/*:
 * @author Modern Algebra (rmrk.net)

 * @plugindesc 设置具有超过3帧动画的精灵

 * 

 * @param Cycle Time

 * @desc 完成自定义精灵动画周期所需的正常帧数

 * @default 60

 * 

 * @param Default Idle Frame

 * @desc 除非在文件名中更改，否则设置自定义精灵的空闲帧

 * @default 0

 * 

 * @param Default Pattern

 * @desc 除非在文件名中更改，否则设置自定义精灵的图案。

 * @default []

 * 

 * @help INSTRUCTIONS:

 * 

 * To create sprites that have more than 3 frames of animation, you need

 * to rename the character graphic to something of the form:
 *
 
 * //x 要创建超过3帧动画的精灵，您需要将角色图形重命名为类似以下格式：

 * RegularName%(x)

 * //x：每个角色精灵的帧数

 * x : the number of frames in each character spri

 * EXAMPLES:

 * 

 * $001-Fighter01%(4)

 * // 这个图形是一个具有四帧动画的单一角色。

 * 

 * 022-Actors12%(6)

 * // 这个图形将被解释为一个包含8个角色的图集。

 * // characters each having six frames of animation.

 * ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    

 * 

 * 此外，这个脚本还允许你指定“静止”帧（精灵不移动的帧）

 * 如果需要的话，还可以指定模式。

 * 实际上，你只需要在帧数后面添加这些整数即可。

 * 

 * Regular_Name%(x y z1 z2 ... zn)

 * x : 每个角色精灵的帧数

 * y : 静止帧（精灵不移动时显示的帧）

 * z1 ... zn : 模式

 * 

 * 如果你选择指定一个模式，那么静止帧不会自动包含在模式中,

 * 如果你希望它出现，应该重复它。

 * 

 * 在命名文件时，请注意精灵的第一帧是索引0，第二帧是索引1，依此类推。

 * ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

 * EXAMPLES:

 * 

 * $003-Fighter03%(4 2)

 * // 这个图形是一个单一的角色，包含四帧动画. 

 * // 静止帧是2（第三帧）. 移动时的模式是2 3 0 1, 2 3 0 1，依此类推。

 * // （除非设置了默认模式 - 见下文）

 * // 

 * 

 * 032-People05%(4 0 1 0 3 2)

 * // 这个图形将被解释为一个包含8个角色的角色表

 * // 每个角色有四帧动画。静止帧是0（表中的第一帧)。

 * //  移动模式是1 0 3 2, 1 0 3 2，依此类推。

 * 

 * $003-Fighter03%(6 0 1 2 3 4 5)

 * // 这个图形是一个单一的角色，包含六帧动画。

 * // 静止帧是0（第一帧）。移动时的模式是1 2 3 4 5, 1 2 3 4 5，依此类推。

 * ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

 * PLUGIN SETTINGS:

 * 

 * Cycle Time = 60

 * 

 * 周期时间是指在正常速度下，完成一个完整动画周期所需的帧数。

 * 它必须设置为一个整数。

 * 

 * 

 * Default Idle Frame = 0

 * 

 * 如果你没有在文件名中指定自定义精灵的静止帧, 那么默认使用这个帧。

 * 你必须将其设置为一个整数。

 * 

 * Default Pattern = []

 * 

 * 如果没有指定模式，那么将根据你在插件设置中的“默认模式”来决定发生什么。

 * 对于这个设置，你可以选择以以下格式写入数字数组：

 * 

 * [x y z1 z2 ... zn]

 * x : 精灵帧数（该模式的默认帧数）

 * y : 静止帧

 * z1 z2 ... zn : 模式

 * 

 * 如果你已经为该自定义精灵设置了这些数组中的帧数，那么它将使用该模式和静止帧。

 * 

 * 如果没有为这些帧数设置默认模式，那么动画将简单地按帧循环，从静止帧开始，

 * 向右移动。静止帧将包括在动画中。
    *

 * ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

 * EXAMPLES

 * 

 * Default Pattern = [5 1 2 3 4 3 2]

 * // 每当你设置一个有5帧动画的自定义精灵

 * // 但没有指定模式时，静止帧将是第1帧，

 * // 模式将是2 3 4 3 2，2 3 4 3 2，依此类推。

 * 

 * Default Pattern = [5 1 2 3 4 3 2], [6 0 1 2 5 4 3 0]

 * // 每当你设置一个有5帧动画的自定义精灵，但没有指定模式时，

 * // 静止帧将是第1帧，模式将是2 3 4 3 2，2 3 4 3 2，

 * // 依此类推。每当你设置一个有6帧动画的自定义精灵，但没有指定模式时，静止帧将是第0帧

 * //模式将是1 2 5 4 3 0，1 2 5 4 3 0，依此类推。
     */
    //=============================================================================

var Imported = Imported || {};
Imported.MA_ExtraMovementFrames = true;

var ModernAlgebra = ModernAlgebra || {};
ModernAlgebra.EMF = {};

(function() {

    // Get Script Name, in case user unexpectedly altered it
    var path = document.currentScript.src;
    var scriptName = path.substring(path.lastIndexOf('/')+1).match(/^(.+?)(\.[^.]*$|$)/)[1];
    
    // Set Parameters
    ModernAlgebra.EMF.parameters = PluginManager.parameters(scriptName);
    ModernAlgebra.EMF.cycleTime = (+ModernAlgebra.EMF.parameters['Cycle Time']) || 60; // Default = 60
    ModernAlgebra.EMF.idleFrame = (+ModernAlgebra.EMF.parameters['Default Idle Frame']) || 0; // Default = 0
    ModernAlgebra.EMF.defaultPattern = [];
    
    var emfPattMatch = ModernAlgebra.EMF.parameters['Default Pattern'].match(/\[.+?\]/g); // Default []
    if (emfPattMatch) {
        // Get all arrays of numbers
        for (var i = 0; i < emfPattMatch.length; i++) {
            digitMatch = emfPattMatch[i].match(/\d+/g);
            if (digitMatch) { ModernAlgebra.EMF.defaultPattern.push(digitMatch.map(Number)); }
        }
    }
    
    //=========================================================================
    // ImageManager
    //=========================================================================
    // isEmfCharacter - Checks if filename is a customly animated sprite
    ImageManager.isEmfCharacter = function(filename) {
        return !!filename.match(/\%[\(\[][\d\s]+[\)\]]/); // check filename for %() or %[]
    };
    
    //=========================================================================
    // Game_CharacterBase
    //=========================================================================
    // initMembers 
    ModernAlgebra.EMF.GameCharacterBase_initMembers =
        Game_CharacterBase.prototype.initMembers;
    Game_CharacterBase.prototype.initMembers = function() {
        this.maClearEmfCharacterState();
        ModernAlgebra.EMF.GameCharacterBase_initMembers.apply(this, arguments); // original method
    };
    
    // maClearEmfCharacterState
    Game_CharacterBase.prototype.maClearEmfCharacterState = function() {
        this._isEmfCharacter = false;
        this._emfCharacterState = { frameNum: 3, idleFrame: ModernAlgebra.EMF.idleFrame, pattern: [2, 1, 0, 1] };
    };
    
    // isEmfCharacter - Check whether a customly animated sprites
    Game_CharacterBase.prototype.isEmfCharacter = function() {
        return this._isEmfCharacter;
    };
    
    // emfCharacterState - makes this._emfCharacterState public
    Game_CharacterBase.prototype.emfCharacterState = function() {
        return this._emfCharacterState;
    };
    
    // setImage - adjusts to call EMF setup method
    ModernAlgebra.EMF.GameCharacterBase_setImage =
        Game_CharacterBase.prototype.setImage;
    Game_CharacterBase.prototype.setImage = function() {
        ModernAlgebra.EMF.GameCharacterBase_setImage.apply(this, arguments); // original method
        this.maemfSetupEmfCharacter();
        this.resetPattern();
    };
    
    // maSetupEmfCharacter - setup custom animation sprite
    Game_CharacterBase.prototype.maemfSetupEmfCharacter = function() {
        this.maClearEmfCharacterState();
        var charName = this.characterName();
        if (ImageManager.isEmfCharacter(charName)) {
            var sign = charName.match(/(?:\%[\(\[])[\d\s]+(?:[\)\]])/);
            var signArgs = sign[0].match(/\d+/g); // array of digit strings
            if (signArgs) {
                this._isEmfCharacter = true;
                // Map arguments in file name to an array of numbers
                signArgs = signArgs.map(Number);
                signArgsLength = signArgs.length;
                this.emfCharacterState().frameNum = signArgs.shift();
                this.emfCharacterState().idleFrame = (signArgsLength > 1) ? signArgs.shift() : ModernAlgebra.EMF.idleFrame;
                if (signArgsLength > 2) {
                    this.emfCharacterState().pattern = signArgs;
                } else {
                    var success = false;
                    // Check for a default match for this number of frames
                    for (var i = 0; i < ModernAlgebra.EMF.defaultPattern.length; i++) {
                        if (ModernAlgebra.EMF.defaultPattern[i][0] === this.emfCharacterState().frameNum) {
                            this.emfCharacterState().idleFrame = ModernAlgebra.EMF.defaultPattern[i][1];
                            this.emfCharacterState().pattern = ModernAlgebra.EMF.defaultPattern[i].slice(2, (ModernAlgebra.EMF.defaultPattern[i].length));
                            success = true;
                            break;
                        }
                    }
                    // If still no pattern specified
                    if (!success) {
                        // Populate pattern with a simple cycle starting after idle
                        this.emfCharacterState().pattern = [];
                        var idleFramePlus = this.emfCharacterState().idleFrame + 1;
                        for (var i = 0; i < this.emfCharacterState().frameNum; i++) {
                            this.emfCharacterState().pattern.push((i + idleFramePlus) % this.emfCharacterState().frameNum);
                        }
                    }
                }
            }
        }
    };
    
    // animationWait
    ModernAlgebra.EMF.GameCharacterBase_animationWait =
        Game_CharacterBase.prototype.animationWait;
    Game_CharacterBase.prototype.animationWait = function() {
        // If EMF Character
        if (this.isEmfCharacter()) {
            var realSpeed = this.realMoveSpeed();
            var frameNum = this.maxPattern();
            return Math.floor((8 - realSpeed)*(ModernAlgebra.EMF.cycleTime / (4*frameNum))); // CycleTime divided by number of frames in animation
        } else {
            // Run Default Method - approx. 60 frames at normal speed
            return ModernAlgebra.EMF.GameCharacterBase_animationWait.apply(this, arguments) // original method 
        }
    };
    
    // maxPattern 
    ModernAlgebra.EMF.GameCharacterBase_maxPattern =
        Game_CharacterBase.prototype.maxPattern;
    Game_CharacterBase.prototype.maxPattern = function() {
        if (this.isEmfCharacter()) {
            return this.emfCharacterState().pattern.length; // Length of pattern array
        } else {
            return ModernAlgebra.EMF.GameCharacterBase_maxPattern.apply(this, arguments); // original method
        }
    };
    
    // pattern
    ModernAlgebra.EMF.GameCharacterBase_pattern =
        Game_CharacterBase.prototype.pattern;
    Game_CharacterBase.prototype.pattern = function() {
        if (this.isEmfCharacter()) {
            if (this._pattern < 0) {
                return this.emfCharacterState().idleFrame; // Idle Frame if _pattern < 0
            } else {
                var patternIndex = (this._pattern % this.emfCharacterState().pattern.length);
                return this.emfCharacterState().pattern[patternIndex]; // index of pattern array
            }
        } else {
            return ModernAlgebra.EMF.GameCharacterBase_pattern.apply(this, arguments); // original method
        }
    };
    
    // isOriginalPattern - Original pattern is -1 for custom sprites
    ModernAlgebra.EMF.GameCharacterBase_isOriginalpattern =
        Game_CharacterBase.prototype.isOriginalPattern;
    Game_CharacterBase.prototype.isOriginalPattern = function() {
        if (this.isEmfCharacter()) {
            return this.pattern() === -1;
        } else {
            return ModernAlgebra.EMF.GameCharacterBase_isOriginalpattern.apply(this, arguments); // original method
        }
    };
    
    // straighten - Straighten to original pattern
    ModernAlgebra.EMF.GameCharacterBase_straighten =
        Game_CharacterBase.prototype.straighten;
    Game_CharacterBase.prototype.straighten = function() {
        if (this.isEmfCharacter()) {
            if (this.hasWalkAnime() || this.hasStepAnime()) {
                this._pattern = -1;
            }
            this._animationCount = 0;
        } else {
            ModernAlgebra.EMF.GameCharacterBase_straighten.apply(this, arguments)
        }
    };
    
    // resetPattern - Idle is -1 for custom sprites
    ModernAlgebra.EMF.GameCharacterBase_resetPattern =
        Game_CharacterBase.prototype.resetPattern;
    Game_CharacterBase.prototype.resetPattern = function() {
        if (this.isEmfCharacter()) {
            this.setPattern(-1);
        } else {
            ModernAlgebra.EMF.GameCharacterBase_resetPattern.apply(this, arguments); // original method
        }
    };
    
    //=========================================================================
    // Game_Event
    //=========================================================================
    // setupPageSettings - adjust original pattern
    ModernAlgebra.EMF.GameEvent_setupPageSettings =
        Game_Event.prototype.setupPageSettings;
    Game_Event.prototype.setupPageSettings = function() {
        ModernAlgebra.EMF.GameEvent_setupPageSettings.apply(this, arguments);
        // Original pattern is always idle for custom sprites
        if (this.isEmfCharacter()) { this._originalPattern = -1; }
        this.resetPattern();
    };
    
    //=========================================================================
    // Sprite_Character
    //=========================================================================
    // patternWidth - afjust based on number of frames
    ModernAlgebra.EMF.SpriteCharacter_patternWidth =
        Sprite_Character.prototype.patternWidth;
    Sprite_Character.prototype.patternWidth = function() {
        var pw = ModernAlgebra.EMF.SpriteCharacter_patternWidth.apply(this, arguments)
        if (this._character.isEmfCharacter()) {
            var frameNum = this._character.emfCharacterState().frameNum;
            return ((pw*3) / frameNum);
        } else {
            return pw;
        }
    };

})();
