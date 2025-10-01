//==============================================================================================================
// Break data limit.js
//==============================================================================================================
/*:
 * @target MV MZ
 * @plugindesc 破除数据库数据最大限制
 * @author 芯☆淡茹水
 * @help 
 * 〓 说明 〓
 * 
 * 1，该插件在填写好插件参数里对应的数值时，运行游戏会自动对数值
 *    对应项目进行扩容。
 * 
 * 2，当插件参数里填写的数量最大值，小于等于数据库默认的数量最大数值，或者小于等于实际的
 *    数据数量最大值时，插件不会进行扩容。
 * 
 * 3，该插件作用仅为游戏作者提供辅助，与正常游戏无关，发布游戏时可将该插件删除。
 * 
 * 
 * @param actor
 * @type nunber
 * @text 角色最大值
 * @desc 更改数据库角色数量最大值。
 * @default 0
 * 
 * @param class
 * @type nunber
 * @text 职业最大值
 * @desc 更改数据库职业数量最大值。
 * @default 0
 * 
 * @param skill
 * @type nunber
 * @text 技能最大值
 * @desc 更改数据库技能数量最大值。
 * @default 0
 * 
 * @param item
 * @type nunber
 * @text 物品最大值
 * @desc 更改数据库物品数量最大值。
 * @default 0
 * 
 * @param weapon
 * @type nunber
 * @text 武器最大值
 * @desc 更改数据库武器数量最大值。
 * @default 0
 * 
 * @param armor
 * @type nunber
 * @text 防具最大值
 * @desc 更改数据库防具数量最大值。
 * @default 0
 * 
 * @param enemy
 * @type nunber
 * @text 敌人最大值
 * @desc 更改数据库敌人数量最大值。
 * @default 0
 * 
 * @param troop
 * @type nunber
 * @text 敌群最大值
 * @desc 更改数据库敌群数量最大值。
 * @default 0
 * 
 * @param state
 * @type nunber
 * @text 状态最大值
 * @desc 更改数据库状态数量最大值。
 * @default 0
 * 
 * @param anm
 * @type nunber
 * @text 动画最大值
 * @desc 更改数据库动画数量最大值。
 * @default 0
 * 
 * @param event
 * @type nunber
 * @text 公共事件最大值
 * @desc 更改数据库公共事件数量最大值。
 * @default 0
 * 
*/
//==============================================================================================================
;(() => {
//==============================================================================================================
function AutomaticSpreader() { throw new Error('This is a static class'); }
AutomaticSpreader.allTypes = function() {
    return ['actor','class','item','weapon','armor','skill',
            'state','enemy','event','anm','troop'];
};
AutomaticSpreader.defaultMaximum = function(type) {
    return ['actor','class','state','anm','event'].contains(type) ? 1000 : 2000;
};
AutomaticSpreader.createData = function(type) {
    switch(type) {
        case 'actor'  :return {"battlerName":"","characterIndex":0,"characterName":"","classId":1,"equips":[0,0,0,0,0],"faceIndex":0,"faceName":"","traits":[],"initialLevel":1,"maxLevel":99,"name":"","nickname":"","note":"","profile":""};
        case 'class'  :return {"expParams":[30,20,30,30],"traits":[{"code":23,"dataId":0,"value":1},{"code":22,"dataId":0,"value":0.95},{"code":22,"dataId":1,"value":0.05},{"code":22,"dataId":2,"value":0.04},{"code":41,"dataId":1,"value":0},{"code":51,"dataId":1,"value":0},{"code":52,"dataId":1,"value":0}],"learnings":[],"name":"","note":"","params":[[1,450,500,550,600,650,700,750,800,850,900,950,1000,1050,1100,1150,1200,1250,1300,1350,1400,1450,1500,1550,1600,1650,1700,1750,1800,1850,1900,1950,2000,2050,2100,2150,2200,2250,2300,2350,2400,2450,2500,2550,2600,2650,2700,2750,2800,2850,2900,2950,3000,3050,3100,3150,3200,3250,3300,3350,3400,3450,3500,3550,3600,3650,3700,3750,3800,3850,3900,3950,4000,4050,4100,4150,4200,4250,4300,4350,4400,4450,4500,4550,4600,4650,4700,4750,4800,4850,4900,4950,5000,5050,5100,5150,5200,5250,5300,5350],[0,90,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300,310,320,330,340,350,360,370,380,390,400,410,420,430,440,450,460,470,480,490,500,510,520,530,540,550,560,570,580,590,600,610,620,630,640,650,660,670,680,690,700,710,720,730,740,750,760,770,780,790,800,810,820,830,840,850,860,870,880,890,900,910,920,930,940,950,960,970,980,990,1000,1010,1020,1030,1040,1050,1060,1070],[1,16,18,19,20,21,23,24,25,26,28,29,30,31,33,34,35,36,38,39,40,41,43,44,45,46,48,49,50,51,53,54,55,56,58,59,60,61,63,64,65,66,68,69,70,71,73,74,75,76,77,79,80,81,82,84,85,86,87,89,90,91,92,94,95,96,97,99,100,101,102,104,105,106,107,109,110,111,112,114,115,116,117,119,120,121,122,124,125,126,127,129,130,131,132,134,135,136,137,138],[0,16,18,19,20,21,23,24,25,26,28,29,30,31,33,34,35,36,38,39,40,41,43,44,45,46,48,49,50,51,53,54,55,56,58,59,60,61,63,64,65,66,68,69,70,71,73,74,75,76,77,79,80,81,82,84,85,86,87,89,90,91,92,94,95,96,97,99,100,101,102,104,105,106,107,109,110,111,112,114,115,116,117,119,120,121,122,124,125,126,127,129,130,131,132,134,135,136,137,138],[0,16,18,19,20,21,23,24,25,26,28,29,30,31,33,34,35,36,38,39,40,41,43,44,45,46,48,49,50,51,53,54,55,56,58,59,60,61,63,64,65,66,68,69,70,71,73,74,75,76,77,79,80,81,82,84,85,86,87,89,90,91,92,94,95,96,97,99,100,101,102,104,105,106,107,109,110,111,112,114,115,116,117,119,120,121,122,124,125,126,127,129,130,131,132,134,135,136,137,138],[0,16,18,19,20,21,23,24,25,26,28,29,30,31,33,34,35,36,38,39,40,41,43,44,45,46,48,49,50,51,53,54,55,56,58,59,60,61,63,64,65,66,68,69,70,71,73,74,75,76,77,79,80,81,82,84,85,86,87,89,90,91,92,94,95,96,97,99,100,101,102,104,105,106,107,109,110,111,112,114,115,116,117,119,120,121,122,124,125,126,127,129,130,131,132,134,135,136,137,138],[0,32,35,37,40,42,45,47,50,52,55,57,60,62,65,67,70,72,75,77,80,82,85,87,90,92,95,97,100,102,105,107,110,112,115,117,120,122,125,127,130,132,135,137,140,142,145,147,150,152,155,157,160,162,165,167,170,172,175,177,180,182,185,187,190,192,195,197,200,202,205,207,210,212,215,217,220,222,225,227,230,232,235,237,240,242,245,247,250,252,255,257,260,262,265,267,270,272,275,277],[0,32,35,37,40,42,45,47,50,52,55,57,60,62,65,67,70,72,75,77,80,82,85,87,90,92,95,97,100,102,105,107,110,112,115,117,120,122,125,127,130,132,135,137,140,142,145,147,150,152,155,157,160,162,165,167,170,172,175,177,180,182,185,187,190,192,195,197,200,202,205,207,210,212,215,217,220,222,225,227,230,232,235,237,240,242,245,247,250,252,255,257,260,262,265,267,270,272,275,277]]};
        case 'skill'  :return {"animationId":0,"damage":{"critical":false,"elementId":0,"formula":"0","type":0,"variance":20},"description":"","effects":[],"hitType":0,"iconIndex":0,"message1":"","message2":"","mpCost":0,"name":"","note":"","occasion":0,"repeats":1,"requiredWtypeId1":0,"requiredWtypeId2":0,"scope":1,"speed":0,"stypeId":1,"successRate":100,"tpCost":0,"tpGain":0};
        case 'item'   :return {"animationId":0,"consumable":true,"damage":{"critical":false,"elementId":0,"formula":"0","type":0,"variance":20},"description":"","effects":[],"hitType":0,"iconIndex":0,"itypeId":1,"name":"","note":"","occasion":0,"price":0,"repeats":1,"scope":7,"speed":0,"successRate":100,"tpGain":0};
        case 'weapon' :return {"animationId":0,"description":"","etypeId":1,"traits":[{"code":31,"dataId":1,"value":0},{"code":22,"dataId":0,"value":0}],"iconIndex":0,"name":"","note":"","params":[0,0,0,0,0,0,0,0],"price":0,"wtypeId":0};
        case 'armor'  :return {"atypeId":0,"description":"","etypeId":2,"traits":[{"code":22,"dataId":1,"value":0}],"iconIndex":0,"name":"","note":"","params":[0,0,0,0,0,0,0,0],"price":0};
        case 'enemy'  :return {"actions":[{"conditionParam1":0,"conditionParam2":0,"conditionType":0,"rating":5,"skillId":1}],"battlerHue":0,"battlerName":"","dropItems":[{"dataId":1,"denominator":1,"kind":0},{"dataId":1,"denominator":1,"kind":0},{"dataId":1,"denominator":1,"kind":0}],"exp":0,"traits":[{"code":22,"dataId":0,"value":0.95},{"code":22,"dataId":1,"value":0.05},{"code":31,"dataId":1,"value":0}],"gold":0,"name":"","note":"","params":[100,0,10,10,10,10,10,10]};
        case 'troop'  :return {"members":[],"name":"","pages":[{"conditions":{"actorHp":50,"actorId":1,"actorValid":false,"enemyHp":50,"enemyIndex":0,"enemyValid":false,"switchId":1,"switchValid":false,"turnA":0,"turnB":0,"turnEnding":false,"turnValid":false},"list":[{"code":0,"indent":0,"parameters":[]}],"span":0}]};
        case 'state'  :return {"autoRemovalTiming":0,"chanceByDamage":100,"traits":[],"iconIndex":0,"maxTurns":1,"message1":"","message2":"","message3":"","message4":"","minTurns":1,"motion":0,"name":"","note":"","overlay":0,"priority":50,"removeAtBattleEnd":false,"removeByDamage":false,"removeByRestriction":false,"removeByWalking":false,"restriction":0,"stepsToRemove":100};
        case 'anm'    :return {"animation1Hue":0,"animation1Name":"","animation2Hue":0,"animation2Name":"","frames":[[]],"name":"","position":1,"timings":[]};
        case 'event'  :return {"list":[{"code":0,"indent":0,"parameters":[]}],"name":"","switchId":1,"trigger":0};
    }
    return null;
};
AutomaticSpreader.getDataObject = function(type) {
    switch(type) {
        case 'actor'  :return $dataActors;
        case 'class'  :return $dataClasses;
        case 'skill'  :return $dataSkills;
        case 'item'   :return $dataItems;
        case 'weapon' :return $dataWeapons;
        case 'armor'  :return $dataArmors;
        case 'enemy'  :return $dataEnemies;
        case 'troop'  :return $dataTroops;
        case 'state'  :return $dataStates;
        case 'anm'    :return $dataAnimations;
        case 'event'  :return $dataCommonEvents;
    }
    return null;
};
AutomaticSpreader.getDataFileName = function(type) {
    const index = this.allTypes().indexOf(type);
    return ['Actors','Classes','Items','Weapons','Armors','Skills','States',
            'Enemies','CommonEvents','Animations','Troops'][index] + '.json';
};
AutomaticSpreader.getDataName = function(type) {
    const index = this.allTypes().indexOf(type);
    return ['角色','职业','物品','武器','防具','技能','状态',
            '敌人','公共事件','动画','敌群'][index];
};
AutomaticSpreader.start = function() {
    this.infos = []; 
    const parameters = PluginManager.parameters('XdRs_BreakDataLimit');
    this.allTypes().forEach(type => {
        const num = (parseInt(parameters[type]) || 0) + 1;
        const obj = this.getDataObject(type);
        if (num > this.defaultMaximum(type) && num > obj.length) {
            this.infos.push(this.expansion(type, obj, num));
        }
    });
};
AutomaticSpreader.expansion = function(type, obj, num) {
    const size = obj.length - 1;
    while(obj.length < num) {
        let data = this.createData(type);
        data.id = obj.length;
        obj.push(data);
    }
    const fs = require('fs');
    fs.writeFileSync('./data/'+this.getDataFileName(type), JSON.stringify(obj));
    return '数据库('+this.getDataName(type)+')扩容完成: '+size+' => '+(obj.length - 1)+'。';
};
//==============================================================================================================
const XR_Scene_Boot_start = Scene_Boot.prototype.start;
Scene_Boot.prototype.start = function() {
    AutomaticSpreader.start();
    if (AutomaticSpreader.infos.length > 0) {
        const line = '================================================';
        for (let i=0;i<AutomaticSpreader.infos.length;++i) {
            console.log(line+line);
            console.log('</br>'+AutomaticSpreader.infos[i]);

        }
        console.log('</br>'+line+line);
        console.log('</br><font color="red">请关闭工程后再打开工程，以便工程数据库更新数据！');
        console.log('</br><font color="black">'+line+line);
    }
    XR_Scene_Boot_start.call(this);
};
//==============================================================================================================
})();
//==============================================================================================================
// end
//==============================================================================================================