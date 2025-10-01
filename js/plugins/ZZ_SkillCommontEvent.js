/*:
 * @plugindesc ZZ_SkillCommontEvent v1.0.0
 * @author ZZ
 * @help
 * ============================================================================
 * ZZ_SkillCommontEvent.js
 * ============================================================================
 * 
 * 【插件说明】
 * 专门存放"纯脚本版"的技能公共事件实现，供技能备注中的 eval 调用。
 * 这些函数替代了传统的公共事件调用，避免了公共事件解释器的冲突问题。
 * 
 * 【主要功能】
 * - 先天破体无形剑气技能事件 (ZZ_SkillScripts.run1172)
 * - 嫁衣神功奥义技能事件 (ZZ_SkillScripts.run1192)
 * 
 * 【使用方法】
 * 在技能备注的 <target action> 序列中使用：
 * 
 * 示例1 - 先天破体无形剑气：
 * eval: ZZ_SkillScripts.run1172(user)
 * 
 * 示例2 - 嫁衣神功奥义：
 * eval: ZZ_SkillScripts.run1192(user)
 * 
 * 【关键变量说明】
 * 
 * 通用变量：
 * - 变量80：0=玩家侧，1=敌方侧（自动兜底）
 * - 变量79：阶段 0/1/2（控制技能阶段）
 * - 变量78：伤害门 0/1/2（控制伤害输出）
 * - 变量830：显示时长（毫秒）
 * 
 * 先天破体无形剑气专用：
 * - 变量951：修炼次数（兜底>=1）
 * 
 * 嫁衣神功奥义专用：
 * - 变量952：修炼次数（兜底>=1）
 * 
 * 【音效文件要求】
 * 
 * 先天破体无形剑气：
 * - ZZ_关七_剑意升腾.ogg
 * - ZZ_关七_先天元气.ogg
 * - ZZ_关七_先天破体无形剑气.ogg
 * 
 * 嫁衣神功奥义：
 * - ZZ_0905嫁衣神功_武道禅宗.ogg
 * - ZZ_0905嫁衣神功_真气护体.ogg
 * - ZZ_0905嫁衣神功_凤凰涅槃.ogg
 * 
 * 【依赖插件】
 * - 需要支持 infotext 和 clearinfotext 插件指令的插件
 * - 需要支持公共事件 721 的插件（用于信息层刷新）
 * 
 * 【注意事项】
 * 1. 这些函数仅负责文字/语音演出，不做任何伤害或状态修改
 * 2. 函数会自动处理屏幕色调变化，并在400毫秒后自动还原
 * 3. 文本位置会根据使用者（玩家/敌人）自动调整坐标
 * 4. 所有函数都有错误处理，不会影响游戏正常运行
 * 5. 建议在插件管理器中将此插件放在相关技能插件之后加载
 * 
 * 【版本历史】
 * v1.0.0 - 初始版本，包含先天破体无形剑气和嫁衣神功奥义两个技能事件
 * 
 * ============================================================================
 */

(function() {
    'use strict';

    //=============================================================================
    // ZZ_SkillCommontEvent.js
    // 说明：专门存放"纯脚本版"的技能公共事件实现，供技能备注 eval 调用
    // 用法示例：
    //   eval: ZZ_SkillScripts.run1172(user)
    //   eval: ZZ_SkillScripts.run1192(user)
    //=============================================================================

    window.ZZ_SkillScripts = window.ZZ_SkillScripts || {};

    //=============================================================================
    // 先天破体无形剑气技能事件
    // 替代 Common Event: 1172，避免公共事件解释器冲突
    // 
    // 功能说明：
    // - 根据技能阶段播放对应音效和显示标题
    // - 自动处理屏幕色调变化（白屏效果）
    // - 根据使用者（玩家/敌人）调整文本显示位置
    // - 设置伤害门和显示时长变量
    // 
    // 参数：
    // - user: 技能使用者对象（Game_Actor 或 Game_Enemy）
    // 
    // 依赖变量：
    // - 变量80: 侧别标识（0=玩家，1=敌人）
    // - 变量79: 技能阶段（0/1/2）
    // - 变量78: 伤害门控制（0/1/2）
    // - 变量951: 修炼次数
    // - 变量830: 显示时长
    // 
    // 音效文件：
    // - ZZ_关七_剑意升腾.ogg（阶段0）
    // - ZZ_关七_先天元气.ogg（阶段1）
    // - ZZ_关七_先天破体无形剑气.ogg（阶段2）
    //=============================================================================
    window.ZZ_SkillScripts.run1172 = function(user) {
        try {
            // 变量操作辅助函数
            var v = $gameVariables;
            var get = function(id){ return Number(v.value(id))||0; };
            var set = function(id,val){ v.setValue(id, val); };
            
            // 获取解释器实例用于插件指令调用
            var I = ($gameTroop && $gameTroop._interpreter) || ($gameMap && $gameMap._interpreter) || new Game_Interpreter();
            function pc(line){
                try{
                    var parts = String(line).split(' ');
                    var cmd = parts.shift();
                    I.pluginCommand(cmd, parts);
                }catch(_){/* ignore */}
            }

            // 侧别判断与变量兜底
            var side = (user && user.isActor && user.isActor()) ? 0 : 1; // 0我方 1敌方
            if (get(80) !== 0 && get(80) !== 1) set(80, side);
            if (get(951) <= 0) set(951, 1);

            // 获取当前技能阶段
            var stage = get(79); // 0/1/2

            // 根据阶段设置音效和标题
            var seNames = ['ZZ_关七_剑意升腾','ZZ_关七_先天元气','ZZ_关七_先天破体无形剑气'];
            var titles  = ['剑意升腾','先天元气','先天破体无形剑气'];
            var se = seNames[Math.min(Math.max(stage,0),2)];
            var title = titles[Math.min(Math.max(stage,0),2)];

            // 屏幕色调变化（白屏效果）
            if ($gameScreen && $gameScreen.startTint) {
                try { $gameScreen.startTint([255,255,255,170], 20, false); } catch(_) {}
                setTimeout(function(){
                    try { $gameScreen.startTint([0,0,0,0], 20, false); } catch(_) {}
                }, 400); // 400毫秒后自动还原
            }

            // 播放对应阶段的音效
            try { AudioManager.playSe({name: se, volume: 100, pitch: 100, pan: 0}); } catch(_){ }

            // 清理信息层
            pc('clearinfotext : 7');
            pc('clearinfotext : 8');

            // 根据使用者位置设置文本显示坐标
            var headerCmd, titleCmd;
            if (side === 0) {
                // 玩家侧：右侧显示
                headerCmd = 'infotext : 8 : 5 : 740 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 800 : 150 : 40 : 10 : 10 : 3 : 1 : ' + title;
            } else {
                // 敌人侧：左侧显示
                headerCmd = 'infotext : 8 : 5 : 240 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 300 : 150 : 40 : 10 : 10 : 1 : 1 : ' + title;
            }
            pc(headerCmd);
            pc(titleCmd);

            // 设置显示时长和伤害门
            var dur = (stage === 0 ? 10000 : stage === 1 ? 20000 : 30000);
            set(830, dur);
            set(78, stage + 1); // 伤害门：阶段+1

            // 调用公共事件721进行信息层刷新
            try {
                if ($gameTemp && $gameTemp.runCommonEvent) $gameTemp.runCommonEvent(721);
                else if ($gameTemp && $gameTemp.reserveCommonEvent) $gameTemp.reserveCommonEvent(721);
            } catch (_){ }
        } catch (e) {
            try { console.error('[ZZ_SkillScripts.run1172] error:', e); } catch(_) {}
        }
    };

    //=============================================================================
    // 嫁衣神功奥义技能事件
    // 替代 Common Event: 1192，避免公共事件解释器冲突
    // 
    // 功能说明：
    // - 根据技能阶段播放对应音效和显示标题
    // - 自动处理屏幕色调变化（白屏效果）
    // - 根据使用者（玩家/敌人）调整文本显示位置
    // - 设置伤害门和显示时长变量
    // - 第三阶段特殊处理：直接设置伤害门为2
    // 
    // 参数：
    // - user: 技能使用者对象（Game_Actor 或 Game_Enemy）
    // 
    // 依赖变量：
    // - 变量80: 侧别标识（0=玩家，1=敌人）
    // - 变量79: 技能阶段（0/1/2）
    // - 变量78: 伤害门控制（0/1/2）
    // - 变量952: 修炼次数
    // - 变量830: 显示时长
    // 
    // 音效文件：
    // - ZZ_0905嫁衣神功_武道禅宗.ogg（阶段0）
    // - ZZ_0905嫁衣神功_真气护体.ogg（阶段1）
    // - ZZ_0905嫁衣神功_凤凰涅槃.ogg（阶段2）
    //=============================================================================
    window.ZZ_SkillScripts.run1192 = function(user) {
        try {
            // 变量操作辅助函数
            var v = $gameVariables;
            var get = function(id){ return Number(v.value(id))||0; };
            var set = function(id,val){ v.setValue(id, val); };
            
            // 获取解释器实例用于插件指令调用
            var I = ($gameTroop && $gameTroop._interpreter) || ($gameMap && $gameMap._interpreter) || new Game_Interpreter();
            function pc(line){
                try{
                    var parts = String(line).split(' ');
                    var cmd = parts.shift();
                    I.pluginCommand(cmd, parts);
                }catch(_){/* ignore */}
            }

            // 侧别判断与变量兜底
            var side = (user && user.isActor && user.isActor()) ? 0 : 1; // 0我方 1敌方
            if (get(80) !== 0 && get(80) !== 1) set(80, side);
            if (get(952) <= 0) set(952, 1);

            // 获取当前技能阶段
            var stage = get(79); // 0/1/2

            // 根据阶段设置音效和标题
            var seNames = ['ZZ_0905嫁衣神功_武道禅宗','ZZ_0905嫁衣神功_真气护体','ZZ_0905嫁衣神功_凤凰涅槃'];
            var titles  = ['嫁衣神功·武道禅宗','嫁衣神功·真元护体','嫁衣神功·凤凰涅槃'];
            var se = seNames[Math.min(Math.max(stage,0),2)];
            var title = titles[Math.min(Math.max(stage,0),2)];

            // 屏幕色调变化（白屏效果）
            if ($gameScreen && $gameScreen.startTint) {
                try { $gameScreen.startTint([255,255,255,170], 20, false); } catch(_) {}
                setTimeout(function(){
                    try { $gameScreen.startTint([0,0,0,0], 20, false); } catch(_) {}
                }, 400); // 400毫秒后自动还原
            }

            // 播放对应阶段的音效
            try { AudioManager.playSe({name: se, volume: 100, pitch: 100, pan: 0}); } catch(_){ }

            // 清理信息层
            pc('clearinfotext : 7');
            pc('clearinfotext : 8');

            // 根据使用者位置设置文本显示坐标
            var headerCmd, titleCmd;
            if (side === 0) {
                // 玩家侧：右侧显示
                headerCmd = 'infotext : 8 : 5 : 740 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 800 : 150 : 40 : 10 : 10 : 3 : 1 : ' + title;
            } else {
                // 敌人侧：左侧显示
                headerCmd = 'infotext : 8 : 5 : 240 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 300 : 150 : 40 : 10 : 10 : 1 : 1 : ' + title;
            }
            pc(headerCmd);
            pc(titleCmd);

            // 设置显示时长和伤害门
            var dur = (stage === 0 ? 10000 : stage === 1 ? 20000 : 30000);
            set(830, dur);
            // 第三阶段特殊处理：直接设置伤害门为2
            set(78, stage === 2 ? 2 : stage + 1);

            // 调用公共事件721进行信息层刷新
            try {
                if ($gameTemp && $gameTemp.runCommonEvent) $gameTemp.runCommonEvent(721);
                else if ($gameTemp && $gameTemp.reserveCommonEvent) $gameTemp.reserveCommonEvent(721);
            } catch (_){ }
        } catch (e) {
            try { console.error('[ZZ_SkillScripts.run1192] error:', e); } catch(_) {}
        }
    };

    //=============================================================================
    // 自创技能事件
    // 用于自创武学技能的通用事件处理
    // 
    // 功能说明：
    // - 根据技能配置播放对应音效和显示标题
    // - 自动处理屏幕色调变化（白屏效果）
    // - 根据使用者（玩家/敌人）调整文本显示位置
    // - 设置伤害门和显示时长变量
    // - 支持自定义动画ID和技能名称
    // 
    // 参数：
    // - user: 技能使用者对象（Game_Actor 或 Game_Enemy）
    // - skillId: 技能ID（用于获取技能配置）
    // 
    // 依赖变量：
    // - 变量80: 侧别标识（0=玩家，1=敌人）
    // - 变量79: 技能阶段（0/1/2）
    // - 变量78: 伤害门控制（0/1/2）
    // - 变量830: 显示时长
    // - 变量960: 自创技能动画ID
    // - 变量961: 自创技能名称
    // - 变量962: 自创技能类型
    // 
    // 音效文件：
    // - 根据技能类型播放对应音效
    //=============================================================================
    window.ZZ_SkillScripts.runCustomMartial = function(user, skillId) {
        try {
            // 变量操作辅助函数
            var v = $gameVariables;
            var get = function(id){ return Number(v.value(id))||0; };
            var set = function(id,val){ v.setValue(id, val); };
            
            // 获取解释器实例用于插件指令调用
            var I = ($gameTroop && $gameTroop._interpreter) || ($gameMap && $gameMap._interpreter) || new Game_Interpreter();
            function pc(line){
                try{
                    var parts = String(line).split(' ');
                    var cmd = parts.shift();
                    I.pluginCommand(cmd, parts);
                }catch(_){/* ignore */}
            }

            // 侧别判断与变量兜底
            var side = (user && user.isActor && user.isActor()) ? 0 : 1; // 0我方 1敌方
            if (get(80) !== 0 && get(80) !== 1) set(80, side);

            // 获取技能配置
            var skill = $dataSkills[skillId];
            if (!skill) {
                console.error('[ZZ_SkillScripts.runCustomMartial] 技能不存在:', skillId);
                return;
            }

            // 获取技能信息
            var skillName = skill.name || '自创武学';
            var skillType = skill.meta && skill.meta._zzCustomMartial ? skill.meta._zzCustomMartial : 'unarmed';
            var animationId = skill.animationId || 1012;

            // 使用本地变量系统
            if (window.ZZ_CustomMartialVars) {
                window.ZZ_CustomMartialVars.setCurrentSkill(animationId, skillName, skillType);
            }

            // 获取当前技能阶段
            var stage = get(79); // 0/1/2

            // 根据技能类型和阶段设置音效和标题
            var seNames1 = [
                'ZZ_自创_1_男',
                'ZZ_自创_2_男', 
                'ZZ_自创_3_男'
            ];
            var seNames2 = [
                'ZZ_自创_1_女',
                'ZZ_自创_2_女', 
                'ZZ_自创_3_女'
            ];
            
            // 根据变量17选择音效数组
            var v17 = get(17);
            var seNames = (v17 === 1) ? seNames1 : seNames2;
            
            // 使用本地变量获取技能名称
            var currentSkillName = skillName;
            if (window.ZZ_CustomMartialVars) {
                currentSkillName = window.ZZ_CustomMartialVars.getSkillName();
            }
            
            var titles = [
                currentSkillName + '·初式',
                currentSkillName + '·二式',
                currentSkillName + '·终式'
            ];
            var se = seNames[Math.min(Math.max(stage,0),2)];
            var title = titles[Math.min(Math.max(stage,0),2)];

            // 屏幕色调变化（白屏效果）
            if ($gameScreen && $gameScreen.startTint) {
                try { $gameScreen.startTint([255,255,255,170], 20, false); } catch(_) {}
                setTimeout(function(){
                    try { $gameScreen.startTint([0,0,0,0], 20, false); } catch(_) {}
                }, 400); // 400毫秒后自动还原
            }

            // 播放对应阶段的音效
            try { AudioManager.playSe({name: se, volume: 100, pitch: 100, pan: 0}); } catch(_){ }

            // 清理信息层
            pc('clearinfotext : 7');
            pc('clearinfotext : 8');

            // 根据使用者位置设置文本显示坐标
            var headerCmd, titleCmd;
            if (side === 0) {
                // 玩家侧：右侧显示
                headerCmd = 'infotext : 8 : 5 : 740 : 200 : 60 : 80 : 0 : 2 : 1 : 自创武学';
                titleCmd  = 'infotext : 7 : 5 : 800 : 150 : 40 : 10 : 10 : 3 : 1 : ' + title;
            } else {
                // 敌人侧：左侧显示
                headerCmd = 'infotext : 8 : 5 : 240 : 200 : 60 : 80 : 0 : 2 : 1 : 自创武学';
                titleCmd  = 'infotext : 7 : 5 : 300 : 150 : 40 : 10 : 10 : 1 : 1 : ' + title;
            }
            pc(headerCmd);
            pc(titleCmd);

            // 设置显示时长和伤害门
            var dur = (stage === 0 ? 10000 : stage === 1 ? 20000 : 30000);
            set(830, dur);
            set(78, stage + 1); // 伤害门：阶段+1

            // 调用公共事件721进行信息层刷新
            try {
                if ($gameTemp && $gameTemp.runCommonEvent) $gameTemp.runCommonEvent(721);
                else if ($gameTemp && $gameTemp.reserveCommonEvent) $gameTemp.reserveCommonEvent(721);
            } catch (_){ }
        } catch (e) {
            try { console.error('[ZZ_SkillScripts.runCustomMartial] error:', e); } catch(_) {}
        }
    };

    //=============================================================================
    // 神刀斩 技能事件（脚本版）
    // 替代 Common Event: 1143（神刀斩触发）
    // 参考同类事件格式：清理信息层、屏幕色调、播放音效、显示标题、设定变量
    // 用法：在技能备注 eval 中调用：ZZ_SkillScripts.run1143(user)
    //=============================================================================
    window.ZZ_SkillScripts.run1143 = function(user) {
        try {
            var v = $gameVariables;
            var get = function(id){ return Number(v.value(id))||0; };
            var set = function(id,val){ v.setValue(id, val); };

            // 获取解释器实例用于插件指令调用
            var I = ($gameTroop && $gameTroop._interpreter) || ($gameMap && $gameMap._interpreter) || new Game_Interpreter();
            function pc(line){
                try{
                    var parts = String(line).split(' ');
                    var cmd = parts.shift();
                    I.pluginCommand(cmd, parts);
                }catch(_){/* ignore */}
            }

            // 侧别判定与兜底
            var side = (user && user.isActor && user.isActor()) ? 0 : 1; // 0我方 1敌方
            if (get(80) !== 0 && get(80) !== 1) set(80, side);

            // 屏幕色调变化（白屏效果）
            if ($gameScreen && $gameScreen.startTint) {
                try { $gameScreen.startTint([255,255,255,170], 20, false); } catch(_) {}
                setTimeout(function(){ try { $gameScreen.startTint([0,0,0,0], 20, false); } catch(_) {} }, 400);
            }

            // 分段音效/标题：根据变量79（阶段 0/1/2）选择
            var stage = get(79); // 0/1/2
            var seList = ['ZZ_丁鹏_魔刀初现','ZZ_丁鹏_弯月斩魂','ZZ_丁鹏_小楼一夜听春雨'];
            var titleList = ['魔刀初现','弯月斩魂','小楼一夜听春雨'];
            var idx = Math.min(Math.max(stage,0), 2);
            var seName = seList[idx];
            var stageTitle = titleList[idx];
            try { AudioManager.playSe({name: seName, volume: 100, pitch: 100, pan: 0}); } catch(_){ }

            // 清理信息层
            pc('clearinfotext : 7');
            pc('clearinfotext : 8');

            // 标题显示（参考位置与“武学奥义/魔刀初现”样式）
            var headerCmd, titleCmd;
            if (side === 0) {
                // 我方：右侧
                headerCmd = 'infotext : 8 : 5 : 740 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 800 : 150 : 40 : 10 : 10 : 3 : 1 : ' + stageTitle;
            } else {
                // 敌方：左侧
                headerCmd = 'infotext : 8 : 5 : 240 : 200 : 60 : 80 : 0 : 2 : 1 : 武学奥义';
                titleCmd  = 'infotext : 7 : 5 : 300 : 150 : 40 : 10 : 10 : 1 : 1 : ' + stageTitle;
            }
            pc(headerCmd);
            pc(titleCmd);

            // 变量设定：显示时长与伤害门（与同类事件保持一致）
            set(830, 10000);
            if (get(78) <= 0) set(78, 1);

            // 刷新信息层
            try {
                if ($gameTemp && $gameTemp.runCommonEvent) $gameTemp.runCommonEvent(721);
                else if ($gameTemp && $gameTemp.reserveCommonEvent) $gameTemp.reserveCommonEvent(721);
            } catch (_){ }
        } catch (e) {
            try { console.error('[ZZ_SkillScripts.run1143] error:', e); } catch(_) {}
        }
    };

})();


