//=============================================================================
// MOG_TimeSystem.js
//=============================================================================

//=============================================================================
// 调试模式控制系统
//=============================================================================

// 全局调试模式控制
if (typeof window.MOG_TimeSystem_Debug === 'undefined') {
    window.MOG_TimeSystem_Debug = {
        enabled: false,
        logCount: 0,
        maxLogs: 100,
        logInterval: 1000, // 1秒
        lastLogTime: 0,
        
        // 启用调试模式
        enable: function() {
            this.enabled = true;
            console.log('🔧 MOG_TimeSystem 调试模式已启用');
        },
        
        // 禁用调试模式
        disable: function() {
            this.enabled = false;
            console.log('🔧 MOG_TimeSystem 调试模式已禁用');
        },
        
        // 切换调试模式
        toggle: function() {
            this.enabled = !this.enabled;
            console.log('🔧 MOG_TimeSystem 调试模式:', this.enabled ? '已启用' : '已禁用');
            return this.enabled;
        },
        
        // 检查是否应该输出日志
        shouldLog: function() {
            if (!this.enabled) return false;
            
            var now = Date.now();
            if (now - this.lastLogTime > this.logInterval) {
                this.logCount = 0;
                this.lastLogTime = now;
            }
            
            if (this.logCount >= this.maxLogs) return false;
            
            this.logCount++;
            return true;
        },
        
        // 获取状态
        getStatus: function() {
            return {
                enabled: this.enabled,
                logCount: this.logCount,
                maxLogs: this.maxLogs,
                logInterval: this.logInterval
            };
        }
    };
}

// 调试日志函数
function MOG_TimeSystem_Log() {
    if (window.MOG_TimeSystem_Debug.shouldLog()) {
        console.log.apply(console, arguments);
    }
}

function MOG_TimeSystem_Warn() {
    if (window.MOG_TimeSystem_Debug.shouldLog()) {
        console.warn.apply(console, arguments);
    }
}

function MOG_TimeSystem_Error() {
    if (window.MOG_TimeSystem_Debug.shouldLog()) {
        console.error.apply(console, arguments);
    }
}

// 全局调试控制命令
window.MOG_TimeSystem_Debug_Enable = function() {
    window.MOG_TimeSystem_Debug.enable();
};

window.MOG_TimeSystem_Debug_Disable = function() {
    window.MOG_TimeSystem_Debug.disable();
};

window.MOG_TimeSystem_Debug_Toggle = function() {
    return window.MOG_TimeSystem_Debug.toggle();
};

window.MOG_TimeSystem_Debug_Status = function() {
    var status = window.MOG_TimeSystem_Debug.getStatus();
    console.log('🔧 MOG_TimeSystem 调试状态:', status);
    return status;
};

// 快捷别名
window.MOG_Debug_On = window.MOG_TimeSystem_Debug_Enable;
window.MOG_Debug_Off = window.MOG_TimeSystem_Debug_Disable;
window.MOG_Debug_Toggle = window.MOG_TimeSystem_Debug_Toggle;
window.MOG_Debug_Status = window.MOG_TimeSystem_Debug_Status;

/*:
 * @plugindesc (v1.5)[v1.0]  画面 - 时间系统
 * @author Moghunter （拾贝猫、Drill_up翻译）
 * @note 调优：为本插件范围内的日志添加限流/生产静默（仅测试模式输出）
 *
 * @param ---系统---
 * @desc
 *
 * @param 是否默认运行
 * @parent ---系统---
 * @type boolean
 * @on 运行
 * @off 不运行
 * @desc true - 运行，false - 不运行
 * 游戏开始后默认运行系统时间。
 * @default true
 *
 * @param 执行事件时是否停止
 * @parent ---系统---
 * @type boolean
 * @on 停止
 * @off 不停止
 * @desc true - 停止，false - 不停止
 * 只要不是并行处理的事件运行就停止时间流动。
 * @default true  
 *
 * @param 对话时是否停止
 * @parent ---系统---
 * @type boolean
 * @on 停止
 * @off 不停止
 * @desc true - 停止，false - 不停止
 * 对话是包含于执行事件的，如果执行事件停止，则对话也会停止时间。
 * @default true
 *
 * @param 时间比例预设
 * @parent ---系统---
 * @type select
 * @option 超快速 (1游戏分钟 = 1现实秒) - 测试用
 * @value ULTRA_FAST
 * @option 快速 (1游戏分钟 = 6现实秒) - 动作游戏
 * @value FAST
 * @option 标准 (1游戏分钟 = 12现实秒) - RPG推荐
 * @value STANDARD
 * @option 慢速 (1游戏分钟 = 30现实秒) - 策略游戏
 * @value SLOW
 * @option 现实 (1游戏分钟 = 60现实秒) - 模拟游戏
 * @value REALISTIC
 * @option 自定义 (使用下方的时间流动速度设置)
 * @value CUSTOM
 * @desc 选择游戏时间与现实时间的比例。
 * 标准模式下，1现实分钟 = 5游戏分钟，适合大多数RPG。
 * @default STANDARD
 *
 * 调优说明：
 * - 控制台日志会在开发时有帮助，但在玩家环境会导致打开控制台时产生明显卡顿。
 * - 建议在加载该插件前注入全局调试开关：
 *   window.__DEBUG__ = (typeof Utils !== 'undefined' && Utils.isOptionValid && Utils.isOptionValid('test'));
 * - 并在入口（或公共工具插件）提供受控Logger：
 *   window.Logger = (function(){ const ON=!!window.__DEBUG__; const cd=2000,cap=30; let k0='',t0=0,n=0; function k(a){try{return Array.from(a).map(x=>x&&x.message||String(x)).join('|').slice(0,200)}catch(_){return 'k'}} function ok(a){ if(!ON) return false; const t=performance.now?performance.now():Date.now(); const kk=k(a); if(kk===k0 && t-t0<cd) return false; if(n>=cap) return false; k0=kk; t0=t; n++; return true;} return {log(){if(ok(arguments)) console.log.apply(console,arguments);}, warn(){if(ok(arguments)) console.warn.apply(console,arguments);}, error(){if(ok(arguments)) console.error.apply(console,arguments);} }; })();
 * - 然后将本插件中的 console.* 调用逐步替换为 Logger.*（推荐按需进行，以减少diff）。
 * @param 时间流动速度
 * @parent ---系统---
 * @type number
 * @min 0.1
 * @max 50
 * @desc 仅当时间比例预设选择"自定义"时生效。
 * 表示每帧增加的游戏秒数。设置2表示1游戏分钟=30现实秒。
 * 设置12表示1游戏分钟=5现实秒。数值越大时间流逝越快。
 * @default 2
 *
 * @param 是否使用色调变换
 * @parent ---系统---
 * @type boolean
 * @on 使用
 * @off 不使用
 * @desc true - 使用，false - 不使用
 * 不同的时间，游戏画面色调会变换。
 * @default true   
 *
 * @param 色调变换速度
 * @parent ---系统---
 * @desc 游戏画面色调变换的时间，单位帧。（1秒60帧）
 * @default 160
 *
 * @param ---用语---
 * @desc
 *
 * @param 星期名
 * @parent ---用语---
 * @type text[]
 * @desc 菜单中，显示表示星期含义的文字。
 * 顺序为：周日,周一,周二,周三,周四,周五,周六。
 * @default ["周日","周一","周二","周三","周四","周五","周六"]
 *
 * @param 季节名
 * @parent ---用语---
 * @type text[]
 * @desc 菜单中，显示表示季节含义的文字。
 * @default ["春","夏","秋","冬"]
 *
 * @param 月份名
 * @parent ---用语---
 * @type text[]
 * @desc 菜单中，显示表示月份含义的文字。
 * @default ["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"]
 *
 * @param 用语-时间
 * @parent ---用语---
 * @desc 菜单中，显示表示"时间"含义的文字。
 * @default 时间
 *
 * @param 用语-星期
 * @parent ---用语---
 * @desc 菜单中，显示表示"星期"含义的文字。
 * @default 星期
 *
 * @param 用语-季节
 * @parent ---用语---
 * @desc 菜单中，显示表示"季节"含义的文字。
 * @default 季节
 *
 * @param 用语-日
 * @parent ---用语---
 * @desc 菜单中，显示表示"日期"含义的文字。
 * @default 日
 *
 * @param 用语-月
 * @parent ---用语---
 * @desc 菜单中，显示表示"月"含义的文字。
 * @default 月
 *
 * @param 用语-年
 * @parent ---用语---
 * @desc 菜单中，显示表示"年"含义的文字。
 * @default 年
 *
 * @param 用语-游戏时长
 * @parent ---用语---
 * @desc 菜单中，显示表示"游戏时长"玩家一共花了多少时间的文字。
 * @default 游戏时长
 *
 * @param ---触发开关---
 * @desc
 *
 * @param 黎明开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 3:00-5:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1302
 *
 * @param 日出开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 6:00-8:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1303
 *
 * @param 日间开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 9:00-14:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1304
 *
 * @param 日落开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 15:00-17:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1305
 *
 * @param 黄昏开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 18:00-20:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1306
 *
 * @param 午夜开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 21:00-2:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1307
 *
 * @param 白天开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 9:00-18:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1308
 *
 * @param 黑夜开关
 * @parent ---触发开关---
 * @type switch
 * @desc 时间为 21:00-6:00 时，该开关一直处于on状态。
 * 其它时段为off状态。
 * @default 1309
 * 
 * @param 星期开关
 * @parent ---触发开关---
 * @type switch[]
 * @desc 当前时间为第几个星期时，开关处于on状态。
 * 顺序为：周日,周一,周二,周三,周四,周五,周六。
 * @default ["1317","1311","1312","1313","1314","1315","1316"]
 *
 * @param 月份开关
 * @parent ---触发开关---
 * @type switch[]
 * @desc 当前时间为第几个月时，开关处于on状态。
 * @default ["1319","1320","1321","1322","1323","1324","1325","1326","1327","1328","1329","1330"]
 *
 * @param 季节开关
 * @parent ---触发开关---
 * @type switch[]
 * @desc 当前时间为哪一个季节时，开关处于on状态。
 * @default ["1332","1333","1334","1335"]
 *
 * @param ---触发变量---
 * @desc
 *
 * @param 时
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的小时实时变化。
 * @default 1063
 *
 * @param 分
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的分钟实时变化。
 * @default 1064
 *
 * @param 秒
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的秒实时变化。
 * @default 1065
 *
 * @param 年
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的年实时变化。
 * @default 1066
 *
 * @param 月
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的月实时变化。
 * @default 1067
 *
 * @param 日
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的日期实时变化。
 * @default 1068
 *
 * @param 星期
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的星期实时变化。
 * @default 1069
 *
 * @param 季节
 * @parent ---触发变量---
 * @type variable
 * @desc 设置的变量将与当前游戏的季节实时变化。
 * @default 1070
 *
 * @param ---时间最大值---
 * @desc
 *
 * @param 最大分钟数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一小时有多少分钟。
 * @default 60
 *
 * @param 最大小时数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一天有多少小时。
 * @default 24
 *
 * @param 最大日期数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一个月有多少天。
 * @default 30 
 *
 * @param 最大星期数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一个星期有多少天。
 * 如果设置为4，则只剩下周日，周一，周二，周三为一个星期了。
 * @default 7
 *
 * @param 最大月份数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一年有多少月。
 * @default 12
 *
 * @param 最大季节数
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 你可以设置一年有多少个季节。
 * @default 4
 *
 * @param 季节月跨度
 * @parent ---时间最大值---
 * @type number
 * @min 1
 * @desc 设置多少个月为一个季节。
 * @default 3  
 * 
 * @param ---时间初始化---
 * @desc
 *
 * @param 初始分钟
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，分钟的值。
 * @default 0
 *
 * @param 初始小时
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，小时的值。
 * @default 12 
 *
 * @param 初始日期
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，日期的值。
 * @default 1
 *
 * @param 初始星期
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，星期的值，0为星期日，1为星期一。
 * @default 1
 *
 * @param 初始月份
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，月份的值。
 * @default 1
 *
 * @param 初始季节
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，季节的值。
 * @default 1  
 *
 * @param 初始年数
 * @parent ---时间初始化---
 * @type number
 * @min 0
 * @desc 游戏开始时，年的值。
 * @default 1 
 * 
 * @param ---画面色调---
 * @desc
 *
 * @param 黎明色调
 * @parent ---画面色调---
 * @desc 时间为 3:00-5:00 时的画面色调。
 * 红,绿,蓝,透明度 (默认-90,-90,-90,0)
 * @default -90,-90,-90,0
 *
 * @param 日出色调
 * @parent ---画面色调---
 * @desc 时间为 6:00-8:00 时的画面色调。
 * 红,绿,蓝,透明度 (默认60,60,60,0)
 * @default 60,60,60,0
 *
 * @param 日落色调
 * @parent ---画面色调---
 * @desc 时间为 15:00-17:00 时的画面色调。
 * 红,绿,蓝,透明度 (默认48,-14,-14,0)
 * @default 48,-14,-14,0
 *
 * @param 黄昏色调
 * @parent ---画面色调---
 * @desc 时间为 18:00-20:00 时的画面色调。
 * 红,绿,蓝,透明度 (默认-90,-90,-90,0)
 * @default -90,-90,-90,0
 *
 * @param 午夜色调
 * @parent ---画面色调---
 * @desc 时间为 21:00-2:00 时默认的画面色调。
 * 红,绿,蓝,透明度 (默认-128,-128,-128,0)
 * @default -128,-128,-128,0
 *
 * @param 白天色调
 * @parent ---画面色调---
 * @desc 时间为 9:00-18:00 时默认的画面色调。
 * 红,绿,蓝,透明度 (默认0,0,0,0)
 * @default 0,0,0,0
 *
 * @param 启用季节色调
 * @parent ---画面色调---
 * @type boolean
 * @desc 是否启用季节性色调调整
 * @default true
 *
 * @param 季节色调强度
 * @parent ---画面色调---
 * @type number
 * @min 0
 * @max 100
 * @desc 季节色调的影响强度 (0-100%)
 * @default 70
 *
 * @param 春季色调修正
 * @parent ---画面色调---
 * @type text
 * @desc 春季的色调修正值 (红,绿,蓝,灰)
 * @default 0,15,5,0
 *
 * @param 夏季色调修正
 * @parent ---画面色调---
 * @type text
 * @desc 夏季的色调修正值 (红,绿,蓝,灰)
 * @default 15,8,-8,0
 *
 * @param 秋季色调修正
 * @parent ---画面色调---
 * @type text
 * @desc 秋季的色调修正值 (红,绿,蓝,灰)
 * @default 20,8,-15,0
 *
 * @param 冬季色调修正
 * @parent ---画面色调---
 * @type text
 * @desc 冬季的色调修正值 (红,绿,蓝,灰)
 * @default -8,-5,8,0
 *
 * @param ---初始化设置---
 * @desc
 *
 * @param 初始年份
 * @parent ---初始化设置---
 * @type number
 * @desc 旧存档重置时的初始年份
 * @default 1
 *
 * @param 初始月份
 * @parent ---初始化设置---
 * @type number
 * @min 0
 * @max 11
 * @desc 旧存档重置时的初始月份 (0-11)
 * @default 0
 *
 * @param 初始日期
 * @parent ---初始化设置---
 * @type number
 * @min 0
 * @desc 旧存档重置时的初始日期
 * @default 0
 *
 * @param 初始小时
 * @parent ---初始化设置---
 * @type number
 * @min 0
 * @max 23
 * @desc 旧存档重置时的初始小时
 * @default 9
 *
 * @param 初始分钟
 * @parent ---初始化设置---
 * @type number
 * @min 0
 * @max 59
 * @desc 旧存档重置时的初始分钟
 * @default 0
 *
 * @param 显示升级消息
 * @parent ---初始化设置---
 * @type boolean
 * @desc 是否在游戏内显示升级消息
 * @default true
 *
 * @param ---窗口---
 * @desc
 *
 * @param 是否使用am/pm模式
 * @parent ---窗口---
 * @type boolean
 * @on 使用
 * @off 不使用
 * @desc true - 使用，false - 不使用
 * 9:00 = 9:00am ，17:00 = 5:00pm 。
 * @default true  
 *
 * @param 窗口是否在地图上显示
 * @parent ---窗口---
 * @type boolean
 * @on 显示
 * @off 不显示
 * @desc true - 显示，false - 不显示
 * @default true
 *
 * @param 窗口是否在菜单上显示
 * @parent ---窗口---
 * @type boolean
 * @on 显示
 * @off 不显示
 * @desc true - 显示，false - 不显示
 * @default true
 *
 * @param 地图窗口默认可见性
 * @parent ---窗口---
 * @type boolean
 * @on 显示
 * @off 隐藏
 * @desc true - 默认显示，false - 默认隐藏
 * 控制地图场景中时间窗口的初始显示状态。
 * @default false
 *
 * @param 地图窗口位置模式
 * @parent ---窗口---
 * @type select
 * @option 自定义位置
 * @value custom
 * @option 屏幕中央
 * @value center
 * @option 左上角
 * @value top-left
 * @option 右上角
 * @value top-right
 * @option 左下角
 * @value bottom-left
 * @option 右下角
 * @value bottom-right
 * @desc 选择时间窗口在地图上的显示位置模式
 * @default custom
 *
 * @param 地图窗口显示模式
 * @parent ---窗口---
 * @type select
 * @option 简化模式
 * @value simple
 * @option 完整模式
 * @value full
 * @desc 选择地图场景时间窗口的显示模式
 * @default simple
 *
 * @param 平移-地图窗口 X
 * @parent ---窗口---
 * @desc x轴方向平移，单位像素。0为贴在最左边。
 * @default 576
 *
 * @param 平移-地图窗口 Y
 * @parent ---窗口---
 * @desc y轴方向平移，单位像素。0为贴在最上面。
 * @default 0
 *
 * @param 平移-菜单窗口 X
 * @parent ---窗口---
 * @desc x轴方向平移，单位像素。0为贴在最左边。
 * @default 0
 *
 * @param 平移-菜单窗口 Y
 * @parent ---窗口---
 * @desc y轴方向平移，单位像素。0为贴在最上面。
 * @default 324
 *
 * @param ---窗口透明度---
 * @desc
 *
 * @param 地图窗口默认透明度
 * @parent ---窗口透明度---
 * @type number
 * @min 0
 * @max 255
 * @desc 地图上时间窗口的默认透明度 (0-255，0为完全透明，255为完全不透明)
 * @default 120
 *
 * @param 菜单窗口默认透明度
 * @parent ---窗口透明度---
 * @type number
 * @min 0
 * @max 255
 * @desc 菜单中时间窗口的默认透明度 (0-255，0为完全透明，255为完全不透明)
 * @default 180
 *
 * @param 启用自动淡化
 * @parent ---窗口透明度---
 * @type boolean
 * @on 启用
 * @off 禁用
 * @desc 当玩家接近时间窗口时是否自动淡化
 * @default true
 *
 * @param 淡化透明度
 * @parent ---窗口透明度---
 * @type number
 * @min 0
 * @max 255
 * @desc 自动淡化时的最低透明度 (0-255)
 * @default 60
 *
 * @param 透明度变化速度
 * @parent ---窗口透明度---
 * @type number
 * @min 1
 * @max 50
 * @desc 透明度变化的速度 (数值越大变化越快)
 * @default 15
 *
 * @param 窗口背景透明度
 * @parent ---窗口透明度---
 * @type number
 * @min 0
 * @max 255
 * @desc 窗口背景的透明度，独立于内容透明度 (0-255)
 * @default 100
 *
 * @param 启用点击隐藏
 * @parent ---窗口透明度---
 * @type boolean
 * @on 启用
 * @off 禁用
 * @desc true - 启用，false - 禁用
 * 点击时间窗口可以隐藏窗口。
 * @default true
 *
 * @param 点击隐藏提示消息
 * @parent ---窗口透明度---
 * @type boolean
 * @on 显示
 * @off 不显示
 * @desc true - 显示，false - 不显示
 * 点击隐藏窗口时是否显示提示消息。
 * @default false
 *
 * @param ---夜晚照明---
 * @desc
 *
 * @param 启用夜晚照明
 * @parent ---夜晚照明---
 * @type boolean
 * @on 启用
 * @off 禁用
 * @desc true - 启用，false - 禁用
 * 在夜晚时段为玩家角色周围添加照明效果。
 * @default true
 *
 * @param 照明范围
 * @parent ---夜晚照明---
 * @type number
 * @min 50
 * @max 500
 * @desc 照明的半径范围（像素）
 * 数值越大照明范围越大。
 * @default 120
 *
 * @param 照明亮度
 * @parent ---夜晚照明---
 * @type number
 * @min 0.1
 * @max 1.0
 * @decimals 1
 * @desc 照明的亮度（0.1-1.0）
 * 1.0为最亮，0.1为最暗。
 * @default 0.8
 *
 * @param 照明颜色
 * @parent ---夜晚照明---
 * @type string
 * @desc 照明的颜色（十六进制颜色代码）
 * 例如：#FFFF99（暖黄色），#FFFFFF（白色）
 * @default #FFFF99
 *
 * @param 照明渐变效果
 * @parent ---夜晚照明---
 * @type boolean
 * @on 启用
 * @off 禁用
 * @desc true - 启用，false - 禁用
 * 照明边缘的渐变效果，使光照更自然。
 * @default true
 *
 * @param 照明定位模式
 * @parent ---夜晚照明---
 * @type select
 * @option 精确中心 (基于角色精灵中心)
 * @value precise
 * @option 脚部位置 (基于角色脚部)
 * @value feet
 * @option 头部位置 (基于角色头部)
 * @value head
 * @option 自定义偏移 (使用下方偏移设置)
 * @value custom
 * @desc 照明相对于角色的定位方式
 * @default precise
 *
 * @param 照明X偏移
 * @parent ---夜晚照明---
 * @type number
 * @min -100
 * @max 100
 * @desc 照明中心的X轴偏移（像素）
 * 正值向右，负值向左。仅在自定义偏移模式下生效。
 * @default 0
 *
 * @param 照明Y偏移
 * @parent ---夜晚照明---
 * @type number
 * @min -100
 * @max 100
 * @desc 照明中心的Y轴偏移（像素）
 * 正值向下，负值向上。仅在自定义偏移模式下生效。
 * @default -12
 *
 * @param 时间显示状态开关
 * @parent ---窗口透明度---
 * @type switch
 * @desc 控制时间窗口显示状态的开关。
 * 开关ON=显示窗口，开关OFF=隐藏窗口。与show_clock/hide_clock命令联动。
 * @default 1337
 *
 * @help
 * =============================================================================
 * +++ MOG Time System (v1.5) +++
 * By Moghunter 
 * https://atelierrgss.wordpress.com/
 * =============================================================================
 * 时间系统可以构建虚拟的游戏时钟，并且记录玩家玩游戏的时长。
 * 时间系统使得游戏能够表现出白天黑夜、日出日落效果。
 * 时间系统关联了变量和开关，你可以设置一个只在周一开放的商店，周末才出现的
 * 商贩，或者野外才出没的怪兽，一个月后突然袭击的boss等。
 *
 * 注1 - 修改屏幕色调的函数将被该插件占用，你无法使用那个函数修改画面色调。
 * 注2 - 你可以设置时间数值的最大值，比如一年只有四个月，每个月一个季节。
 * 注3 - 日期的计算是基于整的年/月/日
 * 注4 - 菜单里面的窗口是固定大小的，若挤在一起没地方放，那么窗口会被变透明。
 *
 * -----------------------------------------------------------------------------
 * ----时间段设定
 * 黎明：  3:00  - 5:00
 * 日出：  6:00  - 8:00
 * 日间：  9:00  - 14:00
 * 日落：  15:00 - 17:00
 * 黄昏：  18:00 - 20:00
 * 午夜：  21:00 - 2:00
 * 白天：  9:00  - 18:00
 * 黑夜：  21:00 - 6:00
 *
 * -----------------------------------------------------------------------------
 * ----可选设定
 * 你可以在某个地图上的控制时间，在其 地图注释 中输入下面关键字：
 *
 * 地图注释（停用时间）：<Disable Time System>
 * 地图注释（停用色调）：<Disable Tint Screen>
 *
 * 你可以通过插件指令控制时间：
 *
 * 插件指令（显示窗口）：show_clock
 * 插件指令（隐藏窗口）：hide_clock
 *
 * 插件指令（恢复时间）：enable_time
 * 插件指令（停用时间）：disable_time
 *
 * 插件指令（启用点击隐藏）：enable_click_hide
 * 插件指令（禁用点击隐藏）：disable_click_hide
 *
 * 插件指令（调试星期计算）：debug_day_week
 * 插件指令（修复星期问题）：fix_day_week
 *
 * 插件指令（调试窗口开关同步）：debug_window_switch
 * 插件指令（同步窗口状态到开关）：sync_window_switch
 *
 * 插件指令（调试时间速度设置）：debug_time_speed
 * 插件指令（修复时间速度设置）：fix_time_speed
 *
 * 插件指令（启用夜晚照明）：enable_night_light
 * 插件指令（禁用夜晚照明）：disable_night_light
 * 插件指令（刷新夜晚照明设置）：refresh_night_light
 * 插件指令（调试夜晚照明系统）：debug_night_light
 * 插件指令（设置照明定位模式）：set_light_position 模式
 *   模式选项：precise（精确中心）、feet（脚部）、head（头部）、custom（自定义）
 *
 * 插件指令（设置透明度）：set_clock_opacity 数值
 * 插件指令（启用自动淡化）：enable_clock_fade
 * 插件指令（禁用自动淡化）：disable_clock_fade
 * 插件指令（设置高透明）：set_clock_transparent
 * 插件指令（设置半透明）：set_clock_semi_transparent
 * 插件指令（设置不透明）：set_clock_opaque
 * 插件指令（重置透明度）：reset_clock_opacity
 *
 * ============================================================================
 * 时间比例预设详细说明：
 * ============================================================================
 *
 * 【超快速】- 测试用
 * • 1游戏分钟 = 1现实秒
 * • 1现实分钟 = 60游戏分钟 = 1游戏小时
 * • 适合：快速测试游戏功能
 *
 * 【快速】- 动作游戏
 * • 1游戏分钟 = 6现实秒
 * • 1现实分钟 = 10游戏分钟
 * • 适合：动作游戏，快节奏体验
 *
 * 【标准】- RPG推荐 ⭐
 * • 1游戏分钟 = 12现实秒
 * • 1现实分钟 = 5游戏分钟
 * • 适合：大多数RPG游戏，平衡的时间流逝
 *
 * 【慢速】- 策略游戏
 * • 1游戏分钟 = 30现实秒
 * • 1现实分钟 = 2游戏分钟
 * • 适合：策略游戏，更多思考时间
 *
 * 【现实】- 模拟游戏
 * • 1游戏分钟 = 60现实秒 (1:1)
 * • 1现实分钟 = 1游戏分钟
 * • 适合：模拟游戏，现实时间流逝
 *
 * 【自定义】- 高级用户
 * • 使用"时间流动速度"参数自定义
 * • 计算公式：1游戏分钟 = (60÷时间流动速度)现实秒
 * • 例如：设置12 → 1游戏分钟 = 5现实秒
 *
 * ============================================================================
 *
 * 你可以使用脚本来对时间进行控制：
 *
 * 脚本：$gameSystem.time_system(true)
 *       恢复时间
 * 脚本：$gameSystem.time_system(false)
 *       停用时间
 * 脚本：$gameSystem.tint_screen(true) 
 *       恢复色调变换
 * 脚本：$gameSystem.tint_screen(false) 
 *       停用色调变换
 * 脚本：$gameSystem.record_tone
 *       保存当前的色调
 * 脚本：$gameSystem.restore_tone
 *       恢复保存的色调
 * 脚本：$gameSystem.set_time_speed(240)
 *       设置时间速度为240，实际1秒等于游戏中的4秒。（1秒60帧）
 * 脚本：$gameSystem.set_minute(20)
 *       设置当前的分钟数值为20
 * 脚本：$gameSystem.set_hour(6)
 *       设置当前的小时数值为6
 * 脚本：$gameSystem.set_day(15)
 *       设置当前的日期数值为15
 * 脚本：$gameSystem.set_month(3)
 *       设置当前的月份为3
 * 脚本：$gameSystem.set_year(2)
 *       设置当前的年为2
 * 脚本：$gameSystem.set_season(4)
 *       设置当前的季节为4（冬季）
 * 脚本：$gameSystem.add_minute(10)
 *       当前的分钟数 + 10
 * 脚本：$gameSystem.add_hour(2)
 *       当前的小时数 + 2
 * 脚本：$gameSystem.add_day(1)
 *       当前的日期 + 1
 * 脚本：$gameSystem.add_month(1)
 *       当前的月份 + 1
 * 脚本：$gameSystem.add_year(1)
 *       当前的年 + 1
 * 脚本：$gameSystem.add_season(1) 
 *       当前的季节 + 1
 *
 */

//=============================================================================
// ** PLUGIN PARAMETERS
//=============================================================================
　　var Imported = Imported || {};
　　Imported.MOG_TimeSystem = true;
　　var Moghunter = Moghunter || {}; 

    // MAIN
  　Moghunter.parameters = PluginManager.parameters('MOG_TimeSystem');
	Moghunter.time_ratio_preset = String(Moghunter.parameters['时间比例预设'] || 'STANDARD');
	Moghunter.time_speed = Number(Moghunter.parameters['时间流动速度'] || 120);
	Moghunter.day_phase_trspd = Number(Moghunter.parameters['色调变换速度'] || 120);
	Moghunter.time_active_mode = String(Moghunter.parameters['是否默认运行'] || true);
	Moghunter.time_tint_mode = String(Moghunter.parameters['是否使用色调变换'] || true);
	Moghunter.time_stop_message = String(Moghunter.parameters['对话时是否停止'] || true);
	Moghunter.time_stop_interpreter = String(Moghunter.parameters['执行事件时是否停止'] || true);
	
	// VARIABLES
	Moghunter.sec_variableId = Number(Moghunter.parameters['秒'] || 15);
	Moghunter.min_variableId = Number(Moghunter.parameters['分'] || 14);
	Moghunter.hour_variableId = Number(Moghunter.parameters['时'] || 13);
	Moghunter.day_variableId = Number(Moghunter.parameters['日'] || 18);
	Moghunter.day_week_variableId = Number(Moghunter.parameters['星期'] || 19);
	Moghunter.month_variableId = Number(Moghunter.parameters['月'] || 17);
	Moghunter.season_variableId = Number(Moghunter.parameters['季节'] || 20);
	Moghunter.year_variableId = Number(Moghunter.parameters['年'] || 16);	
	// SWITCHES
	Moghunter.dawn_switchId = Number(Moghunter.parameters['黎明开关'] || 21);
	Moghunter.sunrise_switchId = Number(Moghunter.parameters['日出开关'] || 22);
	Moghunter.day_switchId = Number(Moghunter.parameters['日间开关'] || 23);
	Moghunter.sunset_switchId = Number(Moghunter.parameters['日落开关'] || 24);
    Moghunter.dusk_switchId = Number(Moghunter.parameters['黄昏开关'] || 25);
	Moghunter.night_switchId = Number(Moghunter.parameters['午夜开关'] || 26);	
    Moghunter.day_phase_switchId = Number(Moghunter.parameters['白天开关'] || 27);
	Moghunter.night_phase_switchId = Number(Moghunter.parameters['黑夜开关'] || 28);	
	if( Moghunter.parameters['星期开关'] != "" ){
		Moghunter.day_week_switches = JSON.parse(Moghunter.parameters['星期开关']);
	}else{
		Moghunter.day_week_switches = ["29","30","31","32","33","34","35"] ;
	}
	if( Moghunter.parameters['月份开关'] != "" ){
		Moghunter.month_switches = JSON.parse(Moghunter.parameters['月份开关']);
	}else{
		Moghunter.month_switches = ["40","41","42","43","44","45","46","47","48","49","50","51"] ;
	}
	if( Moghunter.parameters['季节开关'] != "" ){
		Moghunter.season_switches = JSON.parse(Moghunter.parameters['季节开关']);
	}else{
		Moghunter.season_switches = ["36","37","38","39"] ;
	}
	// START	
	Moghunter.start_minute = Number(Moghunter.parameters['初始分钟'] || 0);
    Moghunter.start_hour = Number(Moghunter.parameters['初始小时'] || 12);
    Moghunter.start_day = Number(Moghunter.parameters['初始日期'] || 1);
	Moghunter.start_month = Number(Moghunter.parameters['初始月份'] || 1);
	Moghunter.start_year = Number(Moghunter.parameters['初始年数'] || 1);	
	Moghunter.start_day_week = Number(Moghunter.parameters['初始星期'] || 1);	
	Moghunter.start_season = Number(Moghunter.parameters['初始季节'] || 1);	
    // MAX	
	Moghunter.min_max = Number(Moghunter.parameters['最大分钟数'] || 60);
	Moghunter.hour_max = Number(Moghunter.parameters['最大小时数'] || 24);
	Moghunter.day_max = Number(Moghunter.parameters['最大日期数'] || 30);
	Moghunter.day_week_max = Number(Moghunter.parameters['最大星期数'] || 7);
	Moghunter.month_max = Number(Moghunter.parameters['最大月份数'] || 12);
	Moghunter.season_max = Number(Moghunter.parameters['最大季节数'] || 4);
	Moghunter.season_interval = Number(Moghunter.parameters['季节月跨度'] || 3);
	// WORDS
	if( Moghunter.parameters['星期名'] != "" ){
		Moghunter.day_week_names = JSON.parse(Moghunter.parameters['星期名']);
	}else{
		Moghunter.day_week_names = ["周日","周一","周二","周三","周四","周五","周六"] ;
	}
	if( Moghunter.parameters['月份名'] != "" ){
		Moghunter.month_names = JSON.parse(Moghunter.parameters['月份名']);
	}else{
		Moghunter.month_names = ["一月","二月","三月","四月","五月","六月","七月","八月","九月","十月","十一月","十二月"] ;
	}
	if( Moghunter.parameters['季节名'] != "" ){
		Moghunter.season_names = JSON.parse(Moghunter.parameters['季节名']);
	}else{
		Moghunter.season_names = ["春","夏","秋","冬"] ;
	}
	Moghunter.time_word = Object(Moghunter.parameters['用语-时间'] || "时间");
	Moghunter.day_word = Object(Moghunter.parameters['用语-日'] || "日");
	Moghunter.day_week_word = Object(Moghunter.parameters['用语-星期'] || "星期");
	Moghunter.month_word = Object(Moghunter.parameters['用语-月'] || "月");
	Moghunter.season_word = Object(Moghunter.parameters['用语-季节'] || "季节");
	Moghunter.year_word = Object(Moghunter.parameters['用语-年'] || "年");
	Moghunter.play_time_word = Object(Moghunter.parameters['用语-游戏时长'] || "游戏时长");
	// TONES
	Moghunter.sunset_tone = Object(Moghunter.parameters['日落色调'] || "");
	Moghunter.dusk_tone = Object(Moghunter.parameters['黄昏色调'] || "");
	Moghunter.night_tone = Object(Moghunter.parameters['午夜色调'] || "");
	Moghunter.dawn_tone = Object(Moghunter.parameters['黎明色调'] || "");
	Moghunter.sunrise_tone = Object(Moghunter.parameters['日出色调'] || "");
	Moghunter.day_tone = Object(Moghunter.parameters['白天色调'] || "");
	// SEASONAL TONES
	Moghunter.season_tone_enabled = String(Moghunter.parameters['启用季节色调'] || 'true');
	Moghunter.season_tone_intensity = Number(Moghunter.parameters['季节色调强度'] || 70);
	Moghunter.spring_tone_mod = Object(Moghunter.parameters['春季色调修正'] || "0,15,5,0");
	Moghunter.summer_tone_mod = Object(Moghunter.parameters['夏季色调修正'] || "15,8,-8,0");
	Moghunter.autumn_tone_mod = Object(Moghunter.parameters['秋季色调修正'] || "20,8,-15,0");
	Moghunter.winter_tone_mod = Object(Moghunter.parameters['冬季色调修正'] || "-8,-5,8,0");
	// INITIALIZATION SETTINGS
	Moghunter.initial_year = Number(Moghunter.parameters['初始年份'] || 1);
	Moghunter.initial_month = Number(Moghunter.parameters['初始月份'] || 0);
	Moghunter.initial_day = Number(Moghunter.parameters['初始日期'] || 0);
	Moghunter.initial_hour = Number(Moghunter.parameters['初始小时'] || 9);
	Moghunter.initial_minute = Number(Moghunter.parameters['初始分钟'] || 0);
	Moghunter.show_upgrade_message = String(Moghunter.parameters['显示升级消息'] || 'true');
	// WINDOWS
	Moghunter.display_pm_mode = String(Moghunter.parameters['是否使用am/pm模式'] || true);
	Moghunter.timeWindow_map = String(Moghunter.parameters['窗口是否在地图上显示'] || true);
	Moghunter.timeWindow_menu = String(Moghunter.parameters['窗口是否在菜单上显示'] || true);
	Moghunter.timeWindow_mapDefaultVisible = String(Moghunter.parameters['地图窗口默认可见性'] || false);
	Moghunter.mapWindowPositionMode = String(Moghunter.parameters['地图窗口位置模式'] || 'custom');
	Moghunter.mapWindowDisplayMode = String(Moghunter.parameters['地图窗口显示模式'] || 'simple');
    Moghunter.timeWindow_X = Number(Moghunter.parameters['平移-地图窗口 X'] || 576);
	Moghunter.timeWindow_Y = Number(Moghunter.parameters['平移-地图窗口 Y'] || 0);
    Moghunter.timeWindow_menu_X = Number(Moghunter.parameters['平移-菜单窗口 X'] || 0);
	Moghunter.timeWindow_menu_Y = Number(Moghunter.parameters['平移-菜单窗口 Y'] || 324);
	// WINDOW OPACITY
	Moghunter.mapWindowOpacity = Number(Moghunter.parameters['地图窗口默认透明度'] || 120);
	Moghunter.menuWindowOpacity = Number(Moghunter.parameters['菜单窗口默认透明度'] || 180);
	Moghunter.enableAutoFade = String(Moghunter.parameters['启用自动淡化'] || 'true');
	Moghunter.fadeOpacity = Number(Moghunter.parameters['淡化透明度'] || 60);
	Moghunter.opacityChangeSpeed = Number(Moghunter.parameters['透明度变化速度'] || 15);
	Moghunter.windowBackgroundOpacity = Number(Moghunter.parameters['窗口背景透明度'] || 100);
	Moghunter.timeWindow_clickToHide = String(Moghunter.parameters['启用点击隐藏'] || 'true');
	Moghunter.timeWindow_click_message = String(Moghunter.parameters['点击隐藏提示消息'] || 'false');

	// 夜晚照明参数
	Moghunter.nightLighting_enabled = String(Moghunter.parameters['启用夜晚照明'] || 'true');
	Moghunter.nightLighting_range = Number(Moghunter.parameters['照明范围'] || 120);
	Moghunter.nightLighting_brightness = Number(Moghunter.parameters['照明亮度'] || 0.8);
	Moghunter.nightLighting_color = String(Moghunter.parameters['照明颜色'] || '#FFFF99');
	Moghunter.nightLighting_gradient = String(Moghunter.parameters['照明渐变效果'] || 'true');
	Moghunter.nightLighting_positionMode = String(Moghunter.parameters['照明定位模式'] || 'precise');
	Moghunter.nightLighting_offsetX = Number(Moghunter.parameters['照明X偏移'] || 0);
	Moghunter.nightLighting_offsetY = Number(Moghunter.parameters['照明Y偏移'] || -12);
	Moghunter.timeWindow_displaySwitch = Number(Moghunter.parameters['时间显示状态开关'] || 1337);
	
	
//=============================================================================
// ** Game_Interpreter
//=============================================================================	

//==============================
// * PluginCommand
//==============================
var _alias_mog_timeSystem_pluginCommand = Game_Interpreter.prototype.pluginCommand
Game_Interpreter.prototype.pluginCommand = function(command, args) {
	_alias_mog_timeSystem_pluginCommand.call(this,command, args)
	if (command === "show_clock")  {$gameSystem.showTimeWindow();};
	if (command === "hide_clock")  {$gameSystem.hideTimeWindow();};
	if (command === "enable_time")  {$gameSystem._time_sys_active = true;};
	if (command === "disable_time")  {$gameSystem._time_sys_active = false;};

	// 透明度控制指令
	if (command === "set_clock_opacity") {
		var opacity = parseInt(args[0]) || 180;
		$gameSystem.setTimeWindowOpacity(opacity);
	};
	if (command === "enable_clock_fade")  {$gameSystem.setTimeWindowAutoFade(true);};
	if (command === "disable_clock_fade")  {$gameSystem.setTimeWindowAutoFade(false);};

	// 新增透明度控制指令
	if (command === "set_clock_transparent") {
		// 设置为高透明度模式
		$gameSystem.setTimeWindowOpacity(60);
	};
	if (command === "set_clock_semi_transparent") {
		// 设置为半透明模式
		$gameSystem.setTimeWindowOpacity(120);
	};
	if (command === "set_clock_opaque") {
		// 设置为不透明模式
		$gameSystem.setTimeWindowOpacity(255);
	};

	// 位置模式控制指令
	if (command === "set_position_mode") {
		// 设置位置模式，参数格式：set_position_mode center
		var mode = args[0] || 'custom';
		Moghunter.mapWindowPositionMode = mode;
		// 如果当前在地图场景，立即更新位置
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			var position = SceneManager._scene.calculateTimeWindowPosition();
			SceneManager._scene._time_status_window.x = position.x;
			SceneManager._scene._time_status_window.y = position.y;
		}
	};

	// 显示模式控制指令
	if (command === "set_display_mode") {
		// 设置显示模式，参数格式：set_display_mode full
		var mode = args[0] || 'simple';
		Moghunter.mapWindowDisplayMode = mode;
		// 如果当前在地图场景，重新创建窗口
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			SceneManager._scene.removeChild(SceneManager._scene._time_status_window);
			SceneManager._scene.createTimeStatus();
		}
	};

	// 兼容旧版本的指令
	if (command === "center_clock") {
		Moghunter.mapWindowPositionMode = 'center';
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			var position = SceneManager._scene.calculateTimeWindowPosition();
			SceneManager._scene._time_status_window.x = position.x;
			SceneManager._scene._time_status_window.y = position.y;
		}
	};
	if (command === "reset_clock_position") {
		Moghunter.mapWindowPositionMode = 'custom';
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			var position = SceneManager._scene.calculateTimeWindowPosition();
			SceneManager._scene._time_status_window.x = position.x;
			SceneManager._scene._time_status_window.y = position.y;
		}
	};

	// 快捷指令
	if (command === "set_full_display") {
		Moghunter.mapWindowDisplayMode = 'full';
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			SceneManager._scene.removeChild(SceneManager._scene._time_status_window);
			SceneManager._scene.createTimeStatus();
		}
	};
	if (command === "set_simple_display") {
		Moghunter.mapWindowDisplayMode = 'simple';
		if (SceneManager._scene instanceof Scene_Map && SceneManager._scene._time_status_window) {
			SceneManager._scene.removeChild(SceneManager._scene._time_status_window);
			SceneManager._scene.createTimeStatus();
		}
	};
	if (command === "reset_clock_opacity") {
		// 重置为默认透明度
		$gameSystem.resetTimeWindowOpacity();
	};

	// 点击隐藏功能控制指令
	if (command === "enable_click_hide") {
		Moghunter.timeWindow_clickToHide = 'true';
		MOG_TimeSystem_Log("启用时间窗口点击隐藏功能");
	};
	if (command === "disable_click_hide") {
		Moghunter.timeWindow_clickToHide = 'false';
		MOG_TimeSystem_Log("禁用时间窗口点击隐藏功能");
	};

	// 星期调试和修复指令
	if (command === "debug_day_week") {
		$gameSystem.debug_day_week_calculation();
	};
	if (command === "fix_day_week") {
		$gameSystem.fix_day_week_on_load();
	};

	// 时间窗口显示状态调试指令
	if (command === "debug_window_switch") {
		$gameSystem.debugTimeWindowSwitchSync();
	};
	if (command === "sync_window_switch") {
		$gameSystem.syncWindowStateToSwitch();
	};

	// 时间速度调试和修复指令
	if (command === "debug_time_speed") {
		$gameSystem.debugTimeSpeedSettings();
	};
	if (command === "fix_time_speed") {
		$gameSystem.fixTimeSpeedSettings();
	};

	// 夜晚照明控制指令
	if (command === "enable_night_light") {
		Moghunter.nightLighting_enabled = 'true';
		MOG_TimeSystem_Log("启用夜晚照明");
	};
	if (command === "disable_night_light") {
		Moghunter.nightLighting_enabled = 'false';
		MOG_TimeSystem_Log("禁用夜晚照明");
	};
	if (command === "refresh_night_light") {
		if (SceneManager._scene && SceneManager._scene._spriteset) {
			SceneManager._scene._spriteset.refreshNightLightSettings();
		}
		MOG_TimeSystem_Log("刷新夜晚照明设置");
	};
	if (command === "debug_night_light") {
		$gameSystem.debugNightLightSystem();
	};
	if (command === "set_light_position") {
		var mode = args[1] || 'precise';
		Moghunter.nightLighting_positionMode = mode;
		if (SceneManager._scene && SceneManager._scene._spriteset) {
			SceneManager._scene._spriteset.refreshNightLightSettings();
		}
		MOG_TimeSystem_Log("设置照明定位模式为:", mode);
	};

	// 时间比例控制指令
	if (command === "set_time_ratio") {
		var preset = args[0] || 'STANDARD';
		$gameSystem.setTimeRatioPreset(preset.toUpperCase());
	};
	if (command === "time_ratio_info") {
		var info = $gameSystem.getCurrentTimeRatioInfo();
		$gameMessage.add("当前时间比例: " + info.ratio);
		$gameMessage.add("描述: " + info.description);
	};

	// 时间系统重置指令
	if (command === "reset_time_system") {
		$gameSystem.reset_time_system_to_normal();
	};
	if (command === "emergency_time_fix") {
		$gameSystem.emergency_time_fix();
	};
	if (command === "validate_time") {
		var isValid = $gameSystem.validate_all_time_values();
		$gameMessage.add("时间验证结果: " + (isValid ? "正常" : "异常"));
	};
	if (command === "show_time_settings") {
		var info = $gameSystem.getPluginParameterTimeRatioInfo();
		$gameMessage.add("当前时间设置:");
		$gameMessage.add("预设: " + info.name);
		$gameMessage.add("比例: " + info.ratio);
	};
	if (command === "apply_plugin_time_settings") {
		$gameSystem.applyPluginParameterTimeSettings();
	};
	if (command === "test_time_speed_accuracy") {
		$gameSystem.test_time_speed_accuracy();
	};
	if (command === "test_time_progression_fix") {
		$gameSystem.test_time_progression_fix();
	};
	if (command === "fix_abnormal_time_immediately") {
		$gameSystem.fix_abnormal_time_immediately();
	};

	// 新增的参数管理指令
	if (command === "reload_tone_parameters") {
		$gameSystem.reload_tone_parameters_command();
	};
	if (command === "force_apply_current_tone") {
		$gameSystem.force_apply_current_tone_command();
	};
	if (command === "check_tone_parameters") {
		$gameSystem.check_tone_parameters_command();
	};
	if (command === "debug_tone_calculation") {
		$gameSystem.debug_tone_calculation_command();
	};
	if (command === "test_all_phase_tones") {
		$gameSystem.test_all_phase_tones_command();
	};
	if (command.startsWith("set_auto_check_interval")) {
		var interval = parseInt(command.split(" ")[1]) || 30;
		$gameSystem.set_auto_check_interval_command(interval);
	};
	if (command === "enable_auto_tone_check") {
		$gameSystem.enable_auto_tone_check_command();
	};
	if (command === "disable_auto_tone_check") {
		$gameSystem.disable_auto_tone_check_command();
	};
	if (command === "reset_tone_system") {
		$gameSystem.reset_tone_system_command();
	};
	if (command === "force_reload_from_plugin") {
		$gameSystem.force_reload_from_plugin_command();
	};
	if (command === "test_apply_tone") {
		$gameSystem.test_apply_tone_command();
	};
	if (command === "check_system_integrity") {
		$gameSystem.check_system_integrity_command();
	};

	return true;
};
	
//=============================================================================
// ** Game Map
//=============================================================================

//==============================
// * Setup
//==============================
var _alias_mog_timesys_gmap_setup = Game_Map.prototype.setup;
Game_Map.prototype.setup = function(mapId) {
    _alias_mog_timesys_gmap_setup.call(this,mapId)	
	if ($gameSystem._time_data) {this.set_time_sys_map()};
};

//==============================
// * Set Time Sys Map
//==============================
Game_Map.prototype.set_time_sys_map = function(mapId) {	
	$gameSystem._time_data[3] = true;
	$gameSystem._time_data[4] = true;
	$gameScreen._tone = $gameSystem._tone_data;
	this._timesys_tintscreen = true;
    this.notetags().forEach(function(note) {
         if (note === "<Disable Time System>" || String(Moghunter.time_active_mode) != "true") {
			 $gameSystem._time_data[3] = false};
		 if (note === "<Disable Tint Screen>" || String(Moghunter.time_tint_mode) != "true") {
			 $gameScreen.startTint([0,0,0,0], 0); $gameSystem._time_data[4] = false; this._timesys_tintscreen = false;};
	},this);
	if (this._timesys_tintscreen) {$gameSystem.time_system_clear()	};
};

//==============================
// * Notetags
//==============================
Game_Map.prototype.notetags = function() {
	return $dataMap.note.split(/[\r\n]+/);
};

//=============================================================================
// ** Game Interpreter
//=============================================================================

//==============================
// * Command223
//==============================
var _alias_mog_timesys_ginter_command223 = Game_Interpreter.prototype.command223;
Game_Interpreter.prototype.command223 = function() {
	if ($gameMap._timesys_tintscreen) {return true};
    _alias_mog_timesys_ginter_command223.call(this);
	return true;
};

//=============================================================================
// ** Game Switches
//=============================================================================

//==============================
// * OnChange
//==============================
var _alias_mog_timesys_gswtc_onChange = Game_Switches.prototype.onChange
Game_Switches.prototype.onChange = function() {
    _alias_mog_timesys_gswtc_onChange.call(this);
	if ($gameSystem._time_data) {$gameSystem.set_base_time_phase();};

	// 监听时间显示状态开关变化
	if ($gameSystem && Moghunter.timeWindow_displaySwitch) {
		$gameSystem.handleTimeDisplaySwitchChange();
	}
};

//=============================================================================
// ** Game Variables
//=============================================================================

//==============================
// * Set Value
//==============================
var _alias_mog_timesys_variables_setValue = Game_Variables.prototype.setValue
Game_Variables.prototype.setValue = function(variableId, value) {
	_alias_mog_timesys_variables_setValue.call(this,variableId, value);
    if ($gameSystem._time_data && this.is_time_variable(variableId)) {$gameSystem.refresh_time(0,variableId);$gameSystem.set_base_time_phase();};
};

//==============================
// * Is Time Variable
//==============================
Game_Variables.prototype.is_time_variable = function(variableId) {
	if (Moghunter.sec_variableId === variableId) {return true};
	if (Moghunter.min_variableId === variableId) {return true};
	if (Moghunter.hour_variableId === variableId) {return true};
	if (Moghunter.day_variableId === variableId) {return true};
	if (Moghunter.month_variableId === variableId) {return true};
	if (Moghunter.year_variableId === variableId) {return true};
	if (Moghunter.day_week_variableId === variableId) {return true};
	if (Moghunter.season_variableId === variableId) {return true};	
	return false;
};

//==============================
// * Safe Auto Apply Time Settings
//==============================
Game_System.prototype.safeAutoApplyTimeSettings = function() {
	MOG_TimeSystem_Log("=== 安全自动应用时间设置 ===");

	// 检查系统是否完全初始化
	if (!this._time_data) {
		MOG_TimeSystem_Log("时间数据未初始化，跳过自动应用");
		return false;
	}

	if (!Game_System.TIME_RATIO_PRESETS) {
		MOG_TimeSystem_Log("时间比例预设未定义，跳过自动应用");
		return false;
	}

	if (!this.autoApplyTimeSettings || typeof this.autoApplyTimeSettings !== 'function') {
		MOG_TimeSystem_Log("自动应用函数未定义，跳过自动应用");
		return false;
	}

	try {
		return this.autoApplyTimeSettings();
	} catch (error) {
		MOG_TimeSystem_Error("安全自动应用时间设置失败:", error);
		return false;
	}
};

//=============================================================================
// ** DataManager
//=============================================================================

//==============================
// * Setup New Game
//==============================
var _alias_mog_timesys_dtmag_setupNewGame =  DataManager.setupNewGame
DataManager.setupNewGame = function() {
	_alias_mog_timesys_dtmag_setupNewGame.call(this)
	$gameSystem.setup_time_system();
};

//==============================
// * Extract Save Contents (兼容性钩子)
//==============================
var _alias_mog_timesys_dtmag_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function(contents) {
	_alias_mog_timesys_dtmag_extractSaveContents.call(this, contents);

	// 延迟执行兼容性处理，确保所有数据加载完成
	setTimeout(function() {
		if ($gameSystem && $gameSystem.handle_save_compatibility) {
			$gameSystem.handle_save_compatibility();
		}

		// 强制重新计算星期，修复旧存档星期不变的问题
		if ($gameSystem && $gameSystem.fix_day_week_on_load) {
			$gameSystem.fix_day_week_on_load();
		}

		// 强制使用插件参数，覆盖存档中的旧色调数据
		if ($gameSystem && $gameSystem.force_reload_plugin_parameters_on_load) {
			$gameSystem.force_reload_plugin_parameters_on_load();
		}
	}, 100);
};

//=============================================================================
// ** Game System
//=============================================================================

//==============================
// * Setup Time System
//==============================
Game_System.prototype.setup_time_system = function() {
    this._stop_time_message = false;
    this._stop_time_interpreter = false;
	// 地图窗口可见性根据插件参数设置
	this._time_window_visible = (String(Moghunter.timeWindow_mapDefaultVisible) === "true");
	this._time_sys_active = true;
	if (String(Moghunter.time_stop_message) === "true") {this._stop_time_message = true};
	if (String(Moghunter.time_stop_interpreter) === "true") {this._stop_time_interpreter = true};
	this._old_play_time = this.playtime();
	this._refresh_window_time = false;

	// 初始化时间显示状态开关
	this.initializeTimeDisplaySwitch();
	this._time_data = [0,0,-1,true,true];
	// 不直接使用Moghunter.time_speed，而是通过autoApplyTimeSettings自动应用
	this._time_data[0] = 120 * 2; // 临时默认值，将被autoApplyTimeSettings覆盖
	this._time_data[5] = Math.min(Math.max(Moghunter.day_phase_trspd,10),999);
	// 设置版本标识
	this._time_system_version = this.get_current_time_system_version();
	this.setup_name_tm();
	this.setup_tone_tm();
	this.setup_max_tm();
    this.setup_variable_tm();
	this.setup_switch_tm();

	// 延迟自动应用插件参数的时间流速设置，确保系统完全初始化
	var self = this;
	setTimeout(function() {
		if (self.safeAutoApplyTimeSettings) {
			self.safeAutoApplyTimeSettings();
		}
	}, 100);

    this.time_system_clear();
};

//==============================
// * Setup Name TM
//==============================
Game_System.prototype.setup_name_tm = function() {
	this._day_week_names = Moghunter.day_week_names;
	this._season_names = Moghunter.season_names;
	this._month_names = Moghunter.month_names;
};

//==============================
// * Setup Tone TM
//==============================
Game_System.prototype.setup_tone_tm = function() {
	this._tone_data = [0,0,0,0];
	this._day_phase_tone = [[],[],[],[],[],[]];
	this.set_time_var(this._day_phase_tone[0],Moghunter.sunset_tone,1);
	this.set_time_var(this._day_phase_tone[1],Moghunter.day_tone,1);
	this.set_time_var(this._day_phase_tone[2],Moghunter.dusk_tone,1);
	this.set_time_var(this._day_phase_tone[3],Moghunter.night_tone,1);
	this.set_time_var(this._day_phase_tone[4],Moghunter.dawn_tone,1);
	this.set_time_var(this._day_phase_tone[5],Moghunter.sunrise_tone,1);
	// 初始化季节色调系统
	this.setup_seasonal_tone();
};

//==============================
// * Setup Seasonal Tone
//==============================
Game_System.prototype.setup_seasonal_tone = function() {
	// 读取插件参数
	this._season_tone_enabled = (Moghunter.season_tone_enabled === 'true');
	this._season_tone_intensity = Number(Moghunter.season_tone_intensity || 70) / 100;

	// 初始化季节色调修正数组
	this._season_tone_modifier = [[],[],[],[]];

	// 使用set_time_var读取参数（先初始化空数组）
	this.set_time_var(this._season_tone_modifier[0], Moghunter.spring_tone_mod, 1);
	this.set_time_var(this._season_tone_modifier[1], Moghunter.summer_tone_mod, 1);
	this.set_time_var(this._season_tone_modifier[2], Moghunter.autumn_tone_mod, 1);
	this.set_time_var(this._season_tone_modifier[3], Moghunter.winter_tone_mod, 1);

	// 设置默认值（防止参数读取失败或为空）
	if (!this._season_tone_modifier[0] || this._season_tone_modifier[0].length === 0) {
		this._season_tone_modifier[0] = [0, 15, 5, 0];
	}
	if (!this._season_tone_modifier[1] || this._season_tone_modifier[1].length === 0) {
		this._season_tone_modifier[1] = [15, 8, -8, 0];
	}
	if (!this._season_tone_modifier[2] || this._season_tone_modifier[2].length === 0) {
		this._season_tone_modifier[2] = [20, 8, -15, 0];
	}
	if (!this._season_tone_modifier[3] || this._season_tone_modifier[3].length === 0) {
		this._season_tone_modifier[3] = [-8, -5, 8, 0];
	}
};

//==============================
// * Setup Max TM
//==============================
Game_System.prototype.setup_max_tm = function() {
	this._min_max = Math.min(Math.max(Moghunter.min_max,1),999);
	this._hour_max = Math.min(Math.max(Moghunter.hour_max,1),999);
	this._day_max  = Math.min(Math.max(Moghunter.day_max + 1,1),999);
	this._day_week_max = Math.min(Math.max(Moghunter.day_week_max,1),999);
	this._month_max =  Math.min(Math.max(Moghunter.month_max,1),999);
	this._season_max = Math.min(Math.max(Moghunter.season_max,1),999);
	this._season_interval = [0, Math.min(Math.max(Moghunter.season_interval,1),999)];
	this._total_days_week = 0;
};

//==============================
// * Setup Variable TM
//==============================
Game_System.prototype.setup_variable_tm = function() {
	this._sec_variableId = Moghunter.sec_variableId;
	this._min_variableId = Moghunter.min_variableId;
	this._hour_variableId = Moghunter.hour_variableId;
	this._day_variableId = Moghunter.day_variableId;
	this._month_variableId = Moghunter.month_variableId;
	this._year_variableId = Moghunter.year_variableId;
	this._day_week_variableId = Moghunter.day_week_variableId;
	this._season_variableId = Moghunter.season_variableId;	
    $gameVariables._data[this._sec_variableId] = 0;
	$gameVariables._data[this._min_variableId] = Math.min(Math.max(Moghunter.start_minute,0),this.max_time(this._min_variableId) - 1);
	$gameVariables._data[this._hour_variableId] = Math.min(Math.max(Moghunter.start_hour,0),this.max_time(this._hour_variableId) - 1);
	$gameVariables._data[this._day_variableId] = Math.min(Math.max(Moghunter.start_day,1),this.max_time(this._day_variableId) - 1);
	$gameVariables._data[this._month_variableId] = Math.min(Math.max(Moghunter.start_month - 1,0),this.max_time(this._month_variableId) - 1);
	$gameVariables._data[this._year_variableId] = Math.min(Math.max(Moghunter.start_year,0),9999);
	$gameVariables._data[this._day_week_variableId] = Math.min(Math.max((Moghunter.start_day_week || 1) - 1,0),this.max_time(this._day_week_variableId) - 1);
	$gameVariables._data[this._season_variableId] = Math.min(Math.max(Moghunter.start_season - 1,0),this.max_time(this._season_variableId) - 1);
};

//==============================
// * Setup Switch TM
//==============================
Game_System.prototype.setup_switch_tm = function() {
	this._dawn_switchId = Moghunter.dawn_switchId;
	this._sunrise_switchId = Moghunter.sunrise_switchId;	
	this._day_switchId = Moghunter.day_switchId;
	this._sunset_switchId = Moghunter.sunset_switchId;
	this._dusk_switchId = Moghunter.dusk_switchId;
	this._night_switchId = Moghunter.night_switchId;
	this._day_phase_switchId = Moghunter.day_phase_switchId;
	this._night_phase_switchId = Moghunter.night_phase_switchId;
	this._day_phase_switches = [this._dawn_switchId,this._sunrise_switchId,this._day_switchId,
	this._sunset_switchId,this._dusk_switchId,this._night_switchId,this._day_phase_switchId,
	this._night_phase_switchId];
	this._day_week_switches = Moghunter.day_week_switches;
	this._month_switches = Moghunter.month_switches;
	this._season_switches = Moghunter.season_switches;
	for (var i = 0; i < this._day_phase_switches.length; i++) {
		 $gameSwitches._data[Number(this._day_phase_switches[i])] = false;
	};	
	for (var i = 0; i < this._day_week_switches.length; i++) {
		 $gameSwitches._data[Number(this._day_week_switches[i])] = false;
	};	
	for (var i = 0; i < this._month_switches.length; i++) {
		 $gameSwitches._data[this._month_switches[i]] = false;
	};		
	for (var i = 0; i < this._season_switches.length; i++) {
		 $gameSwitches._data[this._season_switches[i]] = false;
	};	
};

//==============================
// * Set Time Var
//==============================
Game_System.prototype.set_time_var = function(object,value,type) {
	var s = value.split(',');
	//var s = value;
	if (type === 0){
		for (var i = 0; i < s.length; i++) {object.push(String(s[i]));	};
	}
    else {
	    for (var i = 0; i < s.length; i++) {object.push(Number(s[i]));	};
   };
};

//==============================
// * Set Base Time 
//==============================
Game_System.prototype.set_base_time_phase = function() {
	this.set_day_phase();
	this.set_day_week();
	this.refresh_season();	
};

//==============================
// * Time System Clear
//==============================
Game_System.prototype.time_system_clear = function() {
	this.set_base_time_phase();
    var preTone = $gameScreen._tone
	if (this.allow_tint_screen()) {
		$gameScreen._tone = this.set_tint_phase();
		$gameScreen.startTint(this.set_tint_phase(),1);
	};
	this._refresh_window_time = true;
};

//==============================
// * Restore Tone
//==============================
Game_System.prototype.restore_tone = function() {
	this.set_base_time_phase();
    $gameScreen._tone = this._tone_data;
	$gameScreen.startTint(this._tone_data, 1);
	$gameMap.requestRefresh(); 
};

//==============================
// * Record Tone
//==============================
Game_System.prototype.record_tone = function() {
    this._tone_data = $gameScreen._tone;
};

//==============================
// * Time System
//==============================
Game_System.prototype.time_system = function(value) {
   this._time_data[3] = value;
};

//==============================
// * Tint Screen
//==============================
Game_System.prototype.tint_screen = function(value) {
   this._time_data[4] = value;
};

//==============================
// * Set Time Speed
//==============================
Game_System.prototype.set_time_speed = function(value) {
	this._time_data[0] = Math.min(Math.max(value,1),3000);
	this._time_data[0] *= 2;
};

//==============================
// * Set Minute
//==============================
Game_System.prototype.set_minute = function(value) {
   var value_real = Math.min(Math.max(value,0),this.max_time(this._min_variableId) - 1);
   $gameVariables._data[this._min_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Set Hour
//==============================
Game_System.prototype.set_hour = function(value) {
   var value_real = Math.min(Math.max(value,0),this.max_time(this._hour_variableId) - 1);
   $gameVariables._data[this._hour_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Set Day
//==============================
Game_System.prototype.set_day = function(value) {
   var value_real = Math.min(Math.max(value,0),this.max_time(this._day_variableId) - 1);
   $gameVariables._data[this._day_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Set Month
//==============================
Game_System.prototype.set_month = function(value) {
   var value_real = Math.min(Math.max(value - 1,0),this.max_time(this._month_variableId) - 1);
   $gameVariables._data[this._month_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Set Year
//==============================
Game_System.prototype.set_year = function(value) {
   var value_real = Math.min(Math.max(value - 1,0),this.max_time(this._year_variableId));
   $gameVariables._data[this._year_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Set Season
//==============================
Game_System.prototype.set_season = function(value) {
   var value_real = Math.min(Math.max(value - 1,0),this.max_time(this._season_variableId));
   $gameVariables._data[this._season_variableId] = value_real;
   this.time_system_clear();
};

//==============================
// * Add Minute
//==============================
Game_System.prototype.add_minute = function(value) {
   if (value <= 0) {return};
   $gameVariables._data[this._min_variableId] += value;
   if ($gameVariables._data[this._min_variableId]  >= this.max_time(this._min_variableId)) {this.refresh_time(1,this._minute_variableId)};
   this.check_max_time(this._min_variableId);   
   this.time_system_clear();
};

//==============================
// * Add Hour
//==============================
Game_System.prototype.add_hour = function(value) {
   if (value <= 0) {return};
   $gameVariables._data[this._hour_variableId] += value;
   if ($gameVariables._data[this._hour_variableId]  >= this.max_time(this._hour_variableId)) {this.refresh_time(1,this._hour_variableId)};
   this.check_max_time(this._hour_variableId);   
   this.time_system_clear();
};

//==============================
// * Add Day
//==============================
Game_System.prototype.add_day = function(value) {
   if (value <= 0) {return};
   $gameVariables._data[this._day_variableId] += value;
   if ($gameVariables._data[this._day_variableId]  >= this.max_time(this._day_variableId)) {this.refresh_time(1,this._day_variableId);};
   this.check_max_time(this._day_variableId);   
   this.time_system_clear();
};

//==============================
// * Add Month
//==============================
Game_System.prototype.add_month = function(value) {
	if (value <= 0) {return};
    $gameVariables._data[this._month_variableId] += value;
    for (var i = 0; i < value; i++) {this.set_season_par()}
    if ($gameVariables._data[this._month_variableId]  >= this.max_time(this._month_variableId)) {this.refresh_time(1,this._month_variableId)};
    this.check_max_time(this._month_variableId);   
    this.time_system_clear();
};

//==============================
// * Add Year
//==============================
Game_System.prototype.add_year = function(value) {
   $gameVariables._data[this._year_variableId] += value;
   this.check_max_time(this._year_variableId);   
   this.time_system_clear();
};

//==============================
// * Add Season
//==============================
Game_System.prototype.add_season = function(value) {
   $gameVariables._data[this._season_variableId] += value;
   if ($gameVariables._data[this._season_variableId]  >= this.max_time(this._season_variableId)) {this.refresh_time(1,this._season_variableId)};
   this.check_max_time(this._season_variableId);   
   this.time_system_clear();
};

//==============================
// * sec
//==============================
Game_System.prototype.second = function() {
    var rawValue = $gameVariables._data[this._sec_variableId];
    var value = Math.floor(rawValue / 100);

    // 严格验证秒值范围
    if (value >= 60) {
        MOG_TimeSystem_Warn("⚠️ 检测到异常秒值:", value, "原始值:", rawValue);
        // 自动修正：将超出的秒转换为分钟
        var extraMinutes = Math.floor(value / 60);
        var correctedSeconds = value % 60;

        // 更新秒值（需要乘以100因为原始逻辑）
        $gameVariables._data[this._sec_variableId] = correctedSeconds * 100;

        // 增加相应的分钟数
        if (extraMinutes > 0) {
            $gameVariables._data[this._min_variableId] += extraMinutes;
            MOG_TimeSystem_Log("自动增加分钟数:", extraMinutes);
        }

        return correctedSeconds;
    }

    // 确保值不为负数
    if (value < 0) {
        MOG_TimeSystem_Warn("⚠️ 检测到负数秒值:", value, "自动修正为: 0");
        $gameVariables._data[this._sec_variableId] = 0;
        return 0;
    }

    return value;
};

//==============================
// * min (自动修复版本)
//==============================
Game_System.prototype.minute = function() {
    var value = $gameVariables._data[this._min_variableId];

    // 静默自动修复：如果分钟值异常大，立即修正
    if (value >= 60) {
        var extraHours = Math.floor(value / 60);
        var correctedMinutes = value % 60;

        // 立即修正分钟值
        $gameVariables._data[this._min_variableId] = correctedMinutes;

        // 增加相应的小时数
        if (extraHours > 0) {
            var currentHour = $gameVariables._data[this._hour_variableId] || 0;
            $gameVariables._data[this._hour_variableId] = currentHour + extraHours;

            // 检查小时是否也需要修正
            if ($gameVariables._data[this._hour_variableId] >= 24) {
                var extraDays = Math.floor($gameVariables._data[this._hour_variableId] / 24);
                $gameVariables._data[this._hour_variableId] = $gameVariables._data[this._hour_variableId] % 24;
                var currentDay = $gameVariables._data[this._day_variableId] || 1;
                $gameVariables._data[this._day_variableId] = currentDay + extraDays;
            }
        }

        // 刷新时间显示
        this._refresh_window_time = true;

        return correctedMinutes;
    }

    // 基本的安全检查
    if (value < 0) {
        $gameVariables._data[this._min_variableId] = 0;
        return 0;
    }

    return value;
};

//==============================
// * hour (自动修复版本)
//==============================
Game_System.prototype.hour = function() {
    var value = $gameVariables._data[this._hour_variableId];

    // 静默自动修复：如果小时值异常大，立即修正
    if (value >= 24) {
        var extraDays = Math.floor(value / 24);
        var correctedHours = value % 24;

        // 立即修正小时值
        $gameVariables._data[this._hour_variableId] = correctedHours;

        // 增加相应的天数
        if (extraDays > 0) {
            var currentDay = $gameVariables._data[this._day_variableId] || 1;
            $gameVariables._data[this._day_variableId] = currentDay + extraDays;
        }

        // 刷新时间显示
        this._refresh_window_time = true;

        return correctedHours;
    }

    // 基本的安全检查
    if (value < 0) {
        $gameVariables._data[this._hour_variableId] = 0;
        return 0;
    }

    return value;
};

//==============================
// * hour PM
//==============================
Game_System.prototype.hour_pm = function() {
	var hour = this.hour();

	// 12小时制转换
	if (hour === 0) {
		return 12; // 0点显示为12AM
	} else if (hour <= 12) {
		return hour; // 1-12点保持不变
	} else {
		return hour - 12; // 13-23点转换为1-11点
	}
};

//==============================
// * Format Time String (24小时制)
//==============================
Game_System.prototype.formatTime24 = function() {
	var hour = String(this.hour()).padZero(2);
	var minute = String(this.minute()).padZero(2);
	return hour + ":" + minute;
};

//==============================
// * Format Time String (12小时制)
//==============================
Game_System.prototype.formatTime12 = function() {
	var hour = String(this.hour_pm()).padZero(2);
	var minute = String(this.minute()).padZero(2);
	var apm = this.hour() >= 12 ? " PM" : " AM";
	return hour + ":" + minute + apm;
};

//==============================
// * Format Time String (通用)
//==============================
Game_System.prototype.formatTimeString = function(use12Hour) {
	if (use12Hour) {
		return this.formatTime12();
	} else {
		return this.formatTime24();
	}
};

//==============================
// * Day
//==============================
Game_System.prototype.day = function() {
    return $gameVariables._data[this._day_variableId];
};

//==============================
// * Month
//==============================
Game_System.prototype.month = function() {
    return $gameVariables._data[this._month_variableId] + 1;
};

//==============================
// * Year
//==============================
Game_System.prototype.year = function() {
    return $gameVariables._data[this._year_variableId];
};

//==============================
// * Season
//==============================
Game_System.prototype.season = function() {
	return $gameVariables._data[this._season_variableId] + 1;
};

//==============================
// * Set Season
//==============================
Game_System.prototype.set_season_par = function() {	
	this._season_interval[0] += 1
	if (this._season_interval[0] < 0) {this._season_interval[0] = 0};
	if (this._season_interval[0] >= this._season_interval[1]) {
		this._season_interval[0] = 0;
     	$gameVariables._data[this._season_variableId] += 1;
		if ($gameVariables._data[this._season_variableId] >= this.max_time(this._season_variableId)) {
			$gameVariables._data[this._season_variableId] = 0			
		};
   };
   this.refresh_season();
};

//==============================
// * Refresh Season
//==============================
Game_System.prototype.refresh_season = function() {
	// 安全检查：确保开关数组存在
	if (!this._season_switches || !Array.isArray(this._season_switches) ||
		!this._month_switches || !Array.isArray(this._month_switches)) {
		MOG_TimeSystem_Log("运行时检测：季节/月份开关数据缺失，正在修复...");
		this.emergency_fix_switch_data();
	}

	// 安全执行季节开关操作
	if (this._season_switches && Array.isArray(this._season_switches)) {
		for (var i = 0; i < this._season_switches.length; i++) {
			$gameSwitches._data[Number(this._season_switches[i])] = false;
		}
		var season_index = $gameVariables._data[this._season_variableId];
		if (season_index >= 0 && season_index < this._season_switches.length) {
			$gameSwitches._data[Number(this._season_switches[season_index])] = true;
		}
	}

	// 安全执行月份开关操作
	if (this._month_switches && Array.isArray(this._month_switches)) {
		for (var i = 0; i < this._month_switches.length; i++) {
			$gameSwitches._data[Number(this._month_switches[i])] = false;
		}
		var month_index = $gameVariables._data[this._month_variableId];
		if (month_index >= 0 && month_index < this._month_switches.length) {
			$gameSwitches._data[Number(this._month_switches[month_index])] = true;
		}
	}

	$gameMap.requestRefresh();
};

//==============================
// * Total Days
//==============================
Game_System.prototype.total_days = function() {
	// 获取当前时间变量，添加安全检查
	var current_year = $gameVariables._data[this._year_variableId] || 1;
	var current_month = $gameVariables._data[this._month_variableId] || 0;
	var current_day = $gameVariables._data[this._day_variableId] || 1;

	// 获取时间系统配置
	var days_per_month = this.max_time(this._day_variableId) || 30;
	var months_per_year = this.max_time(this._month_variableId) || 12;

	// 重新计算总天数，确保准确性
	var total_days = 0;

	// 年份贡献的天数 (从第1年开始计算)
	if (current_year > 1) {
		total_days += (current_year - 1) * days_per_month * months_per_year;
	}

	// 月份贡献的天数 (月份从0开始)
	total_days += current_month * days_per_month;

	// 当前日期 (日期从1开始，但计算总天数时需要减1)
	total_days += (current_day - 1);

	// 更新内部变量
	this._total_days_week = total_days;

	// 调试信息
	if (this._debug_total_days) {
		MOG_TimeSystem_Log("总天数计算 - 年:", current_year, "月:", current_month, "日:", current_day);
		MOG_TimeSystem_Log("配置 - 每月天数:", days_per_month, "每年月数:", months_per_year);
		MOG_TimeSystem_Log("计算结果 - 总天数:", total_days);
	}

    return this._total_days_week;
};

//==============================
// * Set Day Week
//==============================
Game_System.prototype.set_day_week = function() {
	// 重新计算总天数，确保准确性
	this.total_days();

	// 获取星期周期长度
	var week_cycle = this.max_time(this._day_week_variableId) || 7;

	// 计算当前星期 (使用模运算确保在有效范围内)
	var current_week = this._total_days_week % week_cycle;

	// 确保星期值在有效范围内
	if (current_week < 0) {
		current_week = 0;
	} else if (current_week >= week_cycle) {
		current_week = week_cycle - 1;
	}

	// 更新星期变量
	$gameVariables._data[this._day_week_variableId] = current_week;

	MOG_TimeSystem_Log("星期计算 - 总天数:", this._total_days_week, "星期周期:", week_cycle, "当前星期:", current_week);

	// 安全检查：确保开关数组存在
	if (!this._day_week_switches || !Array.isArray(this._day_week_switches)) {
		MOG_TimeSystem_Log("运行时检测：星期开关数据缺失，正在修复...");
		this.emergency_fix_switch_data();
	}

	// 安全执行开关操作
	if (this._day_week_switches && Array.isArray(this._day_week_switches)) {
		for (var i = 0; i < this._day_week_switches.length; i++) {
			$gameSwitches._data[Number(this._day_week_switches[i])] = false;
		}
		var switch_index = $gameVariables._data[this._day_week_variableId];
		if (switch_index >= 0 && switch_index < this._day_week_switches.length) {
			$gameSwitches._data[Number(this._day_week_switches[switch_index])] = true;
		}
	}

	$gameMap.requestRefresh();
};

//==============================
// * Day Week
//==============================
Game_System.prototype.day_week = function() {
	// 安全检查：确保变量ID存在且有效
	if (this._day_week_variableId === undefined || !$gameVariables || !$gameVariables._data) {
		MOG_TimeSystem_Log("运行时检测：星期变量数据缺失，返回默认值");
		MOG_TimeSystem_Log("调试信息 - 变量ID:", this._day_week_variableId, "游戏变量系统:", !!$gameVariables);
		return 1; // 默认返回星期一
	}

	var week_value = $gameVariables._data[this._day_week_variableId];
	if (week_value === undefined || isNaN(week_value)) {
		MOG_TimeSystem_Log("运行时检测：星期变量值无效，返回默认值");
		MOG_TimeSystem_Log("调试信息 - 变量ID:", this._day_week_variableId, "变量值:", week_value);

		// 尝试修复：设置为默认值
		$gameVariables._data[this._day_week_variableId] = 0; // 0 = 周日
		MOG_TimeSystem_Log("已修复星期变量为默认值 0 (周日)");
		return 1; // 返回1表示周一（0+1）
	}

	return week_value + 1;
};

//==============================
// * Day Week Name
//==============================
Game_System.prototype.day_week_name = function() {
	// 安全检查：确保星期名称数组存在
	if (!this._day_week_names || !Array.isArray(this._day_week_names)) {
		MOG_TimeSystem_Log("运行时检测：星期名称数据缺失，正在修复...");
		this.emergency_fix_name_data();
	}

	var week_index = this.day_week() - 1;

	// 安全检查：确保索引有效
	if (week_index >= 0 && week_index < this._day_week_names.length && this._day_week_names[week_index]) {
		return String(this._day_week_names[week_index]);
	} else {
		MOG_TimeSystem_Log("运行时检测：星期索引无效，使用默认名称");
		return "Day Week " + String(this.day_week());
	}
};

//==============================
// * Season Name
//==============================
Game_System.prototype.season_name = function() {
	if (this._season_names[this.season() - 1]) {
	return String(this._season_names[this.season() - 1])}
	else  {return "Season " + String(this.season())};
};

//==============================
// * Month Name
//==============================
Game_System.prototype.month_name = function() {
	if (this._month_names[this.month() - 1]) {
	return String(this._month_names[this.month() - 1])}
	else  {return "Month " + String(this.month()) };
};

//==============================
// * Time Speed
//==============================
Game_System.prototype.time_speed = function() {
    return this._time_data[0];
};

//==============================
// * Day Phase
//==============================
Game_System.prototype.day_phase = function() {
    return this._time_data[1];
};

//==============================
// * Day Phase Old
//==============================
Game_System.prototype.day_phase_old = function() {
    return this._time_data[2];
};

//==============================
// * Time Active
//==============================
Game_System.prototype.time_active = function() {
    return this._time_data[3];
};

//==============================
// * Tint Screen Active
//==============================
Game_System.prototype.tint_screen_active = function() {
    return this._time_data[4];
};

//==============================
// * Day Phase Transition Speed
//==============================
Game_System.prototype.day_phase_transition_speed = function() {
	return this._time_data[5];
};

//==============================
// * Update Seconds
//==============================
Game_System.prototype.update_seconds = function() {
	$gameVariables._data[this._sec_variableId] += this.time_speed();
	if ($gameVariables._data[this._sec_variableId]  >= this.max_time(this._sec_variableId)) {this.refresh_time(1,this._min_variableId)};
    this.check_max_time(this._sec_variableId);
};

//==============================
// * Refresh Time (修复版本)
//==============================
Game_System.prototype.refresh_time = function(value,parameter) {
	$gameVariables._data[parameter] += value;

	// 处理时间进位 - 关键修复：正确重置当前时间单位
	if ($gameVariables._data[parameter] >= this.max_time(parameter)) {
		var overflow = Math.floor($gameVariables._data[parameter] / this.max_time(parameter));

		// 重置当前时间单位为余数 - 这是关键修复
		$gameVariables._data[parameter] = $gameVariables._data[parameter] % this.max_time(parameter);

		switch (parameter) {
		case this._sec_variableId: // 秒进位到分钟
			this.refresh_time(overflow, this._min_variableId);
			break;
		case this._min_variableId: // 分钟进位到小时
			this.refresh_time(overflow, this._hour_variableId);
			$gameMap.requestRefresh();
			break;
		case this._hour_variableId: // 小时进位到天
			this.refresh_time(overflow, this._day_variableId);
			this.set_day_week();
			$gameMap.requestRefresh();
			break;
		case this._day_variableId: // 天进位到月
			this.refresh_time(overflow, this._month_variableId);
			this.set_season_par();
            $gameMap.requestRefresh();
			break;
		case this._month_variableId: // 月进位到年
			this.refresh_time(overflow, this._year_variableId);
            $gameMap.requestRefresh();
			break;
		}
	}

    this.check_max_time(parameter);
};

//==============================
// * Check Max Time
//==============================
Game_System.prototype.check_max_time = function(parameter) {
	if ($gameVariables._data[parameter] >= this.max_time(parameter) || $gameVariables._data[parameter] < 0) {
		if (this._hour_variableId === parameter || this._month_variableId === parameter) {
			var dif = $gameVariables._data[parameter] - this.max_time(parameter)
		    $gameVariables._data[parameter] = dif - 1;
		} else if (this._day_variableId === parameter) {
			var dif = $gameVariables._data[parameter] - this.max_time(parameter)
		    $gameVariables._data[parameter] = dif;
			if ($gameVariables._data[parameter] <= 0) {$gameVariables._data[parameter] = 1};
		} else {
	    	$gameVariables._data[parameter] = 0;
		};
        if ($gameVariables._data[parameter]  < 0) {$gameVariables._data[parameter] = 0};
		this.set_day_phase();
		this._refresh_window_time = true;
	};
};
  
//==============================
// * MaxTime (修复版本)
//==============================
Game_System.prototype.max_time = function(parameter) {
	switch (parameter) {
		case this._sec_variableId: // 秒 - 强制使用60进制
			return 60;
		case this._min_variableId: // 分钟 - 强制使用60进制
			return 60; // 修复：强制分钟最大值为60，不使用插件参数
		case this._hour_variableId: // 小时 - 强制使用24小时制
			return 24; // 修复：强制小时最大值为24，不使用插件参数
		case this._day_variableId: // 日
			return this._day_max;
		case this._month_variableId: // 月
			return this._month_max;
		case this._year_variableId: // 年
			return 9999;
		case this._season_variableId: // 季节
			return this._season_max;
		case this._day_week_variableId: // 星期
			return this._day_week_max;
		default:
			return 1;
	}
};

//==============================
// * Day Phase Effect
//==============================
Game_System.prototype.day_phase_effect = function() {
	this._time_data[2] = this._time_data[1];	
    this.set_switch_phase();
	if (this.allow_tint_screen()) {$gameScreen.startTint(this.set_tint_phase(), this.day_phase_transition_speed());};
	$gameMap.requestRefresh();
};

//==============================
// * Set Tint Phase
//==============================
Game_System.prototype.set_tint_phase = function() {
	try {
		// 确保基础数据存在
		if (!this._day_phase_tone || !this._day_phase_tone[this.day_phase()]) {
			MOG_TimeSystem_Warn("基础色调数据缺失，使用默认值");
			return [0, 0, 0, 0];
		}

		// 获取基础色调
		var base_r = Number(this._day_phase_tone[this.day_phase()][0]) || 0;
		var base_g = Number(this._day_phase_tone[this.day_phase()][1]) || 0;
		var base_b = Number(this._day_phase_tone[this.day_phase()][2]) || 0;
		var base_a = Number(this._day_phase_tone[this.day_phase()][3]) || 0;

		// 安全应用季节色调
		if (this._season_tone_enabled) {
			var seasonal_data = this.get_safe_seasonal_tone_data();
			var season_index = this.season() - 1;

			if (season_index >= 0 && season_index < 4 && seasonal_data[season_index]) {
				var season_mod = seasonal_data[season_index];
				var intensity = this._season_tone_intensity || 0.7;

				base_r += Math.round((season_mod[0] || 0) * intensity);
				base_g += Math.round((season_mod[1] || 0) * intensity);
				base_b += Math.round((season_mod[2] || 0) * intensity);
				base_a += Math.round((season_mod[3] || 0) * intensity);

				// 范围限制
				base_r = Math.max(-255, Math.min(255, base_r));
				base_g = Math.max(-255, Math.min(255, base_g));
				base_b = Math.max(-255, Math.min(255, base_b));
				base_a = Math.max(-255, Math.min(255, base_a));
			}
		}

		return [base_r, base_g, base_b, base_a];

	} catch (error) {
		MOG_TimeSystem_Error("色调计算出错:", error);
		return [0, 0, 0, 0];
	}
};

//==============================
// * Get Safe Seasonal Tone Data
//==============================
Game_System.prototype.get_safe_seasonal_tone_data = function() {
	// 第一层检查：数据是否存在
	if (!this._season_tone_modifier) {
		MOG_TimeSystem_Log("运行时检测：季节色调数据缺失，正在修复...");
		this.emergency_fix_seasonal_tone();
	}

	// 第二层检查：数据结构是否正确
	if (!Array.isArray(this._season_tone_modifier) || this._season_tone_modifier.length !== 4) {
		MOG_TimeSystem_Log("运行时检测：季节色调数据结构异常，正在重建...");
		this.emergency_fix_seasonal_tone();
	}

	// 第三层检查：子数组是否存在
	for (var i = 0; i < 4; i++) {
		if (!Array.isArray(this._season_tone_modifier[i])) {
			MOG_TimeSystem_Log("运行时检测：季节色调子数据异常，正在修复...");
			this.emergency_fix_seasonal_tone();
			break;
		}
	}

	return this._season_tone_modifier;
};

//==============================
// * Emergency Fix Seasonal Tone
//==============================
Game_System.prototype.emergency_fix_seasonal_tone = function() {
	MOG_TimeSystem_Log("执行紧急修复：重新初始化季节色调数据");

	try {
		this.setup_seasonal_tone();
		MOG_TimeSystem_Log("✅ 紧急修复完成");
	} catch (error) {
		MOG_TimeSystem_Error("❌ 紧急修复失败:", error);
		// 使用最基础的默认值
		this._season_tone_enabled = true;
		this._season_tone_intensity = 0.7;
		this._season_tone_modifier = [
			[0, 15, 5, 0],   // 春季
			[15, 8, -8, 0],  // 夏季
			[20, 8, -15, 0], // 秋季
			[-8, -5, 8, 0]   // 冬季
		];
	}
};

//==============================
// * Emergency Fix Switch Data
//==============================
Game_System.prototype.emergency_fix_switch_data = function() {
	MOG_TimeSystem_Log("执行紧急修复：重新初始化开关数据");

	try {
		// 重新初始化开关数组
		this.setup_switch_tm();
		MOG_TimeSystem_Log("✅ 开关数据紧急修复完成");
	} catch (error) {
		MOG_TimeSystem_Error("❌ 开关数据紧急修复失败:", error);
		// 使用最基础的默认值
		this._day_week_switches = ["1317","1311","1312","1313","1314","1315","1316"];
		this._month_switches = ["1319","1320","1321","1322","1323","1324","1325","1326","1327","1328","1329","1330"];
		this._season_switches = ["1332","1333","1334","1335"];
		this._day_phase_switches = [1302,1303,1304,1305,1306,1307,1308,1309];
	}
};

//==============================
// * Emergency Fix Name Data
//==============================
Game_System.prototype.emergency_fix_name_data = function() {
	MOG_TimeSystem_Log("执行紧急修复：重新初始化名称数据");

	try {
		// 重新初始化名称数组
		this.setup_name_tm();
		MOG_TimeSystem_Log("✅ 名称数据紧急修复完成");
	} catch (error) {
		MOG_TimeSystem_Error("❌ 名称数据紧急修复失败:", error);
		// 使用最基础的默认值
		this._day_week_names = ["周日","周一","周二","周三","周四","周五","周六"];
		this._season_names = ["春","夏","秋","冬"];
		this._month_names = ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"];
	}
};

//==============================
// * Enable Seasonal Tone
//==============================
Game_System.prototype.enable_seasonal_tone = function(enabled) {
	this._season_tone_enabled = enabled;
	this.time_system_clear(); // 刷新色调
};

//==============================
// * Set Seasonal Tone Intensity
//==============================
Game_System.prototype.set_seasonal_tone_intensity = function(intensity) {
	this._season_tone_intensity = Math.max(0, Math.min(1, intensity / 100));
	this.time_system_clear(); // 刷新色调
};

//==============================
// * Set Seasonal Tone Modifier
//==============================
Game_System.prototype.set_seasonal_tone_modifier = function(season, r, g, b, a) {
	if (season >= 1 && season <= 4) {
		var index = season - 1;
		if (!this._season_tone_modifier[index]) {
			this._season_tone_modifier[index] = [0, 0, 0, 0];
		}
		this._season_tone_modifier[index][0] = r || 0;
		this._season_tone_modifier[index][1] = g || 0;
		this._season_tone_modifier[index][2] = b || 0;
		this._season_tone_modifier[index][3] = a || 0;
		this.time_system_clear(); // 刷新色调
	}
};

//==============================
// * Get Current Seasonal Tone
//==============================
Game_System.prototype.get_current_seasonal_tone = function() {
	if (!this._season_tone_enabled || !this._season_tone_modifier) {
		return [0, 0, 0, 0];
	}

	var season_index = this.season() - 1;
	if (season_index >= 0 && season_index < 4 && this._season_tone_modifier[season_index]) {
		var mod = this._season_tone_modifier[season_index];
		var intensity = this._season_tone_intensity;
		return [
			Math.round(mod[0] * intensity),
			Math.round(mod[1] * intensity),
			Math.round(mod[2] * intensity),
			Math.round(mod[3] * intensity)
		];
	}

	return [0, 0, 0, 0];
};

//==============================
// * Debug Seasonal Tone
//==============================
Game_System.prototype.debug_seasonal_tone = function() {
	MOG_TimeSystem_Log("=== 季节色调调试信息 ===");
	MOG_TimeSystem_Log("当前季节:", this.season_name());
	MOG_TimeSystem_Log("季节色调启用:", this._season_tone_enabled);
	MOG_TimeSystem_Log("色调强度:", this._season_tone_intensity);
	MOG_TimeSystem_Log("当前季节修正:", this.get_current_seasonal_tone());
	MOG_TimeSystem_Log("基础时间段色调:", this._day_phase_tone[this.day_phase()]);
};

//==============================
// * Get Current Time System Version
//==============================
Game_System.prototype.get_current_time_system_version = function() {
	return "1.1.1";
};

//==============================
// * Compare Version
//==============================
Game_System.prototype.compare_version = function(version1, version2) {
	// 返回: -1(v1<v2), 0(v1=v2), 1(v1>v2)
	var v1parts = version1.split('.').map(Number);
	var v2parts = version2.split('.').map(Number);

	for (var i = 0; i < Math.max(v1parts.length, v2parts.length); i++) {
		var v1part = v1parts[i] || 0;
		var v2part = v2parts[i] || 0;

		if (v1part < v2part) return -1;
		if (v1part > v2part) return 1;
	}
	return 0;
};

//==============================
// * Detect Legacy Save
//==============================
Game_System.prototype.detect_legacy_save = function() {
	var detection_result = {
		is_legacy: false,
		version: this._time_system_version || "unknown",
		issues: [],
		confidence: "high"
	};

	// 主要检测条件
	if (!this._time_system_version) {
		detection_result.is_legacy = true;
		detection_result.issues.push("缺少版本标识");
	}

	if (this._time_system_version && this.compare_version(this._time_system_version, "1.1.0") < 0) {
		detection_result.is_legacy = true;
		detection_result.issues.push("版本过旧");
	}

	// 辅助检测条件
	if (!this._season_tone_modifier) {
		detection_result.issues.push("缺少季节色调数据");
	}

	if (!this._day_week_switches || !Array.isArray(this._day_week_switches)) {
		detection_result.issues.push("缺少开关数据");
	}

	return detection_result;
};

//==============================
// * Show Legacy Reset Notification
//==============================
Game_System.prototype.show_legacy_reset_notification = function(detection_result) {
	MOG_TimeSystem_Log("=== 时间系统升级通知 ===");
	MOG_TimeSystem_Log("检测结果:", detection_result);
	MOG_TimeSystem_Log("正在执行完整重置...");

	// 游戏内消息（如果启用）
	if (Moghunter.show_upgrade_message === 'true' && typeof $gameMessage !== 'undefined') {
		this.queue_upgrade_messages();
	}

	return true; // 自动执行
};

//==============================
// * Queue Upgrade Messages
//==============================
Game_System.prototype.queue_upgrade_messages = function() {
	$gameMessage.add("\\C[3]时间系统升级通知\\C[0]");
	$gameMessage.add("检测到旧版本存档，正在升级时间系统...");
	$gameMessage.add("• 重置时间数据结构");
	$gameMessage.add("• 启用季节色调功能");
	$gameMessage.add("• 应用插件配置设置");
	$gameMessage.add("\\C[3]升级完成！时间系统现已正常工作。\\C[0]");
};

//==============================
// * Clear Legacy Time Data
//==============================
Game_System.prototype.clear_legacy_time_data = function() {
	MOG_TimeSystem_Log("清除旧时间数据...");

	// 清除核心时间数据
	delete this._time_data;
	delete this._old_play_time;
	delete this._refresh_window_time;

	// 清除开关数据
	delete this._day_week_switches;
	delete this._month_switches;
	delete this._season_switches;
	delete this._day_phase_switches;

	// 清除名称数据
	delete this._day_week_names;
	delete this._season_names;
	delete this._month_names;

	// 清除色调数据
	delete this._day_phase_tone;
	delete this._tone_data;

	// 清除季节色调数据
	delete this._season_tone_modifier;
	delete this._season_tone_enabled;
	delete this._season_tone_intensity;

	// 清除变量ID配置
	delete this._year_variableId;
	delete this._month_variableId;
	delete this._day_variableId;
	delete this._hour_variableId;
	delete this._minute_variableId;
	delete this._season_variableId;
	delete this._day_week_variableId;

	MOG_TimeSystem_Log("✅ 旧数据清除完成");
};

//==============================
// * Read Plugin Initialization Config
//==============================
Game_System.prototype.read_plugin_initialization_config = function() {
	var config = {
		// 时间设置
		initial_time: {
			year: Moghunter.initial_year,
			month: Moghunter.initial_month,
			day: Moghunter.initial_day,
			hour: Moghunter.initial_hour,
			minute: Moghunter.initial_minute,
			season: Math.floor(Moghunter.initial_month / 3), // 根据月份计算季节
			day_week: 0 // 默认周日
		},

		// 色调设置
		tones: {
			sunset: Moghunter.sunset_tone,
			day: Moghunter.day_tone,
			dusk: Moghunter.dusk_tone,
			night: Moghunter.night_tone,
			dawn: Moghunter.dawn_tone,
			sunrise: Moghunter.sunrise_tone
		},

		// 季节色调设置
		seasonal_tones: {
			enabled: (Moghunter.season_tone_enabled === 'true'),
			intensity: Number(Moghunter.season_tone_intensity || 70),
			spring: Moghunter.spring_tone_mod,
			summer: Moghunter.summer_tone_mod,
			autumn: Moghunter.autumn_tone_mod,
			winter: Moghunter.winter_tone_mod
		},

		// 变量设置
		variables: {
			hour: Number(Moghunter.hour_variableId || 1063),
			minute: Number(Moghunter.min_variableId || 1064),
			second: Number(Moghunter.sec_variableId || 1065),
			year: Number(Moghunter.year_variableId || 1066),
			month: Number(Moghunter.month_variableId || 1067),
			day: Number(Moghunter.day_variableId || 1068),
			day_week: Number(Moghunter.day_week_variableId || 1069),
			season: Number(Moghunter.season_variableId || 1070)
		}
	};

	MOG_TimeSystem_Log("插件初始化配置:", config);
	return config;
};

//==============================
// * Initialize With Plugin Config
//==============================
Game_System.prototype.initialize_with_plugin_config = function(config) {
	MOG_TimeSystem_Log("基于插件配置重新初始化时间系统...");

	// 1. 基础系统初始化
	this.initialize_basic_time_system(config);

	// 2. 变量和开关初始化
	this.setup_variable_tm();
	this.setup_switch_tm();

	// 3. 色调系统初始化
	this.setup_tone_tm();

	// 4. 季节色调初始化
	this.setup_seasonal_tone();

	// 5. 名称系统初始化
	this.setup_name_tm();

	// 6. 设置初始时间
	this.set_initial_time(config);

	// 7. 刷新所有相关数据
	this.refresh_all_time_systems();

	// 8. 确保窗口显示状态正确
	this.ensure_window_visibility();

	MOG_TimeSystem_Log("✅ 时间系统重新初始化完成");
};

//==============================
// * Initialize Basic Time System (自动修复版本)
//==============================
Game_System.prototype.initialize_basic_time_system = function(config) {
	// 设置版本标识
	this._time_system_version = this.get_current_time_system_version();

	// 基础时间数据
	this._time_data = [0,0,-1,true,true];

	// 在初始化时自动修复异常时间值
	setTimeout(() => {
		this.auto_fix_abnormal_time_values();
	}, 100);
	// 不直接使用Moghunter.time_speed，而是通过autoApplyTimeSettings自动应用
	this._time_data[0] = 120 * 2; // 临时默认值，将被autoApplyTimeSettings覆盖
	this._time_data[5] = Math.min(Math.max(Moghunter.day_phase_trspd,10),999);

	// 延迟自动应用插件参数的时间设置，确保系统完全初始化
	var self = this;
	setTimeout(function() {
		if (self.safeAutoApplyTimeSettings) {
			self.safeAutoApplyTimeSettings();
		}
	}, 150);

	// 窗口和系统状态设置
	// 地图窗口可见性根据插件参数设置
	this._time_window_visible = (String(Moghunter.timeWindow_mapDefaultVisible) === "true");
	this._time_sys_active = true;
	this._stop_time_message = false;
	this._stop_time_interpreter = false;

	// 其他基础设置
	this._old_play_time = this.playtime();
	this._refresh_window_time = false;

	if (String(Moghunter.time_stop_message) === "true") {
		this._stop_time_message = true;
	}
	if (String(Moghunter.time_stop_interpreter) === "true") {
		this._stop_time_interpreter = true;
	}
};

//==============================
// * Set Initial Time
//==============================
Game_System.prototype.set_initial_time = function(config) {
	MOG_TimeSystem_Log("设置初始时间:", config.initial_time);

	// 确保变量ID已正确设置
	if (!this._day_week_variableId) {
		this.setup_variable_tm();
	}

	// 设置游戏变量
	$gameVariables._data[config.variables.year] = config.initial_time.year;
	$gameVariables._data[config.variables.month] = config.initial_time.month;
	$gameVariables._data[config.variables.day] = config.initial_time.day;
	$gameVariables._data[config.variables.hour] = config.initial_time.hour;
	$gameVariables._data[config.variables.minute] = config.initial_time.minute;
	$gameVariables._data[config.variables.season] = config.initial_time.season;
	$gameVariables._data[config.variables.day_week] = config.initial_time.day_week;

	// 确保星期变量有效
	if ($gameVariables._data[this._day_week_variableId] === undefined) {
		$gameVariables._data[this._day_week_variableId] = config.initial_time.day_week;
		MOG_TimeSystem_Log("修复星期变量:", this._day_week_variableId, "=", config.initial_time.day_week);
	}

	// 更新内部时间数据
	this._time_data[1] = (config.initial_time.hour * 60) + config.initial_time.minute;
	this._time_data[2] = config.initial_time.season;
};

//==============================
// * Refresh All Time Systems
//==============================
Game_System.prototype.refresh_all_time_systems = function() {
	// 刷新时间相关的所有系统
	this.set_base_time_phase();
	this.refresh_season();
	this.set_day_week();
	this.time_system_clear();
};

//==============================
// * Ensure Window Visibility
//==============================
Game_System.prototype.ensure_window_visibility = function() {
	MOG_TimeSystem_Log("确保时间窗口可见性设置正确...");

	// 确保窗口可见性标志正确设置，根据插件参数决定
	if (this._time_window_visible === undefined) {
		this._time_window_visible = (String(Moghunter.timeWindow_mapDefaultVisible) === "true");
		MOG_TimeSystem_Log("设置时间窗口可见性为", this._time_window_visible, "(基于插件参数)");
	}

	// 确保系统激活状态正确
	if (this._time_sys_active === undefined) {
		this._time_sys_active = true;
		MOG_TimeSystem_Log("设置时间系统激活状态为 true");
	}

	// 强制刷新窗口
	this._refresh_window_time = true;

	MOG_TimeSystem_Log("✅ 窗口可见性检查完成");
	MOG_TimeSystem_Log("当前窗口可见性:", this._time_window_visible);
	MOG_TimeSystem_Log("当前系统激活状态:", this._time_sys_active);
};

//==============================
// * Verify Time System Functionality
//==============================
Game_System.prototype.verify_time_system_functionality = function() {
	var verification_result = {
		success: true,
		tests_passed: 0,
		tests_failed: 0,
		issues: []
	};

	// 测试基础时间功能
	try {
		var current_hour = this.hour();
		var current_minute = this.minute();
		var current_season = this.season();
		verification_result.tests_passed++;
	} catch (error) {
		verification_result.success = false;
		verification_result.tests_failed++;
		verification_result.issues.push("基础时间功能异常: " + error.message);
	}

	// 测试星期功能
	try {
		var current_week = this.day_week();
		var week_name = this.day_week_name();
		verification_result.tests_passed++;
	} catch (error) {
		verification_result.success = false;
		verification_result.tests_failed++;
		verification_result.issues.push("星期功能异常: " + error.message);
	}

	// 测试季节色调功能
	try {
		var current_tone = this.set_tint_phase();
		var seasonal_tone = this.get_current_seasonal_tone();
		verification_result.tests_passed++;
	} catch (error) {
		verification_result.success = false;
		verification_result.tests_failed++;
		verification_result.issues.push("季节色调功能异常: " + error.message);
	}

	// 测试开关功能
	try {
		this.refresh_season();
		this.set_day_week();
		verification_result.tests_passed++;
	} catch (error) {
		verification_result.success = false;
		verification_result.tests_failed++;
		verification_result.issues.push("开关功能异常: " + error.message);
	}

	MOG_TimeSystem_Log("功能验证结果:", verification_result);
	return verification_result;
};

//==============================
// * Show Reset Completion Notification
//==============================
Game_System.prototype.show_reset_completion_notification = function(verification_result) {
	if (verification_result.success) {
		MOG_TimeSystem_Log("🎉 时间系统重置成功！");
		MOG_TimeSystem_Log("✅ 通过测试:", verification_result.tests_passed);
		MOG_TimeSystem_Log("📊 当前状态:");
		MOG_TimeSystem_Log("  - 时间:", this.formatTime24());
		MOG_TimeSystem_Log("  - 季节:", this.season_name());
		MOG_TimeSystem_Log("  - 星期:", this.day_week_name());
		MOG_TimeSystem_Log("  - 季节色调:", this._season_tone_enabled ? "启用" : "禁用");

		// 游戏内成功消息
		if (typeof $gameMessage !== 'undefined' && Moghunter.show_upgrade_message === 'true') {
			$gameMessage.add("\\C[3]时间系统升级完成！\\C[0]");
			$gameMessage.add("所有功能现已正常工作。");
		}
	} else {
		MOG_TimeSystem_Error("❌ 时间系统重置失败！");
		MOG_TimeSystem_Error("失败测试:", verification_result.tests_failed);
		MOG_TimeSystem_Error("问题列表:", verification_result.issues);

		// 提供手动修复建议
		MOG_TimeSystem_Log("💡 建议执行手动修复:");
		MOG_TimeSystem_Log("$gameSystem.manual_compatibility_fix()");
	}
};







//==============================
// * Handle Save Compatibility (新的简化版本)
//==============================
Game_System.prototype.handle_save_compatibility = function() {
	MOG_TimeSystem_Log("=== 存档兼容性处理开始 ===");

	try {
		// 检测是否为旧存档
		var detection_result = this.detect_legacy_save();

		if (detection_result.is_legacy) {
			// 显示重置通知
			var should_proceed = this.show_legacy_reset_notification(detection_result);

			if (should_proceed) {
				// 执行完整重置
				this.execute_legacy_save_reset();
			}
		} else {
			MOG_TimeSystem_Log("✅ 存档版本匹配，无需处理");
		}

	} catch (error) {
		MOG_TimeSystem_Error("存档兼容性处理异常:", error);
		// 发生异常时也执行重置，确保功能可用
		this.execute_legacy_save_reset();
	}
};

//==============================
// * Fix Day Week Variable
//==============================
Game_System.prototype.fix_day_week_variable = function() {
	MOG_TimeSystem_Log("=== 修复星期变量 ===");

	// 确保变量ID正确设置
	if (!this._day_week_variableId) {
		this.setup_variable_tm();
		MOG_TimeSystem_Log("重新设置变量ID:", this._day_week_variableId);
	}

	// 检查变量值
	var current_value = $gameVariables._data[this._day_week_variableId];
	MOG_TimeSystem_Log("当前星期变量值:", current_value);

	// 如果值无效，设置为默认值
	if (current_value === undefined || isNaN(current_value)) {
		$gameVariables._data[this._day_week_variableId] = 0; // 0 = 周日
		MOG_TimeSystem_Log("已设置星期变量为默认值 0 (周日)");
	}

	// 刷新星期相关数据
	this.set_day_week();

	MOG_TimeSystem_Log("✅ 星期变量修复完成");
	MOG_TimeSystem_Log("当前星期:", this.day_week(), "星期名称:", this.day_week_name());
};

//==============================
// * Fix Day Week On Load (存档加载后修复星期)
//==============================
Game_System.prototype.fix_day_week_on_load = function() {
	MOG_TimeSystem_Log("=== 存档加载后修复星期计算 ===");

	try {
		// 1. 确保基础数据完整
		if (!this._day_week_variableId) {
			this.setup_variable_tm();
		}

		if (!this._day_week_max) {
			this.setup_max_tm();
		}

		// 2. 强制重新计算总天数
		this.recalculate_total_days();

		// 3. 基于重新计算的总天数更新星期
		this.force_update_day_week();

		// 4. 验证修复结果
		var week_value = $gameVariables._data[this._day_week_variableId];
		var week_name = this.day_week_name();

		MOG_TimeSystem_Log("✅ 星期修复完成");
		MOG_TimeSystem_Log("当前星期值:", week_value);
		MOG_TimeSystem_Log("当前星期名:", week_name);
		MOG_TimeSystem_Log("总天数:", this._total_days_week);

	} catch (error) {
		console.error("❌ 星期修复失败:", error);
		// 失败时设置为默认值
		if (this._day_week_variableId) {
			$gameVariables._data[this._day_week_variableId] = 0;
		}
	}
};

//==============================
// * Recalculate Total Days (重新计算总天数)
//==============================
Game_System.prototype.recalculate_total_days = function() {
	MOG_TimeSystem_Log("重新计算总天数...");

	// 获取当前时间变量
	var current_year = $gameVariables._data[this._year_variableId] || 1;
	var current_month = $gameVariables._data[this._month_variableId] || 0;
	var current_day = $gameVariables._data[this._day_variableId] || 1;

	MOG_TimeSystem_Log("当前时间 - 年:", current_year, "月:", current_month, "日:", current_day);

	// 重新计算总天数
	var days_per_month = this.max_time(this._day_variableId);
	var months_per_year = this.max_time(this._month_variableId);

	// 计算从游戏开始到现在的总天数
	var total_days = 0;

	// 年份贡献的天数
	if (current_year > 1) {
		total_days += (current_year - 1) * days_per_month * months_per_year;
	}

	// 月份贡献的天数
	total_days += current_month * days_per_month;

	// 当前日期
	total_days += current_day;

	// 更新内部变量
	this._total_days_week = total_days;

	MOG_TimeSystem_Log("重新计算的总天数:", total_days);
	MOG_TimeSystem_Log("天数计算参数 - 每月天数:", days_per_month, "每年月数:", months_per_year);

	return total_days;
};

//==============================
// * Force Update Day Week (强制更新星期)
//==============================
Game_System.prototype.force_update_day_week = function() {
	MOG_TimeSystem_Log("强制更新星期...");

	// 确保总天数已计算
	if (this._total_days_week === undefined) {
		this.recalculate_total_days();
	}

	// 计算星期 (0-6, 0=周日)
	var week_cycle = this.max_time(this._day_week_variableId) || 7;
	var week_value = this._total_days_week % week_cycle;

	MOG_TimeSystem_Log("星期计算 - 总天数:", this._total_days_week, "星期周期:", week_cycle, "计算结果:", week_value);

	// 更新星期变量
	$gameVariables._data[this._day_week_variableId] = week_value;

	// 更新星期开关
	this.update_day_week_switches(week_value);

	MOG_TimeSystem_Log("星期更新完成 - 星期值:", week_value, "星期名:", this.day_week_name());
};

//==============================
// * Update Day Week Switches (更新星期开关)
//==============================
Game_System.prototype.update_day_week_switches = function(week_value) {
	// 确保开关数组存在
	if (!this._day_week_switches || !Array.isArray(this._day_week_switches)) {
		this.emergency_fix_switch_data();
	}

	if (this._day_week_switches && Array.isArray(this._day_week_switches)) {
		// 关闭所有星期开关
		for (var i = 0; i < this._day_week_switches.length; i++) {
			$gameSwitches._data[Number(this._day_week_switches[i])] = false;
		}

		// 开启当前星期对应的开关
		if (week_value >= 0 && week_value < this._day_week_switches.length) {
			$gameSwitches._data[Number(this._day_week_switches[week_value])] = true;
			MOG_TimeSystem_Log("开启星期开关:", this._day_week_switches[week_value], "对应星期:", week_value);
		}
	}
};

//==============================
// * Debug Day Week Calculation (调试星期计算)
//==============================
Game_System.prototype.debug_day_week_calculation = function() {
	console.log("=== 星期计算调试信息 ===");

	// 基础变量信息
	console.log("1. 基础变量信息:");
	console.log("  - 年变量ID:", this._year_variableId, "值:", $gameVariables._data[this._year_variableId]);
	console.log("  - 月变量ID:", this._month_variableId, "值:", $gameVariables._data[this._month_variableId]);
	console.log("  - 日变量ID:", this._day_variableId, "值:", $gameVariables._data[this._day_variableId]);
	console.log("  - 星期变量ID:", this._day_week_variableId, "值:", $gameVariables._data[this._day_week_variableId]);

	// 时间系统配置
	console.log("2. 时间系统配置:");
	console.log("  - 每月最大天数:", this.max_time(this._day_variableId));
	console.log("  - 每年最大月数:", this.max_time(this._month_variableId));
	console.log("  - 星期周期:", this.max_time(this._day_week_variableId));

	// 总天数计算
	console.log("3. 总天数计算:");
	this._debug_total_days = true; // 启用调试模式
	var total_days = this.total_days();
	this._debug_total_days = false; // 关闭调试模式

	// 星期计算
	console.log("4. 星期计算:");
	var week_cycle = this.max_time(this._day_week_variableId) || 7;
	var calculated_week = total_days % week_cycle;
	console.log("  - 计算的星期值:", calculated_week);
	console.log("  - 当前星期值:", $gameVariables._data[this._day_week_variableId]);
	console.log("  - 星期名称:", this.day_week_name());

	// 开关状态
	console.log("5. 星期开关状态:");
	if (this._day_week_switches && Array.isArray(this._day_week_switches)) {
		for (var i = 0; i < this._day_week_switches.length; i++) {
			var switch_id = this._day_week_switches[i];
			var switch_state = $gameSwitches._data[Number(switch_id)];
			console.log("  - 星期", i, "开关", switch_id, ":", switch_state ? "ON" : "OFF");
		}
	} else {
		console.log("  - 星期开关数据缺失!");
	}

	// 问题诊断
	console.log("6. 问题诊断:");
	if (calculated_week !== $gameVariables._data[this._day_week_variableId]) {
		console.log("  ⚠️ 星期值不匹配! 计算值:", calculated_week, "实际值:", $gameVariables._data[this._day_week_variableId]);
	} else {
		console.log("  ✅ 星期值匹配");
	}

	console.log("=== 调试信息结束 ===");
};

//==============================
// * Execute Legacy Save Reset
//==============================
Game_System.prototype.execute_legacy_save_reset = function() {
	console.log("开始执行旧存档重置...");

	try {
		// 1. 清除旧数据
		this.clear_legacy_time_data();

		// 2. 读取插件配置
		var config = this.read_plugin_initialization_config();

		// 3. 重新初始化
		this.initialize_with_plugin_config(config);

		// 4. 功能验证
		var verification_result = this.verify_time_system_functionality();

		// 5. 显示完成通知
		this.show_reset_completion_notification(verification_result);

		return verification_result.success;

	} catch (error) {
		console.error("❌ 旧存档重置失败:", error);
		return false;
	}
};



//==============================
// * Manual Compatibility Fix
//==============================
Game_System.prototype.manual_compatibility_fix = function() {
	console.log("=== 手动兼容性修复 ===");

	try {
		// 强制重新初始化
		this.setup_seasonal_tone();
		this._time_system_version = this.get_current_time_system_version();

		// 确保窗口可见性正确设置
		this.ensure_window_visibility();

		// 清除可能的错误状态
		this.time_system_clear();

		console.log("✅ 手动修复完成");
		return true;

	} catch (error) {
		console.error("❌ 手动修复失败:", error);
		return false;
	}
};

//==============================
// * Diagnose Compatibility
//==============================
Game_System.prototype.diagnose_compatibility = function() {
	console.log("=== 兼容性诊断报告 ===");
	console.log("当前版本:", this._time_system_version || "未知");
	console.log("目标版本:", this.get_current_time_system_version());
	console.log("数据完整性问题:", this.check_data_integrity());
	console.log("升级历史:", this._upgrade_history || "无");

	// 测试关键功能
	try {
		var test_tone = this.set_tint_phase();
		console.log("色调计算测试:", test_tone);
		console.log("✅ 核心功能正常");
	} catch (error) {
		console.log("❌ 核心功能异常:", error);
	}

	// 测试窗口显示状态
	console.log("=== 窗口显示诊断 ===");
	console.log("窗口可见性标志:", this._time_window_visible);
	console.log("系统激活状态:", this._time_sys_active);
	console.log("刷新窗口标志:", this._refresh_window_time);
};

//==============================
// * Test Window Display
//==============================
Game_System.prototype.test_window_display = function() {
	console.log("=== 测试时间窗口显示 ===");

	// 强制显示窗口（测试用途）
	this._time_window_visible = true;
	this._time_sys_active = true;
	this._refresh_window_time = true;

	console.log("已强制设置窗口显示状态（测试模式）");
	console.log("窗口可见性:", this._time_window_visible);
	console.log("系统激活:", this._time_sys_active);
	console.log("刷新标志:", this._refresh_window_time);
	console.log("注意：这是测试方法，正常情况下窗口默认隐藏");

	// 如果在地图场景，尝试刷新窗口
	if (SceneManager._scene && SceneManager._scene._time_status_window) {
		SceneManager._scene._time_status_window.refresh();
		console.log("已刷新地图时间窗口");
	}

	console.log("✅ 窗口显示测试完成");
};

//==============================
// * Set Switch Phase
//==============================
Game_System.prototype.set_switch_phase = function() {
	for (var i = 0; i < this._day_phase_switches.length; i++) {$gameSwitches._data[Number(this._day_phase_switches[i])] = false;};	
    $gameSwitches._data[this._day_phase_switchId] = false;
    $gameSwitches._data[this._night_phase_switchId] = false;
	switch (this.day_phase()) {
		case 0: // Sunset
		    $gameSwitches._data[Number(this._day_phase_switches[3])] = true;
            $gameSwitches._data[this._day_phase_switchId] = true;
            break;
		case 2: // Dusk
		    $gameSwitches._data[Number(this._day_phase_switches[4])] = true;
            break
		case 3: // Night
		    $gameSwitches._data[Number(this._day_phase_switches[5])] = true;
		    $gameSwitches._data[this._night_phase_switchId] = true;			
            break;
		case 4: // Dawn
		    $gameSwitches._data[Number(this._day_phase_switches[0])] = true;
            $gameSwitches._data[this._night_phase_switchId] = true;				
            break;
		case 5: // Sunrise
		    $gameSwitches._data[Number(this._day_phase_switches[1])] = true;
            break;
		default : // Day
		    $gameSwitches._data[Number(this._day_phase_switches[2])] = true;
            $gameSwitches._data[this._day_phase_switchId] = true;
            break;
	};
};

//==============================
// * Allow Tint Screen
//==============================
Game_System.prototype.allow_tint_screen = function() {
  if (!this.tint_screen_active()) {return false};
  return true;
};

//==============================
// * Set Day Phase
//==============================
Game_System.prototype.set_day_phase = function() {
	if (this.hour() >= 20 || this.hour() < 4) {this._time_data[1] = 3} // Night午夜
	else if (this.hour() >= 18) {this._time_data[1] = 2} //Dusk黄昏
	else if (this.hour() >= 16) {this._time_data[1] = 0} // Sunset日落
	else if (this.hour() >= 8) {this._time_data[1] = 1} // Normal白天
	else if (this.hour() >= 6) {this._time_data[1] = 5} // Sunrise日出
	else if (this.hour() >= 4) {this._time_data[1] = 4} // Dawn黎明
};

//==============================
// * Update Time System (自动修复版本)
//==============================
Game_System.prototype.update_time_system = function() {
  if (!this.allow_time_system()) {return};

  // 自动检测和修复异常时间值
  this.auto_fix_abnormal_time_values();

  this.update_seconds();
  if (this.day_phase() != this.day_phase_old()) {this.day_phase_effect();};
};

//==============================
// * Allow Time System
//==============================
Game_System.prototype.allow_time_system = function() {
  if (!this.time_active()) {return false};
  if (!this._time_sys_active) {return false};
  if (SceneManager.isSceneChanging()) {return false};
  if (this._stop_time_interpreter && $gameMap.isEventRunning()) {return false};
  if (this._stop_time_message && $gameMessage.isBusy()) {return false}
  return true;
};

//=============================================================================
// ** Scene Map
//=============================================================================

//==============================
// * createDisplayObjects
//==============================
var _alias_mog_timesys_smap_createDisplayObjects = Scene_Map.prototype.createDisplayObjects;
Scene_Map.prototype.createDisplayObjects = function() {
	_alias_mog_timesys_smap_createDisplayObjects.call(this);
   if (Moghunter.timeWindow_map === "true") {this.createTimeStatus();};
};

//==============================
// * calculate Window Position
//==============================
Scene_Map.prototype.calculateTimeWindowPosition = function() {
   var window = this._time_status_window;
   var position = { x: 0, y: 0 };

   // 获取窗口实际尺寸
   var windowWidth = window.width;
   var windowHeight = window.height;

   switch (Moghunter.mapWindowPositionMode) {
       case 'center':
           position.x = (Graphics.width - windowWidth) / 2;
           position.y = (Graphics.height - windowHeight) / 2;
           break;
       case 'top-left':
           position.x = 10;
           position.y = 10;
           break;
       case 'top-right':
           position.x = Graphics.width - windowWidth - 10;
           position.y = 10;
           break;
       case 'bottom-left':
           position.x = 10;
           position.y = Graphics.height - windowHeight - 10;
           break;
       case 'bottom-right':
           position.x = Graphics.width - windowWidth - 10;
           position.y = Graphics.height - windowHeight - 10;
           break;
       case 'custom':
       default:
           position.x = Moghunter.timeWindow_X;
           position.y = Moghunter.timeWindow_Y;
           break;
   }

   return position;
};

//==============================
// * create Time Status
//==============================
Scene_Map.prototype.createTimeStatus = function() {
   // 根据显示模式决定窗口类型
   var windowMode = (Moghunter.mapWindowDisplayMode === 'full') ? 1 : 0;
   this._time_status_window = new Window_Time_Status(windowMode);

   // 根据显示模式设置窗口尺寸
   if (Moghunter.mapWindowDisplayMode === 'full') {
       // 完整模式：使用菜单场景相同的尺寸和显示
       this._time_status_window._mode = 0; // 菜单模式
   } else {
       // 简化模式：使用原有的地图场景设置
       this._time_status_window.set_window_size();
   }

   // 根据位置模式计算位置
   var position = this.calculateTimeWindowPosition();
   this._time_status_window.x = position.x;
   this._time_status_window.y = position.y;

   // 确保窗口初始状态为隐藏（除非系统设置为可见）
   if (!$gameSystem._time_window_visible) {
       this._time_status_window.visible = false;
   }

   this.addChild(this._time_status_window);
};

//==============================
// * Update
//==============================
var _alias_mog_timesystem_scmap_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function() {
	$gameSystem._refresh_window_time = false;
	$gameSystem.update_time_system()

	// 如果时间窗口存在且不是自定义模式，动态更新位置
	if (this._time_status_window && Moghunter.mapWindowPositionMode !== 'custom') {
		var position = this.calculateTimeWindowPosition();
		this._time_status_window.x = position.x;
		this._time_status_window.y = position.y;
	}

	_alias_mog_timesystem_scmap_update.call(this);
};

//==============================
// * Terminate
//==============================
var _alias_mog_scmap_terminate = Scene_Map.prototype.terminate;
Scene_Map.prototype.terminate = function() {
	_alias_mog_scmap_terminate.call(this);
	if ($gameMap._timesys_tintscreen) {$gameSystem._tone_data = $gameScreen._tone;};
};

//=============================================================================
// ** Game Character Base
//=============================================================================

//==============================
// * Screen RealX
//==============================
Game_CharacterBase.prototype.screen_realX = function() {
    return this.scrolledX() * $gameMap.tileWidth();
};

//==============================
// * Screen RealY
//==============================
Game_CharacterBase.prototype.screen_realY = function() {
    return this.scrolledY() * $gameMap.tileHeight();
};

//=============================================================================
// ** Scene Menu
//=============================================================================

//==============================
// * Create
//==============================
var _alias_mog_timesys_scmenu_create = Scene_Menu.prototype.create
Scene_Menu.prototype.create = function() {
	_alias_mog_timesys_scmenu_create.call(this);
    if (Moghunter.timeWindow_menu === "true") {this.createTimeStatus();};
};

//==============================
// * create Time Status
//==============================
Scene_Menu.prototype.createTimeStatus = function() {
   $gameSystem._refresh_window_time = false;
   this._time_status_window = new Window_Time_Status(1);
   this._time_status_window._mode = 0; // 确保菜单场景始终使用完整模式
   this._time_status_window.x = Moghunter.timeWindow_menu_X;
   this._time_status_window.y = Moghunter.timeWindow_menu_Y;
   this.addChild(this._time_status_window);
};

//=============================================================================
// ** Window_Time_Status
//=============================================================================
function Window_Time_Status() {
    this.initialize.apply(this, arguments);
};

Window_Time_Status.prototype = Object.create(Window_Base.prototype);
Window_Time_Status.prototype.constructor = Window_Time_Status;

//==============================
// * Initialize
//==============================
Window_Time_Status.prototype.initialize = function(x, y) {
	this.pm_mode = false;
	if (String(Moghunter.display_pm_mode) === "true") {this.pm_mode = true};
    Window_Base.prototype.initialize.call(this, 0, 0, 240, 228);
	this.contents.fontSize = 20;
	this._window_size = [-500,-500,0,0];
    this.refresh();
	this._old_play_time = $gameSystem.playtime();
	this._mode = 0;
};

//==============================
// * Set Window Size
//==============================
Window_Time_Status.prototype.set_window_size = function() {
   this.height = 120;
   this.width = 200;
   this._mode = 1;	
   this._window_size = [this.x - ($gameMap.tileWidth() / 2),this.y - $gameMap.tileHeight(),
   this.width + this.x - $gameMap.tileWidth(),this.height + this.y];
   this.refresh();
};

//==============================
// * Refresh
//==============================
Window_Time_Status.prototype.refresh = function() {
    this.contents.clear();
	this.draw_time_contents();
};

//==============================
// * Update
//==============================
Window_Time_Status.prototype.update = function() {
	Window_Base.prototype.update.call(this);
	this.visible = this.need_visible();
    if ($gameSystem._refresh_window_time) {this.refresh();}

	// 使用新的透明度系统
	this.updateOpacity();

	// 添加点击处理
	this.processTouch();

	if (this._mode === 0 && this._old_play_time != $gameSystem.playtime()) {this.refresh();this._old_play_time = $gameSystem.playtime()};
};

//==============================
// * Update Opacity
//==============================
Window_Time_Status.prototype.updateOpacity = function() {
	var targetOpacity = this.getTargetOpacity();
	var changeSpeed = Moghunter.opacityChangeSpeed;

	// 平滑过渡到目标透明度
	if (this.opacity < targetOpacity) {
		this.opacity = Math.min(this.opacity + changeSpeed, targetOpacity);
	} else if (this.opacity > targetOpacity) {
		this.opacity = Math.max(this.opacity - changeSpeed, targetOpacity);
	}

	// 设置内容透明度
	this.contentsOpacity = this.opacity;

	// 设置窗口背景透明度（独立控制）
	this.backOpacity = Moghunter.windowBackgroundOpacity;
};

//==============================
// * Get Target Opacity
//==============================
Window_Time_Status.prototype.getTargetOpacity = function() {
	// 检查是否需要淡化
	if (this.need_fade() && String(Moghunter.enableAutoFade) === 'true') {
		return Moghunter.fadeOpacity;
	}

	// 检查用户设置的透明度
	var customOpacity = $gameSystem.getTimeWindowOpacity();
	if (customOpacity !== undefined) {
		return customOpacity;
	}

	// 使用默认透明度
	if (this._mode === 1) {
		// 地图模式
		return Moghunter.mapWindowOpacity;
	} else {
		// 菜单模式
		return Moghunter.menuWindowOpacity;
	}
};

//==============================
// * Need Visible
//==============================
Window_Time_Status.prototype.need_visible = function() {
	return $gameSystem._time_window_visible;
};

//==============================
// * Need Fade
//==============================
Window_Time_Status.prototype.need_fade = function() {
	if ($gamePlayer.screen_realX() < this._window_size[0]) {return false};
	if ($gamePlayer.screen_realX() > this._window_size[2]) {return false};
	if ($gamePlayer.screen_realY() < this._window_size[1]) {return false};
	if ($gamePlayer.screen_realY() > this._window_size[3]) {return false};
	if (this.opacity < 100) {return false};
	return true;
};

//==============================
// * Process Touch
//==============================
Window_Time_Status.prototype.processTouch = function() {
	// 检查是否启用点击隐藏功能
	if (String(Moghunter.timeWindow_clickToHide) !== 'true') {
		return;
	}

	// 只有当窗口可见且透明度足够时才处理点击
	if (!this.visible || this.opacity < 50) {
		return;
	}

	// 检测点击事件
	if (TouchInput.isTriggered()) {
		if (this.isTouchedInsideFrame()) {
			this.onTouch();
		}
	}
};

//==============================
// * Is Touched Inside Frame
//==============================
Window_Time_Status.prototype.isTouchedInsideFrame = function() {
	var x = this.canvasToLocalX(TouchInput.x);
	var y = this.canvasToLocalY(TouchInput.y);
	return x >= 0 && y >= 0 && x < this.width && y < this.height;
};

//==============================
// * Canvas To Local X
//==============================
Window_Time_Status.prototype.canvasToLocalX = function(x) {
	var node = this;
	while (node) {
		x -= node.x;
		node = node.parent;
	}
	return x;
};

//==============================
// * Canvas To Local Y
//==============================
Window_Time_Status.prototype.canvasToLocalY = function(y) {
	var node = this;
	while (node) {
		y -= node.y;
		node = node.parent;
	}
	return y;
};

//==============================
// * On Touch
//==============================
Window_Time_Status.prototype.onTouch = function() {
	// 播放点击音效
	SoundManager.playCursor();

	// 使用统一的隐藏方法（相当于执行hide_clock命令）
	$gameSystem.hideTimeWindow();

	// 可选：显示提示信息（可以通过插件参数控制）
	if (Moghunter.timeWindow_click_message && Moghunter.timeWindow_click_message === 'true') {
		$gameMessage.add("时间窗口已隐藏。使用插件指令 show_clock 或开关" + Moghunter.timeWindow_displaySwitch + "可重新显示。");
	}

	console.log("时间窗口被点击隐藏（等同于hide_clock命令）");
};
	
//==============================
// * Draw Time Contents
//==============================
Window_Time_Status.prototype.draw_time_contents = function() {
   var x = this.width - 130;
   var y = 26;
   this.contents.drawText(Moghunter.time_word, 0, 0, 90,32);
   var timeString = $gameSystem.formatTimeString(this.pm_mode);
   this.contents.drawText(timeString, x, 0, 90, 32, "right");
   if (this._mode === 1) {
       this.contents.drawText(Moghunter.day_word, 0, y, 90,32);
	   var text = $gameSystem.day_week_name() + " " + $gameSystem.month().padZero(2) + "/" + $gameSystem.day().padZero(2);
	   this.contents.drawText(text, x - 30, y, 120,32,"right");
	   this.contents.drawText(Moghunter.year_word, 0, y * 2, 90,32);
	   var text = $gameSystem.year() + " " + $gameSystem.season_name();
	   this.contents.drawText(text, x - 30, y * 2, 120,32,"right");
   }
   else {
	   this.contents.drawText($gameSystem.day(), x, y, 90,32,"right");
	   this.contents.drawText(Moghunter.day_word, 0, y, 90,32);
	   this.contents.drawText($gameSystem.day(), x, y, 90,32,"right");     
	   this.contents.drawText(Moghunter.day_week_word, 0, y * 2, 90,32);
	   this.contents.drawText($gameSystem.day_week_name(), x, y * 2, 90,32,"right");  
	   this.contents.drawText(Moghunter.month_word, 0, y * 3, 90,32);
	   this.contents.drawText($gameSystem.month_name(), x, y * 3, 90,32,"right");      
	   this.contents.drawText(Moghunter.year_word, 0, y * 4, 90,32);
	   this.contents.drawText($gameSystem.year(), x, y * 4, 90,32,"right");    
	   this.contents.drawText(Moghunter.season_word, 0, y * 5, 90,32);
	   this.contents.drawText($gameSystem.season_name(), x, y * 5, 90,32,"right");
	   this.contents.drawText(Moghunter.play_time_word, 0, y * 6, 90,32);
	   this.contents.drawText($gameSystem.playtimeText(), x, y * 6, 90,32,"right");
   };
};

//==============================
// * Set Time Window Opacity
//==============================
Game_System.prototype.setTimeWindowOpacity = function(opacity) {
	this._timeWindowOpacity = Math.max(50, Math.min(255, opacity));
	this._refresh_window_time = true;
	console.log("设置时间窗口透明度:", this._timeWindowOpacity);
};

//==============================
// * Set Time Window Auto Fade
//==============================
Game_System.prototype.setTimeWindowAutoFade = function(enabled) {
	this._timeWindowAutoFade = enabled;
	this._refresh_window_time = true;
	console.log("设置时间窗口自动淡化:", enabled);
};

//==============================
// * Reset Time Window Opacity
//==============================
Game_System.prototype.resetTimeWindowOpacity = function() {
	this._timeWindowOpacity = undefined;
	this._refresh_window_time = true;
	console.log("重置时间窗口透明度为默认值");
};

//==============================
// * Get Time Window Opacity
//==============================
Game_System.prototype.getTimeWindowOpacity = function() {
	return this._timeWindowOpacity;
};

//==============================
// * Get Time Window Auto Fade
//==============================
Game_System.prototype.getTimeWindowAutoFade = function() {
	if (this._timeWindowAutoFade !== undefined) {
		return this._timeWindowAutoFade;
	}
	return this.getPluginParam('enableAutoFade');
};

//==============================
// * Show Time Window (统一显示方法)
//==============================
Game_System.prototype.showTimeWindow = function() {
	// 设置内部状态
	this._time_window_visible = true;

	// 同时设置开关状态（临时禁用开关监听以避免循环调用）
	if (Moghunter.timeWindow_displaySwitch && $gameSwitches) {
		this._skipSwitchSync = true; // 标记跳过开关同步
		$gameSwitches._data[Moghunter.timeWindow_displaySwitch] = true;
		this._skipSwitchSync = false; // 恢复开关同步
	}

	// 刷新窗口
	this._refresh_window_time = true;

	console.log("时间窗口已显示 - 内部状态:", this._time_window_visible, "开关", Moghunter.timeWindow_displaySwitch, ":", true);
};

//==============================
// * Hide Time Window (统一隐藏方法)
//==============================
Game_System.prototype.hideTimeWindow = function() {
	// 设置内部状态
	this._time_window_visible = false;

	// 同时设置开关状态（临时禁用开关监听以避免循环调用）
	if (Moghunter.timeWindow_displaySwitch && $gameSwitches) {
		this._skipSwitchSync = true; // 标记跳过开关同步
		$gameSwitches._data[Moghunter.timeWindow_displaySwitch] = false;
		this._skipSwitchSync = false; // 恢复开关同步
	}

	// 刷新窗口
	this._refresh_window_time = true;

	console.log("时间窗口已隐藏 - 内部状态:", this._time_window_visible, "开关", Moghunter.timeWindow_displaySwitch, ":", false);
};

//==============================
// * Handle Time Display Switch Change (处理时间显示状态开关变化)
//==============================
Game_System.prototype.handleTimeDisplaySwitchChange = function() {
	// 如果正在跳过开关同步，直接返回
	if (this._skipSwitchSync) {
		return;
	}

	// 检查开关是否存在
	if (!Moghunter.timeWindow_displaySwitch || !$gameSwitches) {
		return;
	}

	var switchId = Moghunter.timeWindow_displaySwitch;
	var switchState = $gameSwitches._data[switchId];
	var currentWindowState = this._time_window_visible;

	// 如果开关状态与窗口状态不一致，同步窗口状态
	if (switchState !== currentWindowState) {
		console.log("检测到开关", switchId, "状态变化:", switchState, "同步窗口状态...");

		// 直接设置内部状态，避免循环调用
		this._time_window_visible = switchState;
		this._refresh_window_time = true;

		console.log("时间窗口状态已同步 - 开关", switchId, ":", switchState, "窗口可见:", this._time_window_visible);
	}
};

//==============================
// * Sync Window State To Switch (同步窗口状态到开关)
//==============================
Game_System.prototype.syncWindowStateToSwitch = function() {
	// 检查开关是否存在
	if (!Moghunter.timeWindow_displaySwitch || !$gameSwitches) {
		return;
	}

	var switchId = Moghunter.timeWindow_displaySwitch;
	var currentSwitchState = $gameSwitches._data[switchId];
	var windowState = this._time_window_visible;

	// 如果开关状态与窗口状态不一致，同步开关状态
	if (currentSwitchState !== windowState) {
		console.log("同步窗口状态到开关", switchId, "- 窗口状态:", windowState);
		$gameSwitches._data[switchId] = windowState;
	}
};

//==============================
// * Initialize Time Display Switch (初始化时间显示状态开关)
//==============================
Game_System.prototype.initializeTimeDisplaySwitch = function() {
	// 确保开关存在且状态正确
	if (Moghunter.timeWindow_displaySwitch && $gameSwitches) {
		var switchId = Moghunter.timeWindow_displaySwitch;

		// 如果开关未定义，设置为插件参数指定的默认状态
		if ($gameSwitches._data[switchId] === undefined) {
			var defaultVisible = (String(Moghunter.timeWindow_mapDefaultVisible) === "true");
			$gameSwitches._data[switchId] = defaultVisible;
			this._time_window_visible = defaultVisible;
			MOG_TimeSystem_Log("初始化时间显示开关", switchId, "为:", $gameSwitches._data[switchId], "(基于插件参数)");
		} else {
			// 如果开关已定义，同步窗口状态到开关状态
			this._time_window_visible = $gameSwitches._data[switchId];
			console.log("从开关", switchId, "同步窗口状态为:", this._time_window_visible);
		}
	}
};

//==============================
// * Set Time Speed
//==============================
Game_System.prototype.setTimeSpeed = function(speed) {
	// 确保速度在合理范围内
	var newSpeed = Math.max(1, Math.min(3000, speed));

	// 设置时间速度（系统内部会乘以2）
	this._time_data[0] = newSpeed * 2;

	// 刷新时间系统
	this._refresh_window_time = true;

	console.log("设置时间速度:", newSpeed, "实际值:", this._time_data[0]);
};

//==============================
// * Auto Apply Time Settings
//==============================
Game_System.prototype.autoApplyTimeSettings = function() {
	MOG_TimeSystem_Log("=== 自动应用时间设置 ===");

	try {
		// 确保 _time_data 已经初始化
		if (!this._time_data || !Array.isArray(this._time_data)) {
			console.log("初始化 _time_data 数组");
			this._time_data = [0,0,-1,true,true];
		}

		var preset = Moghunter.time_ratio_preset;
		MOG_TimeSystem_Log("插件参数时间比例预设:", preset);

		if (preset === 'CUSTOM') {
			// 使用自定义时间流动速度
			var customSpeed = Moghunter.time_speed;
			console.log("使用自定义时间流动速度:", customSpeed);

			// 直接设置时间数据，不再乘以2
			this._time_data[0] = Math.min(Math.max(customSpeed, 0.1), 50);
			console.log("✅ 已应用自定义时间速度:", this._time_data[0]);

		} else if (Game_System.TIME_RATIO_PRESETS && Game_System.TIME_RATIO_PRESETS[preset]) {
			// 使用预设的时间比例
			var presetData = Game_System.TIME_RATIO_PRESETS[preset];
			MOG_TimeSystem_Log("使用预设时间比例:", preset, "-", presetData.name);
			MOG_TimeSystem_Log("目标比例:", presetData.ratio);

			// 计算正确的时间速度
			var calculatedSpeed = this.calculateTimeSpeedFromRatio(presetData.realSecondsPerGameMinute);
			MOG_TimeSystem_Log("计算出的时间速度:", calculatedSpeed);

			// 直接设置时间数据，不再乘以2
			this._time_data[0] = calculatedSpeed;
			MOG_TimeSystem_Log("✅ 已应用预设时间比例:", preset, "实际速度:", this._time_data[0]);

		} else {
			// 使用默认的标准设置
			console.warn("⚠️ 未知的时间比例预设或预设未定义，使用默认设置");
			this._time_data[0] = 2; // 默认2的速度 (1游戏分钟 = 30现实秒)
			console.log("✅ 已应用默认时间速度:", this._time_data[0]);
		}

		// 验证应用结果（安全检查）
		if (this.getCurrentTimeRatioInfo && this.time_speed) {
			var currentInfo = this.getCurrentTimeRatioInfo();
			MOG_TimeSystem_Log("应用后的时间比例:", currentInfo.ratio);
			MOG_TimeSystem_Log("实际时间速度:", this.time_speed());
		}

		return true;
	} catch (error) {
		console.error("❌ 自动应用时间设置失败:", error);
		console.error("错误详情:", error.stack);

		// 安全的后备处理
		try {
			if (!this._time_data || !Array.isArray(this._time_data)) {
				this._time_data = [0,0,-1,true,true];
			}
			this._time_data[0] = 2; // 使用安全的默认值 (1游戏分钟 = 30现实秒)
			console.log("✅ 已应用安全默认设置:", this._time_data[0]);
		} catch (backupError) {
			console.error("❌ 连后备设置都失败了:", backupError);
		}

		return false;
	}
};

//==============================
// * Test 60-Base Time System
//==============================
Game_System.prototype.test_60_base_time_system = function() {
	console.log("=== 测试60进制时间系统 ===");

	try {
		// 保存当前时间
		var originalSec = this.second();
		var originalMin = this.minute();
		var originalHour = this.hour();

		console.log("原始时间:", originalHour + ":" + originalMin + ":" + originalSec);

		// 测试秒的最大值
		var secMax = this.max_time(this._sec_variableId);
		console.log("秒的最大值:", secMax, "(应该是60)");

		// 测试分钟的最大值
		var minMax = this.max_time(this._min_variableId);
		console.log("分钟的最大值:", minMax, "(应该是60)");

		// 测试小时的最大值
		var hourMax = this.max_time(this._hour_variableId);
		console.log("小时的最大值:", hourMax, "(应该是24)");

		// 测试时间速度
		console.log("当前时间速度:", this.time_speed());

		// 验证60进制
		var is60Base = (secMax === 60 && minMax === 60 && hourMax === 24);
		console.log("60进制验证:", is60Base ? "✅ 正确" : "❌ 错误");

		if (!is60Base) {
			console.warn("时间系统不是标准60进制！");
			console.warn("秒最大值应为60，当前为:", secMax);
			console.warn("分钟最大值应为60，当前为:", minMax);
			console.warn("小时最大值应为24，当前为:", hourMax);
		}

		console.log("✅ 60进制时间系统测试完成");
		return is60Base;
	} catch (error) {
		console.error("❌ 60进制时间系统测试失败:", error);
		return false;
	}
};

//==============================
// * Fix Time System To 60 Base
//==============================
Game_System.prototype.fix_time_system_to_60_base = function() {
	console.log("=== 修复时间系统为60进制 ===");

	try {
		// 检查并修复最大值设置
		if (this._min_max !== 60) {
			console.log("修复分钟最大值:", this._min_max, "→ 60");
			this._min_max = 60;
		}

		if (this._hour_max !== 24) {
			console.log("修复小时最大值:", this._hour_max, "→ 24");
			this._hour_max = 24;
		}

		// 确保当前时间值在有效范围内
		if ($gameVariables._data[this._sec_variableId] >= 60) {
			console.log("修复秒数值:", $gameVariables._data[this._sec_variableId], "→", $gameVariables._data[this._sec_variableId] % 60);
			$gameVariables._data[this._sec_variableId] = $gameVariables._data[this._sec_variableId] % 60;
		}

		if ($gameVariables._data[this._min_variableId] >= 60) {
			console.log("修复分钟数值:", $gameVariables._data[this._min_variableId], "→", $gameVariables._data[this._min_variableId] % 60);
			$gameVariables._data[this._min_variableId] = $gameVariables._data[this._min_variableId] % 60;
		}

		if ($gameVariables._data[this._hour_variableId] >= 24) {
			console.log("修复小时数值:", $gameVariables._data[this._hour_variableId], "→", $gameVariables._data[this._hour_variableId] % 24);
			$gameVariables._data[this._hour_variableId] = $gameVariables._data[this._hour_variableId] % 24;
		}

		// 刷新时间系统
		this.time_system_clear();

		console.log("✅ 时间系统已修复为60进制");
		return true;
	} catch (error) {
		console.error("❌ 修复时间系统失败:", error);
		return false;
	}
};

//==============================
// * Game Time Ratio Presets
//==============================
Game_System.TIME_RATIO_PRESETS = {
	// 超快速 - 适合测试
	ULTRA_FAST: {
		name: "超快速",
		ratio: "1现实分钟 = 1游戏小时",
		realSecondsPerGameMinute: 1,
		description: "测试用，极快的时间流逝"
	},

	// 快速 - 适合动作游戏
	FAST: {
		name: "快速",
		ratio: "1现实分钟 = 10游戏分钟",
		realSecondsPerGameMinute: 6,
		description: "动作游戏，快节奏体验"
	},

	// 标准 - 适合大多数RPG
	STANDARD: {
		name: "标准",
		ratio: "1现实分钟 = 5游戏分钟",
		realSecondsPerGameMinute: 12,
		description: "标准RPG节奏，平衡的时间流逝"
	},

	// 慢速 - 适合策略游戏
	SLOW: {
		name: "慢速",
		ratio: "1现实分钟 = 2游戏分钟",
		realSecondsPerGameMinute: 30,
		description: "策略游戏，更多思考时间"
	},

	// 现实 - 1:1时间
	REALISTIC: {
		name: "现实",
		ratio: "1现实分钟 = 1游戏分钟",
		realSecondsPerGameMinute: 60,
		description: "现实时间流逝，适合模拟游戏"
	}
};

//==============================
// * Calculate Time Speed From Ratio (修正版)
//==============================
Game_System.prototype.calculateTimeSpeedFromRatio = function(realSecondsPerGameMinute) {
	// 时间系统工作原理分析：
	// 1. 每帧(60FPS)调用 update_seconds()
	// 2. 每次增加 time_speed() 到秒变量
	// 3. 当秒变量达到60时，增加1分钟
	// 4. time_speed() 返回 _time_data[0]（注意：不除以2）

	// 正确的计算逻辑：
	// 要让1游戏分钟用realSecondsPerGameMinute现实秒
	// 需要的帧数 = realSecondsPerGameMinute * 60 (FPS)
	// 每帧需要增加的游戏秒数 = 60 / 需要的帧数
	// 这就是我们需要的time_speed值

	var framesNeeded = realSecondsPerGameMinute * 60;
	var timeSpeedValue = 60 / framesNeeded;

	MOG_TimeSystem_Log("时间比例计算 (修正版):");
	MOG_TimeSystem_Log("  目标: 1游戏分钟 = " + realSecondsPerGameMinute + "现实秒");
	MOG_TimeSystem_Log("  需要的帧数:", framesNeeded);
	MOG_TimeSystem_Log("  每帧增加的游戏秒数:", timeSpeedValue);
	MOG_TimeSystem_Log("  验证: " + framesNeeded + "帧 × " + timeSpeedValue + " = " + (framesNeeded * timeSpeedValue) + "游戏秒");

	// 确保返回值在合理范围内
	var result = Math.max(0.1, Math.min(50, timeSpeedValue));

	if (result !== timeSpeedValue) {
		console.warn("时间速度值被限制:", timeSpeedValue, "→", result);
	}

	return result;
};

//==============================
// * Set Time Ratio Preset
//==============================
Game_System.prototype.setTimeRatioPreset = function(presetName) {
	var preset = Game_System.TIME_RATIO_PRESETS[presetName];
	if (!preset) {
		console.error("未知的时间比例预设:", presetName);
		return false;
	}

	console.log("=== 设置时间比例 ===");
	console.log("预设名称:", preset.name);
	console.log("时间比例:", preset.ratio);
	console.log("说明:", preset.description);

	var newSpeed = this.calculateTimeSpeedFromRatio(preset.realSecondsPerGameMinute);
	console.log("计算出的时间速度:", newSpeed);

	this.setTimeSpeed(newSpeed);

	console.log("✅ 时间比例设置完成");
	return true;
};

//==============================
// * Get Current Time Ratio Info
//==============================
Game_System.prototype.getCurrentTimeRatioInfo = function() {
	var currentSpeed = this.time_speed(); // 获取当前时间速度

	// 反向计算时间比例
	// currentSpeed 是每帧增加的秒数（已经考虑了内部的除以2）
	// 60游戏秒需要的帧数 = 60 / currentSpeed
	// 60游戏秒需要的现实秒数 = (60 / currentSpeed) / 60 (FPS)
	var framesPerGameMinute = 60 / currentSpeed;
	var realSecondsPerGameMinute = framesPerGameMinute / 60;
	var gameMinutesPerRealMinute = 60 / realSecondsPerGameMinute;

	return {
		timeSpeed: this.time_speed(),
		realSecondsPerGameMinute: realSecondsPerGameMinute,
		gameMinutesPerRealMinute: gameMinutesPerRealMinute,
		ratio: "1现实分钟 = " + gameMinutesPerRealMinute.toFixed(1) + "游戏分钟",
		description: this.getTimeRatioDescription(realSecondsPerGameMinute)
	};
};

//==============================
// * Get Time Ratio Description
//==============================
Game_System.prototype.getTimeRatioDescription = function(realSecondsPerGameMinute) {
	if (realSecondsPerGameMinute <= 2) return "极快 - 适合测试";
	if (realSecondsPerGameMinute <= 8) return "快速 - 适合动作游戏";
	if (realSecondsPerGameMinute <= 20) return "标准 - 适合RPG游戏";
	if (realSecondsPerGameMinute <= 40) return "慢速 - 适合策略游戏";
	return "现实 - 适合模拟游戏";
};

//==============================
// * Test Time Ratio System
//==============================
Game_System.prototype.test_time_ratio_system = function() {
	console.log("=== 测试时间比例系统 ===");

	try {
		// 显示当前时间比例
		var currentInfo = this.getCurrentTimeRatioInfo();
		console.log("当前时间速度:", currentInfo.timeSpeed);
		console.log("当前时间比例:", currentInfo.ratio);
		console.log("当前描述:", currentInfo.description);

		// 显示所有可用预设
		console.log("\n可用的时间比例预设:");
		Object.keys(Game_System.TIME_RATIO_PRESETS).forEach(function(key) {
			var preset = Game_System.TIME_RATIO_PRESETS[key];
			console.log("- " + key + ": " + preset.name + " (" + preset.ratio + ")");
		});

		console.log("\n使用方法:");
		console.log("$gameSystem.setTimeRatioPreset('STANDARD'); // 设置为标准比例");
		console.log("$gameSystem.getCurrentTimeRatioInfo(); // 查看当前比例信息");

		console.log("✅ 时间比例系统测试完成");
		return true;
	} catch (error) {
		console.error("❌ 时间比例系统测试失败:", error);
		return false;
	}
};

//==============================
// * Test Time Display Format
//==============================
Game_System.prototype.test_time_display_format = function() {
	console.log("=== 测试时间显示格式 ===");

	try {
		// 保存当前时间
		var originalHour = this.hour();
		var originalMinute = this.minute();

		console.log("当前时间:", this.formatTime24());

		// 测试不同时间的显示格式
		var testTimes = [
			{hour: 0, minute: 0, desc: "午夜"},
			{hour: 1, minute: 5, desc: "凌晨"},
			{hour: 9, minute: 30, desc: "上午"},
			{hour: 12, minute: 0, desc: "正午"},
			{hour: 13, minute: 15, desc: "下午"},
			{hour: 23, minute: 59, desc: "深夜"}
		];

		console.log("\n24小时制显示测试:");
		for (var i = 0; i < testTimes.length; i++) {
			var test = testTimes[i];
			$gameVariables._data[this._hour_variableId] = test.hour;
			$gameVariables._data[this._min_variableId] = test.minute;

			var hour24 = String(this.hour()).padZero(2);
			var minute24 = String(this.minute()).padZero(2);
			var display24 = hour24 + ":" + minute24;

			console.log(test.desc + " - 24小时制:", display24);
		}

		console.log("\n12小时制显示测试:");
		for (var i = 0; i < testTimes.length; i++) {
			var test = testTimes[i];
			$gameVariables._data[this._hour_variableId] = test.hour;
			$gameVariables._data[this._min_variableId] = test.minute;

			var hour12 = String(this.hour_pm()).padZero(2);
			var minute12 = String(this.minute()).padZero(2);
			var apm = this.hour() >= 12 ? " PM" : " AM";
			var display12 = hour12 + ":" + minute12 + apm;

			console.log(test.desc + " - 12小时制:", display12);
		}

		// 恢复原始时间
		$gameVariables._data[this._hour_variableId] = originalHour;
		$gameVariables._data[this._min_variableId] = originalMinute;

		console.log("\n✅ 时间显示格式测试完成");
		console.log("恢复原始时间:", this.formatTime24());

		return true;
	} catch (error) {
		console.error("❌ 时间显示格式测试失败:", error);
		return false;
	}
};

//==============================
// * Comprehensive Time System Diagnosis
//==============================
Game_System.prototype.comprehensive_time_diagnosis = function() {
	console.log("=== 全面时间系统诊断 ===");

	try {
		// 1. 检查变量ID设置
		console.log("\n1. 变量ID设置:");
		console.log("小时变量ID:", this._hour_variableId);
		console.log("分钟变量ID:", this._min_variableId);
		console.log("秒变量ID:", this._sec_variableId);

		// 2. 检查原始变量值
		console.log("\n2. 原始变量值:");
		console.log("小时原始值:", $gameVariables._data[this._hour_variableId]);
		console.log("分钟原始值:", $gameVariables._data[this._min_variableId]);
		console.log("秒原始值:", $gameVariables._data[this._sec_variableId]);

		// 3. 检查函数返回值
		console.log("\n3. 函数返回值:");
		console.log("hour():", this.hour(), "类型:", typeof this.hour());
		console.log("minute():", this.minute(), "类型:", typeof this.minute());
		console.log("second():", this.second(), "类型:", typeof this.second());
		console.log("hour_pm():", this.hour_pm(), "类型:", typeof this.hour_pm());

		// 4. 检查字符串转换
		console.log("\n4. 字符串转换测试:");
		console.log("String(hour()):", String(this.hour()));
		console.log("String(minute()):", String(this.minute()));
		console.log("String(hour()).padZero(2):", String(this.hour()).padZero(2));
		console.log("String(minute()).padZero(2):", String(this.minute()).padZero(2));

		// 5. 检查格式化函数
		console.log("\n5. 格式化函数测试:");
		console.log("formatTime24():", this.formatTime24());
		console.log("formatTime12():", this.formatTime12());
		console.log("formatTimeString(false):", this.formatTimeString(false));
		console.log("formatTimeString(true):", this.formatTimeString(true));

		// 6. 检查最大值设置
		console.log("\n6. 最大值设置:");
		console.log("小时最大值:", this.max_time(this._hour_variableId));
		console.log("分钟最大值:", this.max_time(this._min_variableId));
		console.log("秒最大值:", this.max_time(this._sec_variableId));

		// 7. 检查是否有异常值
		console.log("\n7. 异常值检查:");
		if (this.hour() >= 24) console.warn("⚠️ 小时值超出范围:", this.hour());
		if (this.minute() >= 60) console.warn("⚠️ 分钟值超出范围:", this.minute());
		if (this.second() >= 60) console.warn("⚠️ 秒值超出范围:", this.second());

		// 8. 检查窗口显示
		console.log("\n8. 窗口显示检查:");
		if (SceneManager._scene && SceneManager._scene._time_status_window) {
			var window = SceneManager._scene._time_status_window;
			console.log("窗口存在:", true);
			console.log("PM模式:", window.pm_mode);
			console.log("窗口模式:", window._mode);
		} else {
			console.log("窗口存在:", false);
		}

		console.log("\n✅ 全面诊断完成");
		return true;
	} catch (error) {
		console.error("❌ 诊断过程出错:", error);
		return false;
	}
};

//==============================
// * Force Fix Time Display Format
//==============================
Game_System.prototype.force_fix_time_display_format = function() {
	console.log("=== 强制修复时间显示格式 ===");

	try {
		// 1. 确保时间值在正确范围内
		var hour = this.hour();
		var minute = this.minute();

		if (hour >= 24) {
			hour = hour % 24;
			$gameVariables._data[this._hour_variableId] = hour;
			console.log("修复小时值:", this.hour(), "→", hour);
		}

		if (minute >= 60) {
			minute = minute % 60;
			$gameVariables._data[this._min_variableId] = minute;
			console.log("修复分钟值:", this.minute(), "→", minute);
		}

		// 2. 强制刷新窗口
		this._refresh_window_time = true;

		// 3. 测试显示格式
		console.log("修复后的时间显示:");
		console.log("24小时制:", this.formatTime24());
		console.log("12小时制:", this.formatTime12());

		console.log("✅ 强制修复完成");
		return true;
	} catch (error) {
		console.error("❌ 强制修复失败:", error);
		return false;
	}
};

//==============================
// * Emergency Time Fix
//==============================
Game_System.prototype.emergency_time_fix = function() {
	console.log("=== 🚨 紧急时间修复 ===");

	try {
		var fixed = false;

		// 检查并修复分钟值
		var minuteValue = $gameVariables._data[this._min_variableId];
		if (minuteValue >= 60) {
			console.error("🚨 发现异常分钟值:", minuteValue);
			var extraHours = Math.floor(minuteValue / 60);
			var correctedMinutes = minuteValue % 60;

			$gameVariables._data[this._min_variableId] = correctedMinutes;
			$gameVariables._data[this._hour_variableId] += extraHours;

			console.log("✅ 修复分钟值:", minuteValue, "→", correctedMinutes);
			console.log("✅ 增加小时数:", extraHours);
			fixed = true;
		}

		// 检查并修复小时值
		var hourValue = $gameVariables._data[this._hour_variableId];
		if (hourValue >= 24) {
			console.error("🚨 发现异常小时值:", hourValue);
			var extraDays = Math.floor(hourValue / 24);
			var correctedHours = hourValue % 24;

			$gameVariables._data[this._hour_variableId] = correctedHours;
			$gameVariables._data[this._day_variableId] += extraDays;

			console.log("✅ 修复小时值:", hourValue, "→", correctedHours);
			console.log("✅ 增加天数:", extraDays);
			fixed = true;
		}

		if (fixed) {
			// 强制刷新时间系统
			this.time_system_clear();
			this._refresh_window_time = true;

			console.log("🎉 紧急修复完成！");
			console.log("修复后时间:", this.formatTime24());

			// 显示修复消息
			if ($gameMessage && !$gameMessage.isBusy()) {
				$gameMessage.add("\\C[3]时间系统已修复！\\C[0]");
				$gameMessage.add("当前时间: " + this.formatTime24());
			}
		} else {
			console.log("✅ 时间值正常，无需修复");
		}

		return fixed;
	} catch (error) {
		console.error("❌ 紧急修复失败:", error);
		return false;
	}
};

//==============================
// * Validate All Time Values
//==============================
Game_System.prototype.validate_all_time_values = function() {
	console.log("=== 验证所有时间值 ===");

	var issues = [];

	// 检查分钟
	var minute = $gameVariables._data[this._min_variableId];
	if (minute >= 60 || minute < 0) {
		issues.push("分钟值异常: " + minute + " (应该在0-59之间)");
	}

	// 检查小时
	var hour = $gameVariables._data[this._hour_variableId];
	if (hour >= 24 || hour < 0) {
		issues.push("小时值异常: " + hour + " (应该在0-23之间)");
	}

	// 检查秒
	var second = $gameVariables._data[this._sec_variableId];
	if (second >= 6000 || second < 0) {
		issues.push("秒值异常: " + second + " (应该在0-5999之间)");
	}

	// 显示结果
	if (issues.length > 0) {
		console.error("🚨 发现时间值问题:");
		issues.forEach(function(issue) {
			console.error("  - " + issue);
		});

		console.log("建议运行: $gameSystem.emergency_time_fix()");
		return false;
	} else {
		console.log("✅ 所有时间值正常");
		console.log("当前时间:", this.formatTime24());
		return true;
	}
};

//==============================
// * Reset Time System To Normal
//==============================
Game_System.prototype.reset_time_system_to_normal = function() {
	console.log("=== 重置时间系统为正常状态 ===");

	try {
		// 1. 设置正常的时间值
		console.log("设置正常时间值...");

		// 设置为合理的初始时间：上午9:00
		$gameVariables._data[this._hour_variableId] = 9;
		$gameVariables._data[this._min_variableId] = 0;
		$gameVariables._data[this._sec_variableId] = 0;

		// 确保其他时间值也是正常的
		if (!$gameVariables._data[this._day_variableId] || $gameVariables._data[this._day_variableId] < 1) {
			$gameVariables._data[this._day_variableId] = 1;
		}
		if ($gameVariables._data[this._month_variableId] === undefined || $gameVariables._data[this._month_variableId] < 0) {
			$gameVariables._data[this._month_variableId] = 0; // 0表示1月
		}
		if (!$gameVariables._data[this._year_variableId] || $gameVariables._data[this._year_variableId] < 1) {
			$gameVariables._data[this._year_variableId] = 1;
		}
		if ($gameVariables._data[this._day_week_variableId] === undefined || $gameVariables._data[this._day_week_variableId] < 0) {
			$gameVariables._data[this._day_week_variableId] = 0; // 0表示周日
		}
		if ($gameVariables._data[this._season_variableId] === undefined || $gameVariables._data[this._season_variableId] < 0) {
			$gameVariables._data[this._season_variableId] = 0; // 0表示春季
		}

		console.log("✅ 时间值已重置为: " + this.formatTime24());

		// 2. 设置标准时间流速
		console.log("设置标准时间流速...");
		this.setTimeRatioPreset('STANDARD');

		// 3. 确保60进制设置正确
		console.log("确保60进制设置...");
		this._min_max = 60;
		this._hour_max = 24;

		// 4. 重置时间系统状态
		console.log("重置系统状态...");
		this._time_sys_active = true;
		// 窗口可见性根据插件参数设置
		this._time_window_visible = (String(Moghunter.timeWindow_mapDefaultVisible) === "true");
		this._refresh_window_time = true;

		// 5. 刷新所有相关系统
		this.time_system_clear();
		this.set_base_time_phase();

		console.log("🎉 时间系统重置完成！");
		console.log("当前时间:", this.formatTime24());
		console.log("时间流速:", this.getCurrentTimeRatioInfo().ratio);

		// 显示成功消息
		if ($gameMessage && !$gameMessage.isBusy()) {
			$gameMessage.add("\\C[3]时间系统已重置为正常状态！\\C[0]");
			$gameMessage.add("当前时间: " + this.formatTime24());
			$gameMessage.add("时间流速: 标准比例");
		}

		return true;
	} catch (error) {
		console.error("❌ 时间系统重置失败:", error);
		return false;
	}
};

//==============================
// * Get Plugin Parameter Time Ratio Info
//==============================
Game_System.prototype.getPluginParameterTimeRatioInfo = function() {
	var preset = Moghunter.time_ratio_preset;

	if (preset === 'CUSTOM') {
		var currentSpeed = Moghunter.time_speed;
		var realSecondsPerGameMinute = (currentSpeed * 2) / 60;
		return {
			preset: 'CUSTOM',
			name: '自定义',
			ratio: "1现实分钟 = " + (60 / realSecondsPerGameMinute).toFixed(1) + "游戏分钟",
			timeSpeed: currentSpeed,
			description: "使用自定义时间流动速度设置"
		};
	} else if (Game_System.TIME_RATIO_PRESETS[preset]) {
		var presetData = Game_System.TIME_RATIO_PRESETS[preset];
		return {
			preset: preset,
			name: presetData.name,
			ratio: presetData.ratio,
			timeSpeed: this.calculateTimeSpeedFromRatio(presetData.realSecondsPerGameMinute),
			description: presetData.description
		};
	} else {
		// 默认返回标准设置
		var standardData = Game_System.TIME_RATIO_PRESETS['STANDARD'];
		return {
			preset: 'STANDARD',
			name: standardData.name,
			ratio: standardData.ratio,
			timeSpeed: this.calculateTimeSpeedFromRatio(standardData.realSecondsPerGameMinute),
			description: standardData.description
		};
	}
};

//==============================
// * Apply Plugin Parameter Time Settings
//==============================
Game_System.prototype.applyPluginParameterTimeSettings = function() {
	console.log("=== 应用插件参数时间设置 ===");

	try {
		var preset = Moghunter.time_ratio_preset;
		MOG_TimeSystem_Log("插件参数时间比例预设:", preset);

		if (preset === 'CUSTOM') {
			// 使用自定义时间流动速度
			var customSpeed = Moghunter.time_speed;
			console.log("使用自定义时间流动速度:", customSpeed);
			this.setTimeSpeed(customSpeed);
		} else {
			// 使用预设的时间比例
			console.log("使用预设时间比例:", preset);
			this.setTimeRatioPreset(preset);
		}

		var info = this.getPluginParameterTimeRatioInfo();
		console.log("✅ 时间设置已应用:");
		console.log("  - 预设:", info.name);
		console.log("  - 比例:", info.ratio);
		console.log("  - 描述:", info.description);

		return true;
	} catch (error) {
		console.error("❌ 应用插件参数时间设置失败:", error);
		return false;
	}
};

//==============================
// * Test Time Speed Accuracy
//==============================
Game_System.prototype.test_time_speed_accuracy = function() {
	console.log("=== 测试时间流速准确性 ===");

	try {
		// 保存当前时间
		var originalSec = this.second();
		var originalMin = this.minute();
		var originalHour = this.hour();

		console.log("原始时间:", this.formatTime24());

		// 测试所有预设
		var presets = ['ULTRA_FAST', 'FAST', 'STANDARD', 'SLOW', 'REALISTIC'];

		for (var i = 0; i < presets.length; i++) {
			var preset = presets[i];
			var presetData = Game_System.TIME_RATIO_PRESETS[preset];

			console.log("\n--- 测试预设:", preset, "---");
			console.log("期望比例:", presetData.ratio);
			console.log("期望现实秒数每游戏分钟:", presetData.realSecondsPerGameMinute);

			// 计算时间速度
			var calculatedSpeed = this.calculateTimeSpeedFromRatio(presetData.realSecondsPerGameMinute);
			MOG_TimeSystem_Log("计算出的时间速度:", calculatedSpeed);

			// 设置时间速度
			this.setTimeSpeed(calculatedSpeed);

			// 获取实际信息
			var actualInfo = this.getCurrentTimeRatioInfo();
			console.log("实际时间速度:", actualInfo.timeSpeed);
			console.log("实际比例:", actualInfo.ratio);
			console.log("实际现实秒数每游戏分钟:", actualInfo.realSecondsPerGameMinute.toFixed(2));

			// 验证准确性
			var expectedRatio = 60 / presetData.realSecondsPerGameMinute;
			var actualRatio = actualInfo.gameMinutesPerRealMinute;
			var accuracy = Math.abs(expectedRatio - actualRatio) / expectedRatio * 100;

			console.log("期望游戏分钟每现实分钟:", expectedRatio.toFixed(2));
			console.log("实际游戏分钟每现实分钟:", actualRatio.toFixed(2));
			console.log("准确度:", (100 - accuracy).toFixed(1) + "%");

			if (accuracy > 5) {
				console.warn("⚠️ 准确度偏差较大:", accuracy.toFixed(1) + "%");
			} else {
				console.log("✅ 准确度良好");
			}
		}

		// 恢复原始时间
		$gameVariables._data[this._sec_variableId] = originalSec * 100;
		$gameVariables._data[this._min_variableId] = originalMin;
		$gameVariables._data[this._hour_variableId] = originalHour;

		console.log("\n✅ 时间流速准确性测试完成");
		console.log("恢复原始时间:", this.formatTime24());

		return true;
	} catch (error) {
		console.error("❌ 时间流速准确性测试失败:", error);
		return false;
	}
};

//==============================
// * Auto Apply Settings On Load
//==============================
var _alias_mog_timeSystem_onAfterLoad = DataManager.onLoad;
DataManager.onLoad = function(object) {
	_alias_mog_timeSystem_onAfterLoad.call(this, object);

	// 在数据加载后自动应用时间设置和修复异常时间
	if (object === $dataSystem && $gameSystem) {
		setTimeout(function() {
			try {
				// 首先自动修复异常时间值
				if ($gameSystem && $gameSystem.auto_fix_abnormal_time_values) {
					$gameSystem.auto_fix_abnormal_time_values();
				}

				// 然后应用时间设置
				if ($gameSystem && $gameSystem.safeAutoApplyTimeSettings) {
					console.log("=== 数据加载后自动应用时间设置 ===");
					$gameSystem.safeAutoApplyTimeSettings();
				}
			} catch (error) {
				console.error("数据加载后自动应用时间设置失败:", error);
			}
		}, 500); // 增加延迟确保系统完全初始化
	}
};

//==============================
// * Auto Apply Settings On Game Start
//==============================
var _alias_mog_timeSystem_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function() {
	_alias_mog_timeSystem_createGameObjects.call(this);

	// 在游戏对象创建后自动应用时间设置
	setTimeout(function() {
		try {
			if ($gameSystem && $gameSystem.safeAutoApplyTimeSettings) {
				MOG_TimeSystem_Log("=== 游戏开始时自动应用时间设置 ===");
				$gameSystem.safeAutoApplyTimeSettings();
			}
		} catch (error) {
			console.error("游戏开始时自动应用时间设置失败:", error);
		}
	}, 800); // 增加延迟确保系统完全初始化
};

//==============================
// * 测试时间进位修复
//==============================
Game_System.prototype.test_time_progression_fix = function() {
	console.log("=== 测试时间进位修复效果 ===");

	try {
		// 保存当前时间
		var originalHour = this.hour();
		var originalMinute = this.minute();

		console.log("原始时间:", this.formatTime24());

		// 测试1: 分钟进位 (12:59 → 13:00)
		console.log("\n1. 测试分钟进位 (12:59 → 13:00)");
		$gameVariables._data[this._hour_variableId] = 12;
		$gameVariables._data[this._min_variableId] = 59;
		console.log("设置时间为:", this.formatTime24());

		// 手动触发分钟进位
		console.log("触发分钟进位...");
		this.refresh_time(1, this._min_variableId);
		console.log("进位后时间:", this.formatTime24());

		if (this.hour() === 13 && this.minute() === 0) {
			console.log("✅ 分钟进位测试通过 - 直接从12:59跳到13:00");
		} else {
			console.log("❌ 分钟进位测试失败 - 实际结果:", this.hour() + ":" + this.minute());
		}

		// 测试2: 小时进位 (23:59 → 00:00)
		console.log("\n2. 测试小时进位 (23:59 → 00:00)");
		$gameVariables._data[this._hour_variableId] = 23;
		$gameVariables._data[this._min_variableId] = 59;
		var originalDay = this.day();
		console.log("设置时间为:", this.formatTime24(), "天数:", originalDay);

		// 手动触发分钟进位（会连锁触发小时进位）
		console.log("触发分钟进位...");
		this.refresh_time(1, this._min_variableId);
		console.log("进位后时间:", this.formatTime24(), "天数:", this.day());

		if (this.hour() === 0 && this.minute() === 0 && this.day() === originalDay + 1) {
			console.log("✅ 小时进位测试通过 - 正确跨天");
		} else {
			console.log("❌ 小时进位测试失败 - 实际结果:", this.hour() + ":" + this.minute(), "天数:", this.day());
		}

		// 测试3: 检查是否还有异常警告
		console.log("\n3. 检查异常警告");
		$gameVariables._data[this._hour_variableId] = 12;
		$gameVariables._data[this._min_variableId] = 30;
		console.log("设置正常时间:", this.formatTime24());

		var minute = this.minute();
		var hour = this.hour();
		console.log("获取时间值 - 小时:", hour, "分钟:", minute);

		if (minute < 60 && hour < 24) {
			console.log("✅ 时间值正常，无异常警告");
		} else {
			console.log("❌ 仍有异常时间值");
		}

		// 恢复原始时间
		$gameVariables._data[this._hour_variableId] = originalHour;
		$gameVariables._data[this._min_variableId] = originalMinute;
		console.log("\n恢复原始时间:", this.formatTime24());

		console.log("\n✅ 时间进位修复测试完成");
		console.log("修复效果: 时间进位应该直接跳转，不再出现中间状态");

		return true;
	} catch (error) {
		console.error("❌ 时间进位修复测试失败:", error);
		return false;
	}
};

//==============================
// * 立即修复异常时间值
//==============================
Game_System.prototype.fix_abnormal_time_immediately = function() {
	console.log("🚨 立即修复异常时间值");

	try {
		var fixed = false;

		// 检查并修复分钟值
		var currentMinute = $gameVariables._data[this._min_variableId] || 0;
		if (currentMinute >= 60) {
			console.log("修复异常分钟值:", currentMinute);

			var extraHours = Math.floor(currentMinute / 60);
			var correctedMinutes = currentMinute % 60;

			$gameVariables._data[this._min_variableId] = correctedMinutes;

			var currentHour = $gameVariables._data[this._hour_variableId] || 0;
			$gameVariables._data[this._hour_variableId] = currentHour + extraHours;

			console.log("分钟修正:", currentMinute, "→", correctedMinutes);
			console.log("小时增加:", extraHours, "新小时:", $gameVariables._data[this._hour_variableId]);
			fixed = true;
		}

		// 检查并修复小时值
		var currentHour = $gameVariables._data[this._hour_variableId] || 0;
		if (currentHour >= 24) {
			console.log("修复异常小时值:", currentHour);

			var extraDays = Math.floor(currentHour / 24);
			var correctedHours = currentHour % 24;

			$gameVariables._data[this._hour_variableId] = correctedHours;

			var currentDay = $gameVariables._data[this._day_variableId] || 1;
			$gameVariables._data[this._day_variableId] = currentDay + extraDays;

			console.log("小时修正:", currentHour, "→", correctedHours);
			console.log("天数增加:", extraDays, "新天数:", $gameVariables._data[this._day_variableId]);
			fixed = true;
		}

		// 强制刷新时间显示
		if (fixed) {
			this._refresh_window_time = true;
			console.log("✅ 异常时间值修复完成");
			console.log("当前时间:", this.formatTime24());
		} else {
			console.log("✅ 时间值正常，无需修复");
		}

		// 确保时间系统使用正确的最大值
		console.log("确保时间系统配置正确...");
		this._min_max = 60;
		this._hour_max = 24;
		console.log("分钟最大值:", this._min_max, "小时最大值:", this._hour_max);

		return true;
	} catch (error) {
		console.error("❌ 修复异常时间值失败:", error);
		return false;
	}
};

//==============================
// * 自动修复异常时间值 (核心函数)
//==============================
Game_System.prototype.auto_fix_abnormal_time_values = function() {
	// 静默修复，不输出日志（避免控制台刷屏）
	try {
		var needsRefresh = false;

		// 检查并修复分钟值
		var currentMinute = $gameVariables._data[this._min_variableId] || 0;
		if (currentMinute >= 60) {
			var extraHours = Math.floor(currentMinute / 60);
			var correctedMinutes = currentMinute % 60;

			$gameVariables._data[this._min_variableId] = correctedMinutes;

			var currentHour = $gameVariables._data[this._hour_variableId] || 0;
			$gameVariables._data[this._hour_variableId] = currentHour + extraHours;

			needsRefresh = true;
		}

		// 检查并修复小时值
		var currentHour = $gameVariables._data[this._hour_variableId] || 0;
		if (currentHour >= 24) {
			var extraDays = Math.floor(currentHour / 24);
			var correctedHours = currentHour % 24;

			$gameVariables._data[this._hour_variableId] = correctedHours;

			var currentDay = $gameVariables._data[this._day_variableId] || 1;
			$gameVariables._data[this._day_variableId] = currentDay + extraDays;

			needsRefresh = true;
		}

		// 确保时间系统配置正确
		if (!this._min_max || this._min_max !== 60) {
			this._min_max = 60;
		}
		if (!this._hour_max || this._hour_max !== 24) {
			this._hour_max = 24;
		}

		// 如果有修复，刷新显示
		if (needsRefresh) {
			this._refresh_window_time = true;
		}

		return needsRefresh;
	} catch (error) {
		// 静默处理错误，不影响游戏运行
		return false;
	}
};

//==============================
// * Debug Time Window Switch Sync (调试时间窗口开关同步)
//==============================
Game_System.prototype.debugTimeWindowSwitchSync = function() {
	console.log("=== 时间窗口开关同步调试 ===");

	// 基础信息
	console.log("1. 基础配置:");
	console.log("  - 时间显示状态开关ID:", Moghunter.timeWindow_displaySwitch);
	console.log("  - 开关系统存在:", !!$gameSwitches);

	if (!Moghunter.timeWindow_displaySwitch || !$gameSwitches) {
		console.log("❌ 开关系统未正确配置");
		return;
	}

	var switchId = Moghunter.timeWindow_displaySwitch;

	// 当前状态
	console.log("2. 当前状态:");
	console.log("  - 窗口内部状态:", this._time_window_visible);
	console.log("  - 开关", switchId, "状态:", $gameSwitches._data[switchId]);
	console.log("  - 跳过同步标志:", this._skipSwitchSync);

	// 状态一致性检查
	console.log("3. 一致性检查:");
	var isConsistent = (this._time_window_visible === $gameSwitches._data[switchId]);
	console.log("  - 状态一致:", isConsistent ? "✅" : "❌");

	if (!isConsistent) {
		console.log("  ⚠️ 检测到状态不一致!");
		console.log("  - 建议执行同步操作");
	}

	// 功能测试
	console.log("4. 功能测试:");
	console.log("  - 可以使用插件指令 sync_window_switch 手动同步");
	console.log("  - 可以使用插件指令 show_clock/hide_clock 测试联动");

	console.log("=== 调试信息结束 ===");
};

//==============================
// * Debug Time Speed Settings (调试时间速度设置)
//==============================
Game_System.prototype.debugTimeSpeedSettings = function() {
	console.log("=== 时间速度设置调试 ===");

	// 1. 插件参数信息
	console.log("1. 插件参数:");
	console.log("  - 时间比例预设:", Moghunter.time_ratio_preset);
	console.log("  - 自定义时间速度:", Moghunter.time_speed);

	// 2. 当前时间数据
	console.log("2. 当前时间数据:");
	console.log("  - _time_data[0] (时间速度):", this._time_data ? this._time_data[0] : "未定义");
	console.log("  - time_speed() 返回值:", this.time_speed ? this.time_speed() : "方法不存在");

	// 3. 预设数据验证
	console.log("3. 预设数据验证:");
	if (Game_System.TIME_RATIO_PRESETS) {
		var preset = Moghunter.time_ratio_preset;
		if (Game_System.TIME_RATIO_PRESETS[preset]) {
			var presetData = Game_System.TIME_RATIO_PRESETS[preset];
			console.log("  - 预设存在:", preset);
			console.log("  - 预设名称:", presetData.name);
			console.log("  - 目标比例:", presetData.ratio);
			console.log("  - 现实秒/游戏分钟:", presetData.realSecondsPerGameMinute);

			// 计算应该的时间速度
			var shouldBeSpeed = this.calculateTimeSpeedFromRatio(presetData.realSecondsPerGameMinute);
			console.log("  - 应该的时间速度:", shouldBeSpeed);
			console.log("  - 实际时间速度:", this.time_speed());
			console.log("  - 速度匹配:", Math.abs(shouldBeSpeed - this.time_speed()) < 0.1 ? "✅" : "❌");
		} else {
			console.log("  ❌ 预设不存在:", preset);
		}
	} else {
		console.log("  ❌ 预设数据未定义");
	}

	// 4. 时间流速测试
	console.log("4. 时间流速分析:");
	var currentSpeed = this.time_speed();
	if (currentSpeed) {
		var gameMinutesPerRealSecond = currentSpeed / 60;
		var realSecondsPerGameMinute = 60 / currentSpeed;
		var realMinutesPerGameHour = realSecondsPerGameMinute * 60 / 60;

		console.log("  - 每现实秒 = " + gameMinutesPerRealSecond.toFixed(3) + " 游戏分钟");
		console.log("  - 每游戏分钟 = " + realSecondsPerGameMinute.toFixed(1) + " 现实秒");
		console.log("  - 每游戏小时 = " + realMinutesPerGameHour.toFixed(1) + " 现实分钟");
	}

	// 5. 问题诊断
	console.log("5. 问题诊断:");
	var issues = [];

	if (!this._time_data || !Array.isArray(this._time_data)) {
		issues.push("_time_data 未正确初始化");
	}

	if (!this.time_speed || typeof this.time_speed !== 'function') {
		issues.push("time_speed 方法不存在");
	}

	if (Moghunter.time_ratio_preset !== 'CUSTOM' && (!Game_System.TIME_RATIO_PRESETS || !Game_System.TIME_RATIO_PRESETS[Moghunter.time_ratio_preset])) {
		issues.push("选择的预设不存在");
	}

	if (issues.length > 0) {
		console.log("  发现问题:");
		issues.forEach(function(issue, index) {
			console.log("  " + (index + 1) + ". ❌ " + issue);
		});
	} else {
		console.log("  ✅ 未发现明显问题");
	}

	console.log("=== 调试信息结束 ===");
};

//==============================
// * Fix Time Speed Settings (修复时间速度设置)
//==============================
Game_System.prototype.fixTimeSpeedSettings = function() {
	console.log("=== 修复时间速度设置 ===");

	try {
		// 1. 确保基础数据结构
		if (!this._time_data || !Array.isArray(this._time_data)) {
			this._time_data = [2, 0, -1, true, true]; // 默认速度2
			console.log("✅ 重新初始化 _time_data");
		}

		// 2. 重新应用时间设置
		console.log("重新应用时间设置...");
		this.autoApplyTimeSettings();

		// 3. 验证修复结果
		console.log("验证修复结果:");
		console.log("  - 当前时间速度:", this.time_speed());
		console.log("  - 预设:", Moghunter.time_ratio_preset);

		if (Moghunter.time_ratio_preset !== 'CUSTOM' && Game_System.TIME_RATIO_PRESETS && Game_System.TIME_RATIO_PRESETS[Moghunter.time_ratio_preset]) {
			var presetData = Game_System.TIME_RATIO_PRESETS[Moghunter.time_ratio_preset];
			var expectedSpeed = this.calculateTimeSpeedFromRatio(presetData.realSecondsPerGameMinute);
			console.log("  - 期望速度:", expectedSpeed);
			console.log("  - 速度匹配:", Math.abs(expectedSpeed - this.time_speed()) < 0.1 ? "✅" : "❌");
		}

		console.log("✅ 时间速度设置修复完成");

	} catch (error) {
		console.error("❌ 修复时间速度设置失败:", error);

		// 应用安全默认值
		try {
			this._time_data = [2, 0, -1, true, true];
			console.log("✅ 已应用安全默认设置");
		} catch (backupError) {
			console.error("❌ 连安全默认设置都失败了:", backupError);
		}
	}

//==============================
// * Is Night Time (检测是否为夜晚)
//==============================
Game_System.prototype.is_night_time = function() {
	try {
		// 安全检查：确保时间系统已初始化
		if (!this._time_data || !Array.isArray(this._time_data)) {
			console.warn("时间系统未初始化，无法检测夜晚");
			return false;
		}

		// 方法1：优先使用day_phase状态判断（最准确且一致）
		// 这确保了与时间系统核心逻辑的完全一致性
		var phase = this.day_phase();
		if (typeof phase === 'number' && !isNaN(phase)) {
			// 根据set_day_phase()的定义：3 = Night（夜晚）
			return (phase === 3);
		}

		// 方法2：备用方法 - 直接检查小时数
		// 使用与set_day_phase()完全一致的夜晚定义：20:00-03:59
		var hour = this.hour();
		if (typeof hour !== 'number' || isNaN(hour)) {
			console.warn("无法获取有效的小时数据");
			return false;
		}

		// 与set_day_phase()保持一致的夜晚定义
		return (hour >= 20 || hour < 4);
	} catch (error) {
		console.error("检测夜晚时段时出错:", error);
		return false;
	}
};

//==============================
// * Is Dark Time (检测是否为黑暗时段)
//==============================
Game_System.prototype.is_dark_time = function() {
	try {
		// 安全检查：确保时间系统已初始化
		if (!this._time_data || !Array.isArray(this._time_data)) {
			return false;
		}

		// 检查是否为黑暗时段（包括黄昏、夜晚、黎明）
		var phase = this.day_phase();
		if (typeof phase !== 'number' || isNaN(phase)) {
			return false;
		}

		return (phase === 2 || phase === 3 || phase === 4); // 黄昏、夜晚、黎明
	} catch (error) {
		console.error("检测黑暗时段时出错:", error);
		return false;
	}
};

//==============================
// * Debug Night Light System (调试夜晚照明系统)
//==============================
Game_System.prototype.debugNightLightSystem = function() {
	console.log("=== 夜晚照明系统调试 ===");

	// 1. 基础检查
	console.log("1. 基础检查:");
	console.log("  - $gameSystem存在:", !!$gameSystem);
	console.log("  - $gameMap存在:", !!$gameMap);
	console.log("  - $gamePlayer存在:", !!$gamePlayer);

	// 2. 插件参数
	console.log("2. 插件参数:");
	console.log("  - 启用夜晚照明:", Moghunter.nightLighting_enabled);
	console.log("  - 照明范围:", Moghunter.nightLighting_range);
	console.log("  - 照明亮度:", Moghunter.nightLighting_brightness);
	console.log("  - 照明颜色:", Moghunter.nightLighting_color);
	console.log("  - 照明渐变:", Moghunter.nightLighting_gradient);
	console.log("  - 定位模式:", Moghunter.nightLighting_positionMode);
	console.log("  - X偏移:", Moghunter.nightLighting_offsetX);
	console.log("  - Y偏移:", Moghunter.nightLighting_offsetY);

	// 3. 时间系统状态
	console.log("3. 时间系统状态:");
	console.log("  - _time_data存在:", !!(this._time_data && Array.isArray(this._time_data)));
	console.log("  - 时间数据:", this._time_data);

	// 4. 时间检测方法
	console.log("4. 时间检测方法:");
	console.log("  - is_night_time方法存在:", typeof this.is_night_time === 'function');
	console.log("  - hour方法存在:", typeof this.hour === 'function');
	console.log("  - day_phase方法存在:", typeof this.day_phase === 'function');

	// 5. 当前时间信息
	try {
		console.log("5. 当前时间信息:");
		if (typeof this.hour === 'function') {
			console.log("  - 当前小时:", this.hour());
		}
		if (typeof this.day_phase === 'function') {
			console.log("  - 当前时段:", this.day_phase());
		}
		if (typeof this.is_night_time === 'function') {
			console.log("  - 是否夜晚:", this.is_night_time());
		}
	} catch (error) {
		console.log("  - 获取时间信息时出错:", error);
	}

	// 6. 夜晚照明精灵状态
	console.log("6. 夜晚照明精灵状态:");
	if (SceneManager._scene && SceneManager._scene._spriteset && SceneManager._scene._spriteset._nightLight) {
		var nightLight = SceneManager._scene._spriteset._nightLight;
		console.log("  - 夜晚照明精灵存在:", true);
		console.log("  - 可见性:", nightLight.visible);
		console.log("  - 透明度:", nightLight.opacity);
		console.log("  - 目标透明度:", nightLight._targetOpacity);
		console.log("  - 初始化延迟:", nightLight._initDelay);
	} else {
		console.log("  - 夜晚照明精灵不存在");
	}

	console.log("=== 调试信息结束 ===");
};
};

//=============================================================================
// ** Night Lighting System (夜晚照明系统)
//=============================================================================

//==============================
// * Sprite_NightLight (夜晚照明精灵)
//==============================
function Sprite_NightLight() {
    this.initialize.apply(this, arguments);
}

Sprite_NightLight.prototype = Object.create(Sprite.prototype);
Sprite_NightLight.prototype.constructor = Sprite_NightLight;

//==============================
// * Initialize
//==============================
Sprite_NightLight.prototype.initialize = function() {
    Sprite.prototype.initialize.call(this);
    this.createLightBitmap();
    this.setupProperties();
    this._lastPlayerX = -1;
    this._lastPlayerY = -1;
    this._fadeSpeed = 0.05;
    this._targetOpacity = 0;
    this.visible = false;
};

//==============================
// * Create Light Bitmap
//==============================
Sprite_NightLight.prototype.createLightBitmap = function() {
    var range = Moghunter.nightLighting_range;
    var size = range * 2;

    this.bitmap = new Bitmap(size, size);
    this.anchor.x = 0.5;
    this.anchor.y = 0.5;

    this.drawLightEffect();
};

//==============================
// * Draw Light Effect
//==============================
Sprite_NightLight.prototype.drawLightEffect = function() {
    var range = Moghunter.nightLighting_range;
    var centerX = range;
    var centerY = range;
    var color = Moghunter.nightLighting_color;
    var brightness = Moghunter.nightLighting_brightness;
    var useGradient = String(Moghunter.nightLighting_gradient) === 'true';

    // 清除之前的内容
    this.bitmap.clear();

    if (useGradient) {
        // 创建径向渐变效果
        this.drawRadialGradient(centerX, centerY, range, color, brightness);
    } else {
        // 创建简单的圆形光照
        this.drawSimpleCircle(centerX, centerY, range, color, brightness);
    }
};

//==============================
// * Draw Radial Gradient
//==============================
Sprite_NightLight.prototype.drawRadialGradient = function(centerX, centerY, range, color, brightness) {
    var context = this.bitmap._context;
    var gradient = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, range);

    // 将十六进制颜色转换为RGB
    var rgb = this.hexToRgb(color);
    var innerAlpha = brightness;
    var outerAlpha = 0;

    gradient.addColorStop(0, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + innerAlpha + ')');
    gradient.addColorStop(0.7, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + (innerAlpha * 0.5) + ')');
    gradient.addColorStop(1, 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + outerAlpha + ')');

    context.fillStyle = gradient;
    context.fillRect(0, 0, this.bitmap.width, this.bitmap.height);
    this.bitmap._setDirty();
};

//==============================
// * Draw Simple Circle
//==============================
Sprite_NightLight.prototype.drawSimpleCircle = function(centerX, centerY, range, color, brightness) {
    var context = this.bitmap._context;
    var rgb = this.hexToRgb(color);

    context.fillStyle = 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + brightness + ')';
    context.beginPath();
    context.arc(centerX, centerY, range, 0, Math.PI * 2);
    context.fill();
    this.bitmap._setDirty();
};

//==============================
// * Hex To RGB
//==============================
Sprite_NightLight.prototype.hexToRgb = function(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : {r: 255, g: 255, b: 153}; // 默认暖黄色
};

//==============================
// * Setup Properties
//==============================
Sprite_NightLight.prototype.setupProperties = function() {
    this.blendMode = PIXI.BLEND_MODES.ADD; // 使用加法混合模式
    this.opacity = 0;
    this.z = 1; // 确保在角色上方
};

//==============================
// * Update
//==============================
Sprite_NightLight.prototype.update = function() {
    Sprite.prototype.update.call(this);
    this.updatePosition();
    this.updateVisibility();
    this.updateOpacity();
};

//==============================
// * Update Position
//==============================
Sprite_NightLight.prototype.updatePosition = function() {
    if (!$gamePlayer) {
        return;
    }

    var position = this.calculatePlayerCenterPosition();
    var playerX = position.x;
    var playerY = position.y;

    // 只有当玩家位置发生变化时才更新
    if (this._lastPlayerX !== playerX || this._lastPlayerY !== playerY) {
        this.x = playerX;
        this.y = playerY;
        this._lastPlayerX = playerX;
        this._lastPlayerY = playerY;
    }
};

//==============================
// * Calculate Player Center Position
//==============================
Sprite_NightLight.prototype.calculatePlayerCenterPosition = function() {
    var mode = Moghunter.nightLighting_positionMode;
    var baseX = $gamePlayer.screenX();
    var baseY = $gamePlayer.screenY();

    switch (mode) {
        case 'precise':
            return this.getPreciseCenterPosition(baseX, baseY);
        case 'feet':
            return this.getFeetPosition(baseX, baseY);
        case 'head':
            return this.getHeadPosition(baseX, baseY);
        case 'custom':
            return this.getCustomPosition(baseX, baseY);
        default:
            return this.getPreciseCenterPosition(baseX, baseY);
    }
};

//==============================
// * Get Precise Center Position
//==============================
Sprite_NightLight.prototype.getPreciseCenterPosition = function(baseX, baseY) {
    var playerSprite = this.getPlayerSprite();

    if (playerSprite && playerSprite.bitmap) {
        // 获取角色精灵的实际尺寸
        var spriteHeight = this.getCharacterSpriteHeight(playerSprite);
        var spriteWidth = this.getCharacterSpriteWidth(playerSprite);

        // 计算视觉中心点
        var centerX = baseX;
        var centerY = baseY - (spriteHeight * 0.4); // 稍微偏上，更符合视觉中心

        return { x: centerX, y: centerY };
    } else {
        // 后备方案：使用估算的角色中心
        return { x: baseX, y: baseY - 20 };
    }
};

//==============================
// * Get Feet Position
//==============================
Sprite_NightLight.prototype.getFeetPosition = function(baseX, baseY) {
    // 脚部位置（角色底部）
    return { x: baseX, y: baseY };
};

//==============================
// * Get Head Position
//==============================
Sprite_NightLight.prototype.getHeadPosition = function(baseX, baseY) {
    var playerSprite = this.getPlayerSprite();

    if (playerSprite && playerSprite.bitmap) {
        var spriteHeight = this.getCharacterSpriteHeight(playerSprite);
        var headY = baseY - spriteHeight + 10; // 头部位置
        return { x: baseX, y: headY };
    } else {
        // 后备方案
        return { x: baseX, y: baseY - 40 };
    }
};

//==============================
// * Get Custom Position
//==============================
Sprite_NightLight.prototype.getCustomPosition = function(baseX, baseY) {
    var offsetX = Moghunter.nightLighting_offsetX;
    var offsetY = Moghunter.nightLighting_offsetY;

    return {
        x: baseX + offsetX,
        y: baseY + offsetY
    };
};

//==============================
// * Get Player Sprite
//==============================
Sprite_NightLight.prototype.getPlayerSprite = function() {
    try {
        // 尝试从当前场景获取玩家精灵
        if (SceneManager._scene &&
            SceneManager._scene._spriteset &&
            SceneManager._scene._spriteset._characterSprites) {

            var characterSprites = SceneManager._scene._spriteset._characterSprites;

            // 查找玩家精灵（通常是第一个）
            for (var i = 0; i < characterSprites.length; i++) {
                if (characterSprites[i]._character === $gamePlayer) {
                    return characterSprites[i];
                }
            }
        }

        return null;
    } catch (error) {
        console.warn("获取玩家精灵失败:", error);
        return null;
    }
};

//==============================
// * Get Character Sprite Height
//==============================
Sprite_NightLight.prototype.getCharacterSpriteHeight = function(sprite) {
    try {
        if (sprite && sprite.bitmap && sprite.bitmap.isReady()) {
            // 获取角色图块的高度
            var patternHeight = sprite.patternHeight ? sprite.patternHeight() : 48;
            return patternHeight;
        }

        // 默认角色高度
        return 48;
    } catch (error) {
        return 48;
    }
};

//==============================
// * Get Character Sprite Width
//==============================
Sprite_NightLight.prototype.getCharacterSpriteWidth = function(sprite) {
    try {
        if (sprite && sprite.bitmap && sprite.bitmap.isReady()) {
            // 获取角色图块的宽度
            var patternWidth = sprite.patternWidth ? sprite.patternWidth() : 32;
            return patternWidth;
        }

        // 默认角色宽度
        return 32;
    } catch (error) {
        return 32;
    }
};

//==============================
// * Update Visibility
//==============================
Sprite_NightLight.prototype.updateVisibility = function() {
    // 添加初始化延迟，确保游戏系统完全加载
    if (!this._initDelay) {
        this._initDelay = 0;
    }

    this._initDelay++;

    // 等待60帧（1秒）后再开始检测
    if (this._initDelay < 60) {
        this._targetOpacity = 0;
        this.visible = false;
        return;
    }

    var shouldShow = this.shouldShowLight();
    this._targetOpacity = shouldShow ? 255 : 0;
    this.visible = shouldShow || this.opacity > 0;
};

//==============================
// * Should Show Light
//==============================
Sprite_NightLight.prototype.shouldShowLight = function() {
    // 检查是否启用夜晚照明
    if (String(Moghunter.nightLighting_enabled) !== 'true') {
        return false;
    }

    // 检查是否在地图场景
    if (!$gameMap || !$gamePlayer) {
        return false;
    }

    // 安全检查：确保$gameSystem存在且已初始化
    if (!$gameSystem) {
        return false;
    }

    // 检查是否为夜晚时段（使用安全的检测方法）
    if (!this.isNightTimeSafe()) {
        return false;
    }

    return true;
};

//==============================
// * Is Night Time Safe (安全的夜晚检测)
//==============================
Sprite_NightLight.prototype.isNightTimeSafe = function() {
    try {
        // 安全检查：确保$gameSystem存在
        if (!$gameSystem) {
            console.warn("夜晚照明：$gameSystem不存在");
            return false;
        }

        // 方法1：优先使用时间系统的day_phase状态判断（最准确）
        if (typeof $gameSystem.day_phase === 'function') {
            var phase = $gameSystem.day_phase();
            if (typeof phase === 'number' && !isNaN(phase)) {
                // 根据时间系统定义：3 = Night（夜晚）
                // 这是最准确的方法，因为它反映了时间系统的实际状态
                return (phase === 3);
            }
        }

        // 方法2：使用插件的专用is_night_time方法
        if (typeof $gameSystem.is_night_time === 'function') {
            return $gameSystem.is_night_time();
        }

        // 方法3：使用hour()方法，按照时间系统的夜晚定义检测
        if (typeof $gameSystem.hour === 'function') {
            var hour = $gameSystem.hour();
            if (typeof hour === 'number' && !isNaN(hour)) {
                // 使用与set_day_phase()一致的夜晚定义：20:00-03:59
                // 这确保了与时间系统核心逻辑的一致性
                return (hour >= 20 || hour < 4);
            }
        }

        // 方法4：直接从时间数据检测（备用方法）
        if ($gameSystem._time_data && Array.isArray($gameSystem._time_data)) {
            var hourVariableId = $gameSystem._hour_variableId;
            if (hourVariableId && $gameVariables && $gameVariables._data) {
                var hour = $gameVariables._data[hourVariableId];
                if (typeof hour === 'number' && !isNaN(hour)) {
                    // 使用与时间系统一致的夜晚定义
                    return (hour >= 20 || hour < 4);
                }
            }
        }

        // 如果所有方法都失败，返回false（不显示照明）
        console.warn("夜晚照明：无法检测时间状态，照明已禁用");
        return false;

    } catch (error) {
        console.error("夜晚照明：时间检测出错", error);
        return false;
    }
};

//==============================
// * Update Opacity
//==============================
Sprite_NightLight.prototype.updateOpacity = function() {
    if (this.opacity !== this._targetOpacity) {
        if (this.opacity < this._targetOpacity) {
            this.opacity = Math.min(this.opacity + (255 * this._fadeSpeed), this._targetOpacity);
        } else {
            this.opacity = Math.max(this.opacity - (255 * this._fadeSpeed), this._targetOpacity);
        }
    }
};

//==============================
// * Refresh Light Settings
//==============================
Sprite_NightLight.prototype.refreshLightSettings = function() {
    this.createLightBitmap();
    console.log("夜晚照明设置已刷新");
};

//=============================================================================
// ** Spriteset_Map Integration (地图精灵集成)
//=============================================================================

//==============================
// * Spriteset_Map - Create Characters (重写)
//==============================
var _alias_mog_nightlight_spriteset_createCharacters = Spriteset_Map.prototype.createCharacters;
Spriteset_Map.prototype.createCharacters = function() {
    _alias_mog_nightlight_spriteset_createCharacters.call(this);
    this.createNightLight();
};

//==============================
// * Create Night Light
//==============================
Spriteset_Map.prototype.createNightLight = function() {
    this._nightLight = new Sprite_NightLight();
    this._tilemap.addChild(this._nightLight);
    MOG_TimeSystem_Log("夜晚照明系统已初始化");
};

//==============================
// * Spriteset_Map - Update (重写)
//==============================
var _alias_mog_nightlight_spriteset_update = Spriteset_Map.prototype.update;
Spriteset_Map.prototype.update = function() {
    _alias_mog_nightlight_spriteset_update.call(this);
    this.updateNightLight();
};

//==============================
// * Update Night Light
//==============================
Spriteset_Map.prototype.updateNightLight = function() {
    if (this._nightLight) {
        this._nightLight.update();
    }
};

//==============================
// * Refresh Night Light Settings
//==============================
Spriteset_Map.prototype.refreshNightLightSettings = function() {
    if (this._nightLight) {
        this._nightLight.refreshLightSettings();
    }
};

//=============================================================================
// ** 参数快照管理系统 (Parameter Snapshot Management System)
//=============================================================================

//==============================
// * Initialize Parameter Snapshot Manager (初始化参数快照管理器)
//==============================
Game_System.prototype.initialize_parameter_snapshot_manager = function() {
	try {
		MOG_TimeSystem_Log("🔧 初始化参数快照管理器...");

		// 参数快照管理器配置
		this._parameter_snapshot_manager = {
			// 基础配置
			enabled: true,
			auto_check_interval: 30000, // 30秒自动检查间隔
			last_check_time: 0,
			change_detection_tolerance: 1, // 变化检测容差

			// 快照数据
			current_snapshot: null,
			previous_snapshot: null,

			// 检测配置
			detection_config: {
				check_phase_tones: true,      // 检查时间段色调
				check_seasonal_tones: true,   // 检查季节色调
				check_system_settings: true,  // 检查系统设置
				check_map_settings: true      // 检查地图设置
			},

			// 更新策略
			update_strategy: {
				auto_update_enabled: true,    // 启用自动更新
				batch_update_enabled: true,   // 启用批量更新
				immediate_apply: true,        // 立即应用变化
				force_update_threshold: 5     // 强制更新阈值
			},

			// 统计信息
			statistics: {
				total_checks: 0,
				changes_detected: 0,
				updates_applied: 0,
				last_change_time: 0
			}
		};

		// 创建初始快照
		this.create_initial_parameter_snapshot();

		MOG_TimeSystem_Log("✅ 参数快照管理器初始化完成");

	} catch (error) {
		console.error("❌ 初始化参数快照管理器失败:", error);
	}
};

//==============================
// * Create Initial Parameter Snapshot (创建初始参数快照)
//==============================
Game_System.prototype.create_initial_parameter_snapshot = function() {
	try {
		var snapshot = this.create_parameter_snapshot();
		if (snapshot) {
			this._parameter_snapshot_manager.current_snapshot = snapshot;
			this._parameter_snapshot_manager.previous_snapshot = null;
			MOG_TimeSystem_Log("📋 初始参数快照已创建");
		}
	} catch (error) {
		console.error("❌ 创建初始参数快照失败:", error);
	}
};

//==============================
// * Create Parameter Snapshot (创建参数快照)
//==============================
Game_System.prototype.create_parameter_snapshot = function() {
	try {
		var snapshot = {
			timestamp: Date.now(),
			version: "1.0",

			// 时间段色调参数
			phase_tones: {
				sunset: String(Moghunter.parameters['日落色调'] || ""),
				day: String(Moghunter.parameters['白天色调'] || ""),
				dusk: String(Moghunter.parameters['黄昏色调'] || ""),
				night: String(Moghunter.parameters['午夜色调'] || ""),
				dawn: String(Moghunter.parameters['黎明色调'] || ""),
				sunrise: String(Moghunter.parameters['日出色调'] || "")
			},

			// 季节色调参数
			seasonal_tones: {
				spring: String(Moghunter.parameters['春季色调修正'] || ""),
				summer: String(Moghunter.parameters['夏季色调修正'] || ""),
				autumn: String(Moghunter.parameters['秋季色调修正'] || ""),
				winter: String(Moghunter.parameters['冬季色调修正'] || "")
			},

			// 系统设置
			system_settings: {
				seasonal_enabled: String(Moghunter.parameters['启用季节色调'] || 'true'),
				seasonal_intensity: String(Moghunter.parameters['季节色调强度'] || '70'),
				tint_enabled: String(Moghunter.parameters['是否使用色调变换'] || 'true'),
				time_active: String(Moghunter.parameters['是否默认运行'] || 'true')
			},

			// 计算快照的哈希值用于快速比较
			hash: null
		};

		// 计算快照哈希
		snapshot.hash = this.calculate_snapshot_hash(snapshot);

		return snapshot;

	} catch (error) {
		console.error("❌ 创建参数快照失败:", error);
		return null;
	}
};

//==============================
// * Calculate Snapshot Hash (计算快照哈希值)
//==============================
Game_System.prototype.calculate_snapshot_hash = function(snapshot) {
	try {
		// 将所有参数值连接成字符串
		var hashString = "";

		// 添加时间段色调
		for (var phase in snapshot.phase_tones) {
			hashString += phase + ":" + snapshot.phase_tones[phase] + ";";
		}

		// 添加季节色调
		for (var season in snapshot.seasonal_tones) {
			hashString += season + ":" + snapshot.seasonal_tones[season] + ";";
		}

		// 添加系统设置
		for (var setting in snapshot.system_settings) {
			hashString += setting + ":" + snapshot.system_settings[setting] + ";";
		}

		// 简单哈希算法
		var hash = 0;
		for (var i = 0; i < hashString.length; i++) {
			var char = hashString.charCodeAt(i);
			hash = ((hash << 5) - hash) + char;
			hash = hash & hash; // 转换为32位整数
		}

		return hash;

	} catch (error) {
		console.error("❌ 计算快照哈希失败:", error);
		return 0;
	}
};

//==============================
// * Compare Parameter Snapshots (比较参数快照)
//==============================
Game_System.prototype.compare_parameter_snapshots = function(snapshot1, snapshot2) {
	try {
		if (!snapshot1 || !snapshot2) {
			return {
				has_changes: true,
				change_type: "missing_snapshot",
				changes: [],
				severity: "high"
			};
		}

		// 快速哈希比较
		if (snapshot1.hash === snapshot2.hash) {
			return {
				has_changes: false,
				change_type: "no_change",
				changes: [],
				severity: "none"
			};
		}

		var changes = [];
		var severity = "low";

		// 比较时间段色调
		for (var phase in snapshot1.phase_tones) {
			if (snapshot1.phase_tones[phase] !== snapshot2.phase_tones[phase]) {
				changes.push({
					category: "phase_tone",
					parameter: phase,
					old_value: snapshot1.phase_tones[phase],
					new_value: snapshot2.phase_tones[phase]
				});
				severity = "medium";
			}
		}

		// 比较季节色调
		for (var season in snapshot1.seasonal_tones) {
			if (snapshot1.seasonal_tones[season] !== snapshot2.seasonal_tones[season]) {
				changes.push({
					category: "seasonal_tone",
					parameter: season,
					old_value: snapshot1.seasonal_tones[season],
					new_value: snapshot2.seasonal_tones[season]
				});
				severity = "medium";
			}
		}

		// 比较系统设置
		for (var setting in snapshot1.system_settings) {
			if (snapshot1.system_settings[setting] !== snapshot2.system_settings[setting]) {
				changes.push({
					category: "system_setting",
					parameter: setting,
					old_value: snapshot1.system_settings[setting],
					new_value: snapshot2.system_settings[setting]
				});
				severity = "high";
			}
		}

		return {
			has_changes: changes.length > 0,
			change_type: changes.length > 5 ? "major_change" : "minor_change",
			changes: changes,
			severity: severity
		};

	} catch (error) {
		console.error("❌ 比较参数快照失败:", error);
		return {
			has_changes: true,
			change_type: "comparison_error",
			changes: [],
			severity: "high"
		};
	}
};

//==============================
// * Check Parameter Changes (检查参数变化)
//==============================
Game_System.prototype.check_parameter_changes = function() {
	try {
		// 检查是否启用自动检测
		if (!this._parameter_snapshot_manager || !this._parameter_snapshot_manager.enabled) {
			return null;
		}

		// 检查时间间隔
		var currentTime = Date.now();
		var timeSinceLastCheck = currentTime - this._parameter_snapshot_manager.last_check_time;

		if (timeSinceLastCheck < this._parameter_snapshot_manager.auto_check_interval) {
			return null; // 还未到检查时间
		}

		// 更新检查时间
		this._parameter_snapshot_manager.last_check_time = currentTime;
		this._parameter_snapshot_manager.statistics.total_checks++;

		// 创建新快照
		var newSnapshot = this.create_parameter_snapshot();
		if (!newSnapshot) {
			return null;
		}

		// 比较快照
		var comparison = this.compare_parameter_snapshots(
			this._parameter_snapshot_manager.current_snapshot,
			newSnapshot
		);

		if (comparison.has_changes) {
			console.log("📊 检测到参数变化:", comparison.changes.length + "个变化");

			// 更新快照
			this._parameter_snapshot_manager.previous_snapshot = this._parameter_snapshot_manager.current_snapshot;
			this._parameter_snapshot_manager.current_snapshot = newSnapshot;

			// 更新统计
			this._parameter_snapshot_manager.statistics.changes_detected++;
			this._parameter_snapshot_manager.statistics.last_change_time = currentTime;
		}

		return comparison;

	} catch (error) {
		console.error("❌ 检查参数变化失败:", error);
		return null;
	}
};

//=============================================================================
// ** 自动化参数更新系统 (Automated Parameter Update System)
//=============================================================================

//==============================
// * Auto Update Parameters (自动更新参数)
//==============================
Game_System.prototype.auto_update_parameters = function(comparison) {
	try {
		if (!comparison || !comparison.has_changes) {
			return false;
		}

		console.log("🔄 开始自动更新参数...");

		// 根据变化严重程度决定更新策略
		var updateStrategy = this.determine_update_strategy(comparison);

		if (updateStrategy === "full_update") {
			return this.perform_full_parameter_update();
		} else if (updateStrategy === "incremental_update") {
			return this.perform_incremental_parameter_update(comparison.changes);
		} else {
			console.log("⏭️ 跳过参数更新");
			return false;
		}

	} catch (error) {
		console.error("❌ 自动更新参数失败:", error);
		return false;
	}
};

//==============================
// * Determine Update Strategy (确定更新策略)
//==============================
Game_System.prototype.determine_update_strategy = function(comparison) {
	try {
		// 检查是否有系统设置变化
		var hasSystemChanges = comparison.changes.some(function(change) {
			return change.category === "system_setting";
		});

		// 检查变化数量
		var changeCount = comparison.changes.length;
		var threshold = this._parameter_snapshot_manager.update_strategy.force_update_threshold;

		if (hasSystemChanges || changeCount >= threshold) {
			return "full_update";
		} else if (changeCount > 0) {
			return "incremental_update";
		} else {
			return "skip_update";
		}

	} catch (error) {
		console.error("❌ 确定更新策略失败:", error);
		return "full_update"; // 默认使用完整更新
	}
};

//==============================
// * Perform Full Parameter Update (执行完整参数更新)
//==============================
Game_System.prototype.perform_full_parameter_update = function() {
	try {
		console.log("🔄 执行完整参数更新...");

		// 重新初始化色调系统
		this.setup_tone_tm();
		this.setup_seasonal_tone();

		// 立即应用当前色调
		this.apply_current_tone_immediately();

		// 更新统计
		this._parameter_snapshot_manager.statistics.updates_applied++;

		console.log("✅ 完整参数更新完成");
		return true;

	} catch (error) {
		console.error("❌ 执行完整参数更新失败:", error);
		return false;
	}
};

//==============================
// * Perform Incremental Parameter Update (执行增量参数更新)
//==============================
Game_System.prototype.perform_incremental_parameter_update = function(changes) {
	try {
		console.log("🔄 执行增量参数更新...");

		var updated = false;

		for (var i = 0; i < changes.length; i++) {
			var change = changes[i];

			if (change.category === "phase_tone") {
				this.update_single_phase_tone(change.parameter, change.new_value);
				updated = true;
			} else if (change.category === "seasonal_tone") {
				this.update_single_seasonal_tone(change.parameter, change.new_value);
				updated = true;
			}
		}

		if (updated) {
			// 立即应用当前色调
			this.apply_current_tone_immediately();

			// 更新统计
			this._parameter_snapshot_manager.statistics.updates_applied++;

			console.log("✅ 增量参数更新完成");
		}

		return updated;

	} catch (error) {
		console.error("❌ 执行增量参数更新失败:", error);
		return false;
	}
};

//==============================
// * Update Single Phase Tone (更新单个时间段色调)
//==============================
Game_System.prototype.update_single_phase_tone = function(phaseName, newValue) {
	try {
		var phaseIndex = this.get_phase_index_by_name(phaseName);
		if (phaseIndex >= 0 && phaseIndex < 6) {
			// 清空原有数据
			this._day_phase_tone[phaseIndex] = [];
			// 设置新值
			this.set_time_var(this._day_phase_tone[phaseIndex], newValue, 1);
			console.log("🎨 更新时间段色调:", phaseName, "->", newValue);
		}
	} catch (error) {
		console.error("❌ 更新单个时间段色调失败:", error);
	}
};

//==============================
// * Update Single Seasonal Tone (更新单个季节色调)
//==============================
Game_System.prototype.update_single_seasonal_tone = function(seasonName, newValue) {
	try {
		var seasonIndex = this.get_season_index_by_name(seasonName);
		if (seasonIndex >= 0 && seasonIndex < 4) {
			// 清空原有数据
			this._season_tone_modifier[seasonIndex] = [];
			// 设置新值
			this.set_time_var(this._season_tone_modifier[seasonIndex], newValue, 1);
			console.log("🌿 更新季节色调:", seasonName, "->", newValue);
		}
	} catch (error) {
		console.error("❌ 更新单个季节色调失败:", error);
	}
};

//==============================
// * Get Phase Index By Name (根据名称获取时间段索引)
//==============================
Game_System.prototype.get_phase_index_by_name = function(phaseName) {
	var phaseMap = {
		"sunset": 0,
		"day": 1,
		"dusk": 2,
		"night": 3,
		"dawn": 4,
		"sunrise": 5
	};
	return phaseMap[phaseName] !== undefined ? phaseMap[phaseName] : -1;
};

//==============================
// * Get Season Index By Name (根据名称获取季节索引)
//==============================
Game_System.prototype.get_season_index_by_name = function(seasonName) {
	var seasonMap = {
		"spring": 0,
		"summer": 1,
		"autumn": 2,
		"winter": 3
	};
	return seasonMap[seasonName] !== undefined ? seasonMap[seasonName] : -1;
};

//=============================================================================
// ** 自动触发钩子系统 (Auto-Trigger Hook System)
//=============================================================================

//==============================
// * Hook: DataManager.setupNewGame (钩子：新游戏设置)
//==============================
var _alias_auto_tone_setupNewGame = DataManager.setupNewGame;
DataManager.setupNewGame = function() {
	_alias_auto_tone_setupNewGame.call(this);

	// 新游戏开始时初始化参数快照管理器
	setTimeout(function() {
		if ($gameSystem && $gameSystem.initialize_parameter_snapshot_manager) {
			$gameSystem.initialize_parameter_snapshot_manager();
			MOG_TimeSystem_Log("🎮 新游戏：参数快照管理器已初始化");
		}
	}, 200);
};

//==============================
// * Hook: DataManager.extractSaveContents (钩子：读取存档)
//==============================
var _alias_auto_tone_extractSaveContents = DataManager.extractSaveContents;
DataManager.extractSaveContents = function(contents) {
	_alias_auto_tone_extractSaveContents.call(this, contents);

	// 存档读取后强制使用插件参数
	setTimeout(function() {
		if ($gameSystem && $gameSystem.force_reload_plugin_parameters_on_load) {
			$gameSystem.force_reload_plugin_parameters_on_load();
		}
	}, 300);
};

//==============================
// * Hook: Scene_Map.prototype.start (钩子：地图场景启动)
//==============================
var _alias_auto_tone_sceneMapStart = Scene_Map.prototype.start;
Scene_Map.prototype.start = function() {
	_alias_auto_tone_sceneMapStart.call(this);

	// 地图场景启动时检查参数
	if ($gameSystem && $gameSystem.check_parameter_changes_on_map_start) {
		$gameSystem.check_parameter_changes_on_map_start();
	}
};

//==============================
// * Hook: Game_Map.prototype.setup (钩子：地图设置)
//==============================
var _alias_auto_tone_gameMapSetup = Game_Map.prototype.setup;
Game_Map.prototype.setup = function(mapId) {
	_alias_auto_tone_gameMapSetup.call(this, mapId);

	// 地图切换时检查参数
	if ($gameSystem && $gameSystem.check_parameter_changes_on_map_change) {
		$gameSystem.check_parameter_changes_on_map_change();
	}
};

//==============================
// * Force Reload Plugin Parameters On Load (存档加载时强制重新读取插件参数)
//==============================
Game_System.prototype.force_reload_plugin_parameters_on_load = function() {
	try {
		MOG_TimeSystem_Log("📂 存档加载：强制重新读取插件参数...");

		// 强制重新初始化色调系统，忽略存档中的旧数据
		this.force_reinitialize_tone_system_from_plugin_parameters();

		// 确保参数快照管理器存在
		if (!this._parameter_snapshot_manager) {
			this.initialize_parameter_snapshot_manager();
		} else {
			// 更新快照以反映新的参数状态
			this.update_parameter_snapshot_after_force_reload();
		}

		// 立即应用当前色调
		this.apply_current_tone_immediately();

		MOG_TimeSystem_Log("✅ 存档加载：强制参数重新读取完成");

	} catch (error) {
		console.error("❌ 存档加载时强制重新读取插件参数失败:", error);
	}
};

//==============================
// * Force Reinitialize Tone System From Plugin Parameters (从插件参数强制重新初始化色调系统)
//==============================
Game_System.prototype.force_reinitialize_tone_system_from_plugin_parameters = function() {
	try {
		MOG_TimeSystem_Log("🔄 从插件参数强制重新初始化色调系统...");

		// 清除存档中的旧色调数据
		this._day_phase_tone = null;
		this._tone_data = null;
		this._season_tone_modifier = null;

		// 强制重新读取插件参数
		this.setup_tone_tm();
		this.setup_seasonal_tone();

		// 确保基础数据结构正确初始化
		this.ensure_tone_system_integrity();

		MOG_TimeSystem_Log("✅ 色调系统从插件参数重新初始化完成");

	} catch (error) {
		console.error("❌ 从插件参数强制重新初始化色调系统失败:", error);
	}
};

//==============================
// * Update Parameter Snapshot After Force Reload (强制重新读取后更新参数快照)
//==============================
Game_System.prototype.update_parameter_snapshot_after_force_reload = function() {
	try {
		// 创建新的参数快照
		var newSnapshot = this.create_parameter_snapshot();

		if (newSnapshot) {
			// 更新快照管理器
			this._parameter_snapshot_manager.previous_snapshot = this._parameter_snapshot_manager.current_snapshot;
			this._parameter_snapshot_manager.current_snapshot = newSnapshot;

			// 更新统计信息
			this._parameter_snapshot_manager.statistics.updates_applied++;
			this._parameter_snapshot_manager.statistics.last_change_time = Date.now();

			MOG_TimeSystem_Log("📋 参数快照已更新");
		}

	} catch (error) {
		console.error("❌ 更新参数快照失败:", error);
	}
};

//==============================
// * Check And Apply Parameter Changes On Load (存档加载时检查并应用参数变化) - 保留兼容性
//==============================
Game_System.prototype.check_and_apply_parameter_changes_on_load = function() {
	try {
		console.log("📂 存档加载：检查参数变化...");

		// 确保参数快照管理器存在
		if (!this._parameter_snapshot_manager) {
			this.initialize_parameter_snapshot_manager();
		}

		// 检查参数变化
		var comparison = this.check_parameter_changes();

		if (comparison && comparison.has_changes) {
			console.log("🔄 检测到参数变化，开始更新...");

			// 自动更新参数
			var updated = this.auto_update_parameters(comparison);

			if (updated) {
				console.log("✅ 存档加载：参数更新完成");
			}
		} else {
			console.log("✅ 存档加载：参数无变化");
		}

	} catch (error) {
		console.error("❌ 存档加载时检查参数变化失败:", error);
	}
};

//==============================
// * Check Parameter Changes On Map Start (地图启动时检查参数变化)
//==============================
Game_System.prototype.check_parameter_changes_on_map_start = function() {
	try {
		// 轻量级检查，避免频繁更新
		if (!this._parameter_snapshot_manager) {
			return;
		}

		var currentTime = Date.now();
		var timeSinceLastCheck = currentTime - this._parameter_snapshot_manager.last_check_time;

		// 如果距离上次检查超过5分钟，进行检查
		if (timeSinceLastCheck > 300000) {
			var comparison = this.check_parameter_changes();

			if (comparison && comparison.has_changes) {
				console.log("🗺️ 地图启动：检测到参数变化");
				this.auto_update_parameters(comparison);
			}
		}

	} catch (error) {
		console.error("❌ 地图启动时检查参数变化失败:", error);
	}
};

//==============================
// * Check Parameter Changes On Map Change (地图切换时检查参数变化)
//==============================
Game_System.prototype.check_parameter_changes_on_map_change = function() {
	try {
		// 地图切换时进行轻量级检查
		if (!this._parameter_snapshot_manager) {
			return;
		}

		// 检查是否有地图特定的色调设置需要更新
		var comparison = this.check_parameter_changes();

		if (comparison && comparison.has_changes && comparison.severity === "high") {
			console.log("🔄 地图切换：检测到重要参数变化");
			this.auto_update_parameters(comparison);
		}

	} catch (error) {
		console.error("❌ 地图切换时检查参数变化失败:", error);
	}
};

//=============================================================================
// ** 手动控制指令系统 (Manual Control Command System)
//=============================================================================

//==============================
// * Reload Tone Parameters Command (重新读取色调参数指令)
//==============================
Game_System.prototype.reload_tone_parameters_command = function() {
	try {
		console.log("🔄 手动指令：重新读取色调参数...");

		// 强制重新读取所有参数
		var updated = this.perform_full_parameter_update();

		if (updated) {
			console.log("✅ 色调参数重新读取完成");
			$gameMessage.add("✅ 色调参数已重新读取并应用");
		} else {
			console.log("❌ 色调参数重新读取失败");
			$gameMessage.add("❌ 色调参数重新读取失败");
		}

	} catch (error) {
		console.error("❌ 重新读取色调参数指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Force Apply Current Tone Command (强制应用当前色调指令)
//==============================
Game_System.prototype.force_apply_current_tone_command = function() {
	try {
		console.log("🎨 手动指令：强制应用当前色调...");

		// 强制应用当前色调
		this.apply_current_tone_immediately();

		console.log("✅ 当前色调强制应用完成");
		$gameMessage.add("✅ 当前色调已强制应用");

	} catch (error) {
		console.error("❌ 强制应用当前色调指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Check Tone Parameters Command (检查色调参数指令)
//==============================
Game_System.prototype.check_tone_parameters_command = function() {
	try {
		console.log("📊 手动指令：检查色调参数状态...");

		// 检查参数变化
		var comparison = this.check_parameter_changes();

		if (!comparison) {
			console.log("⚠️ 参数快照管理器未初始化");
			$gameMessage.add("⚠️ 参数快照管理器未初始化");
			return;
		}

		// 显示检查结果
		console.log("📋 参数检查结果:");
		console.log("  - 是否有变化:", comparison.has_changes);
		console.log("  - 变化类型:", comparison.change_type);
		console.log("  - 变化数量:", comparison.changes.length);
		console.log("  - 严重程度:", comparison.severity);

		// 显示详细变化
		if (comparison.has_changes) {
			console.log("📝 详细变化:");
			comparison.changes.forEach(function(change, index) {
				console.log("  " + (index + 1) + ". " + change.category + " - " + change.parameter);
				console.log("     旧值: " + change.old_value);
				console.log("     新值: " + change.new_value);
			});

			$gameMessage.add("📊 检测到 " + comparison.changes.length + " 个参数变化");
			$gameMessage.add("严重程度: " + comparison.severity);
		} else {
			$gameMessage.add("✅ 参数无变化，状态正常");
		}

		// 显示统计信息
		if (this._parameter_snapshot_manager) {
			var stats = this._parameter_snapshot_manager.statistics;
			console.log("📈 统计信息:");
			console.log("  - 总检查次数:", stats.total_checks);
			console.log("  - 检测到变化次数:", stats.changes_detected);
			console.log("  - 应用更新次数:", stats.updates_applied);
		}

	} catch (error) {
		console.error("❌ 检查色调参数指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Debug Tone Calculation Command (调试色调计算指令)
//==============================
Game_System.prototype.debug_tone_calculation_command = function() {
	try {
		console.log("🔍 手动指令：调试色调计算...");

		// 获取当前时间信息
		var currentPhase = this.get_day_phase_safely();
		var currentSeason = this.season();
		var phaseName = this.get_phase_display_name_safely();
		var seasonName = this.get_season_display_name_safely(currentSeason);

		console.log("⏰ 当前时间信息:");
		console.log("  - 时间段:", currentPhase, "(" + phaseName + ")");
		console.log("  - 季节:", currentSeason, "(" + seasonName + ")");

		// 获取基础色调
		var baseTone = this.read_realtime_phase_tone_safely(currentPhase);
		console.log("🎨 基础色调:", baseTone);

		// 获取季节修正
		var seasonalMod = this.calculate_realtime_seasonal_modification_safely(currentSeason);
		console.log("🌿 季节修正:", seasonalMod);

		// 计算最终色调
		var finalTone = this.apply_seasonal_modification_to_base(baseTone, seasonalMod);
		console.log("🎯 最终色调:", finalTone);

		// 显示计算过程
		$gameMessage.add("🔍 色调计算详情:");
		$gameMessage.add("时间段: " + phaseName + " (" + currentPhase + ")");
		$gameMessage.add("季节: " + seasonName + " (" + currentSeason + ")");
		$gameMessage.add("基础色调: [" + baseTone.join(",") + "]");
		$gameMessage.add("季节修正: [" + seasonalMod.join(",") + "]");
		$gameMessage.add("最终色调: [" + finalTone.join(",") + "]");

	} catch (error) {
		console.error("❌ 调试色调计算指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Test All Phase Tones Command (测试所有时间段色调指令)
//==============================
Game_System.prototype.test_all_phase_tones_command = function() {
	try {
		console.log("🎨 手动指令：测试所有时间段色调...");

		var phaseNames = ['日落', '白天', '黄昏', '午夜', '黎明', '日出'];
		var currentPhase = this.get_day_phase_safely();

		console.log("🔄 开始循环测试所有时间段色调...");
		$gameMessage.add("🎨 开始测试所有时间段色调");
		$gameMessage.add("每个时间段持续2秒");

		// 保存当前时间段
		var originalPhase = currentPhase;

		// 循环测试所有时间段
		for (var i = 0; i < 6; i++) {
			setTimeout(function(phaseIndex) {
				return function() {
					try {
						// 临时设置时间段
						$gameSystem._time_data[1] = phaseIndex;

						// 应用该时间段的色调
						$gameSystem.apply_current_tone_immediately();

						console.log("🎨 应用时间段 " + phaseIndex + " (" + phaseNames[phaseIndex] + ") 的色调");

						// 如果是最后一个时间段，恢复原始时间段
						if (phaseIndex === 5) {
							setTimeout(function() {
								$gameSystem._time_data[1] = originalPhase;
								$gameSystem.apply_current_tone_immediately();
								console.log("✅ 色调测试完成，已恢复原始时间段");
								$gameMessage.add("✅ 色调测试完成");
							}, 2000);
						}
					} catch (error) {
						console.error("❌ 测试时间段色调失败:", error);
					}
				};
			}(i), i * 2000);
		}

	} catch (error) {
		console.error("❌ 测试所有时间段色调指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Set Auto Check Interval Command (设置自动检查间隔指令)
//==============================
Game_System.prototype.set_auto_check_interval_command = function(interval) {
	try {
		console.log("⏱️ 手动指令：设置自动检查间隔...");

		// 验证间隔值
		if (interval < 5 || interval > 300) {
			console.log("⚠️ 间隔值超出范围 (5-300秒)");
			$gameMessage.add("⚠️ 间隔值必须在5-300秒之间");
			return;
		}

		// 确保参数快照管理器存在
		if (!this._parameter_snapshot_manager) {
			this.initialize_parameter_snapshot_manager();
		}

		// 设置新的间隔
		this._parameter_snapshot_manager.auto_check_interval = interval * 1000; // 转换为毫秒

		console.log("✅ 自动检查间隔已设置为:", interval + "秒");
		$gameMessage.add("✅ 自动检查间隔已设置为 " + interval + " 秒");

	} catch (error) {
		console.error("❌ 设置自动检查间隔指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Enable Auto Tone Check Command (启用自动色调检查指令)
//==============================
Game_System.prototype.enable_auto_tone_check_command = function() {
	try {
		console.log("✅ 手动指令：启用自动色调检查...");

		// 确保参数快照管理器存在
		if (!this._parameter_snapshot_manager) {
			this.initialize_parameter_snapshot_manager();
		}

		// 启用自动检查
		this._parameter_snapshot_manager.enabled = true;
		this._parameter_snapshot_manager.update_strategy.auto_update_enabled = true;

		console.log("✅ 自动色调检查已启用");
		$gameMessage.add("✅ 自动色调检查已启用");

	} catch (error) {
		console.error("❌ 启用自动色调检查指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Disable Auto Tone Check Command (禁用自动色调检查指令)
//==============================
Game_System.prototype.disable_auto_tone_check_command = function() {
	try {
		console.log("❌ 手动指令：禁用自动色调检查...");

		// 确保参数快照管理器存在
		if (!this._parameter_snapshot_manager) {
			this.initialize_parameter_snapshot_manager();
		}

		// 禁用自动检查
		this._parameter_snapshot_manager.enabled = false;
		this._parameter_snapshot_manager.update_strategy.auto_update_enabled = false;

		console.log("❌ 自动色调检查已禁用");
		$gameMessage.add("❌ 自动色调检查已禁用");

	} catch (error) {
		console.error("❌ 禁用自动色调检查指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Reset Tone System Command (重置色调系统指令)
//==============================
Game_System.prototype.reset_tone_system_command = function() {
	try {
		console.log("🔄 手动指令：重置色调系统...");

		// 重新初始化参数快照管理器
		this.initialize_parameter_snapshot_manager();

		// 重新初始化色调系统
		this.setup_tone_tm();
		this.setup_seasonal_tone();

		// 立即应用当前色调
		this.apply_current_tone_immediately();

		console.log("✅ 色调系统重置完成");
		$gameMessage.add("✅ 色调系统已重置");

	} catch (error) {
		console.error("❌ 重置色调系统指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Force Reload From Plugin Command (强制从插件重新读取指令)
//==============================
Game_System.prototype.force_reload_from_plugin_command = function() {
	try {
		console.log("🔄 手动指令：强制从插件重新读取参数...");

		// 强制从插件参数重新初始化色调系统
		this.force_reinitialize_tone_system_from_plugin_parameters();

		// 更新参数快照
		if (this._parameter_snapshot_manager) {
			this.update_parameter_snapshot_after_force_reload();
		}

		console.log("✅ 强制从插件重新读取完成");
		$gameMessage.add("✅ 已强制从插件参数重新读取色调设置");
		$gameMessage.add("存档中的旧色调数据已被覆盖");

	} catch (error) {
		console.error("❌ 强制从插件重新读取指令失败:", error);
		$gameMessage.add("❌ 指令执行失败: " + error.message);
	}
};

//==============================
// * Test Apply Tone Command (测试应用色调指令)
//==============================
Game_System.prototype.test_apply_tone_command = function() {
	try {
		console.log("🧪 测试指令：测试色调应用功能...");

		// 测试立即应用色调函数
		this.apply_current_tone_immediately();

		console.log("✅ 色调应用功能测试完成");
		$gameMessage.add("✅ 色调应用功能测试成功");

	} catch (error) {
		console.error("❌ 测试色调应用功能失败:", error);
		$gameMessage.add("❌ 色调应用功能测试失败: " + error.message);
	}
};

//==============================
// * Ensure Tone System Integrity (确保色调系统完整性)
//==============================
Game_System.prototype.ensure_tone_system_integrity = function() {
	try {
		// 确保基础色调数据存在
		if (!this._day_phase_tone || this._day_phase_tone.length !== 6) {
			console.log("🔧 修复基础色调数据结构...");
			this._day_phase_tone = [[],[],[],[],[],[]];
		}

		// 确保季节色调数据存在
		if (!this._season_tone_modifier || this._season_tone_modifier.length !== 4) {
			console.log("🔧 修复季节色调数据结构...");
			this._season_tone_modifier = [[],[],[],[]];
		}

		// 确保色调数据存在
		if (!this._tone_data) {
			console.log("🔧 修复色调数据...");
			this._tone_data = [0,0,0,0];
		}

		// 确保季节色调配置存在
		if (this._season_tone_enabled === undefined) {
			this._season_tone_enabled = String(Moghunter.parameters['启用季节色调'] || 'true').toLowerCase() === 'true';
		}

		if (this._season_tone_intensity === undefined) {
			this._season_tone_intensity = parseInt(Moghunter.parameters['季节色调强度'] || '70') / 100;
		}

		MOG_TimeSystem_Log("✅ 色调系统完整性检查完成");

	} catch (error) {
		console.error("❌ 色调系统完整性检查失败:", error);
	}
};

//==============================
// * Check System Integrity Command (检查系统完整性指令)
//==============================
Game_System.prototype.check_system_integrity_command = function() {
	try {
		console.log("🔍 系统完整性检查指令：开始检查...");

		// 检查基础数据结构
		var issues = [];

		// 检查时间数据
		if (!this._time_data || this._time_data.length < 5) {
			issues.push("时间数据结构异常");
		}

		// 检查色调数据
		if (!this._day_phase_tone || this._day_phase_tone.length !== 6) {
			issues.push("时间段色调数据异常");
		}

		if (!this._season_tone_modifier || this._season_tone_modifier.length !== 4) {
			issues.push("季节色调数据异常");
		}

		if (!this._tone_data) {
			issues.push("基础色调数据缺失");
		}

		// 检查参数快照管理器
		if (!this._parameter_snapshot_manager) {
			issues.push("参数快照管理器未初始化");
		}

		// 显示检查结果
		if (issues.length === 0) {
			console.log("✅ 系统完整性检查：所有组件正常");
			$gameMessage.add("✅ 系统完整性检查通过");
			$gameMessage.add("所有组件运行正常");
		} else {
			console.log("⚠️ 系统完整性检查：发现问题");
			console.log("问题列表:", issues);

			$gameMessage.add("⚠️ 发现 " + issues.length + " 个问题:");
			issues.forEach(function(issue, index) {
				$gameMessage.add((index + 1) + ". " + issue);
			});

			// 尝试自动修复
			this.ensure_tone_system_integrity();
			$gameMessage.add("🔧 已尝试自动修复");
		}

		// 显示系统状态
		console.log("📊 系统状态摘要:");
		console.log("  - 时间系统:", this._time_sys_active ? "启用" : "禁用");
		console.log("  - 色调系统:", this.allow_tint_screen() ? "启用" : "禁用");
		console.log("  - 季节色调:", this._season_tone_enabled ? "启用" : "禁用");
		console.log("  - 参数管理器:", this._parameter_snapshot_manager ? "正常" : "未初始化");

	} catch (error) {
		console.error("❌ 系统完整性检查失败:", error);
		$gameMessage.add("❌ 系统完整性检查失败: " + error.message);
	}
};

//=============================================================================
// ** 辅助函数和修复 (Helper Functions and Fixes)
//=============================================================================

//==============================
// * Apply Current Tone Immediately (立即应用当前色调)
//==============================
Game_System.prototype.apply_current_tone_immediately = function() {
	try {
		MOG_TimeSystem_Log("🎨 立即应用当前色调...");

		// 使用原有的时间系统清理函数来应用色调
		this.time_system_clear();

		MOG_TimeSystem_Log("✅ 当前色调应用完成");

	} catch (error) {
		console.error("❌ 立即应用当前色调失败:", error);

		// 备用方案：直接设置色调
		try {
			if (this.allow_tint_screen()) {
				var currentTone = this.get_current_tone_safely();
				$gameScreen._tone = currentTone;
				$gameScreen.startTint(currentTone, 1);
				console.log("✅ 使用备用方案应用色调成功");
			}
		} catch (backupError) {
			console.error("❌ 备用色调应用方案也失败:", backupError);
		}
	}
};

//==============================
// * Apply Seasonal Modification To Base (应用季节修正到基础色调)
//==============================
Game_System.prototype.apply_seasonal_modification_to_base = function(baseTone, seasonalMod) {
	try {
		if (!baseTone || !seasonalMod) {
			return [0, 0, 0, 0];
		}

		var result = [];
		for (var i = 0; i < 4; i++) {
			var baseValue = baseTone[i] || 0;
			var modValue = seasonalMod[i] || 0;
			result.push(Math.max(-255, Math.min(255, baseValue + modValue)));
		}

		return result;

	} catch (error) {
		console.error("❌ 应用季节修正失败:", error);
		return [0, 0, 0, 0];
	}
};

//==============================
// * Setup Seasonal Tone (设置季节色调)
//==============================
Game_System.prototype.setup_seasonal_tone = function() {
	try {
		// 确保季节色调修正数组存在
		if (!this._season_tone_modifier) {
			this._season_tone_modifier = [];
		}

		// 初始化4个季节的色调修正
		var seasonParams = ['春季色调修正', '夏季色调修正', '秋季色调修正', '冬季色调修正'];

		for (var i = 0; i < 4; i++) {
			this._season_tone_modifier[i] = [];
			var paramValue = Moghunter.parameters[seasonParams[i]] || "0,0,0,0";
			this.set_time_var(this._season_tone_modifier[i], paramValue, 1);
		}

		MOG_TimeSystem_Log("🌿 季节色调系统初始化完成");

	} catch (error) {
		MOG_TimeSystem_Error("❌ 设置季节色调失败:", error);
	}
};

//==============================
// * Enhanced Game_System Initialize (增强的游戏系统初始化)
//==============================
var _alias_enhanced_gameSystem_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
	_alias_enhanced_gameSystem_initialize.call(this);

	// 延迟初始化参数快照管理器
	setTimeout(function() {
		if ($gameSystem && $gameSystem.initialize_parameter_snapshot_manager) {
			$gameSystem.initialize_parameter_snapshot_manager();
		}
	}, 500);
};
