// 仙缘奇遇数据 - 100种可玩的仙缘事件

import { Dungeon } from './state';

export function generateFairyRealms(): Dungeon[] {
  const realms: Dungeon[] = [];

  // 简单仙缘事件 (1-25)
  const easyEvents = [
    { name: '路遇老者', desc: '遇到一位修为高深的老人，传授心得', type: 'wisdom' },
    { name: '灵石矿洞', desc: '发现一个灵石矿洞，收获颇丰', type: 'treasure' },
    { name: '受伤灵兽', desc: '遇到一只受伤的灵兽，治疗后获得好感', type: 'beast' },
    { name: '古代丹方', desc: '找到一张残缺的古代丹方', type: 'pill' },
    { name: '修士切磋', desc: '遇到同阶修士，互相切磋', type: 'duel' },
    { name: '灵泉涌现', desc: '发现一处天然灵泉，修炼加速', type: 'cultivation' },
    { name: '天材地宝', desc: '偶遇天材地宝，采集获得', type: 'material' },
    { name: '前辈传承', desc: '获得一位前辈的部分传承', type: 'inheritance' },
    { name: '奇花异草', desc: '发现罕见的奇花异草', type: 'herb' },
    { name: '洞府遗迹', desc: '发现一处废弃的修士洞府', type: 'ruins' },
    { name: '灵果成熟', desc: '灵果树恰好成熟，果实累累', type: 'fruit' },
    { name: '上古符箓', desc: '获得几张上古遗留的符箓', type: 'talisman' },
    { name: '心魔考验', desc: '遭遇心魔考验，成功后心境提升', type: 'trial' },
    { name: '仙人指路', desc: '遇到神秘仙人，指点修炼迷津', type: 'guidance' },
    { name: '山涧小憩', desc: '在山涧小憩，意外获得感悟', type: 'insight' },
    { name: '偶遇商队', desc: '遇到修仙商队，交易获得宝物', type: 'trade' },
    { name: '古寺钟声', desc: '听到古寺钟声，前往获得佛法机缘', type: 'buddha' },
    { name: '竹林剑影', desc: '竹林中见剑影飞舞，领悟剑意', type: 'sword' },
    { name: '月下独酌', desc: '月下独酌，感悟阴阳之道', type: 'yin_yang' },
    { name: '晨露采薇', desc: '清晨采集带露的薇草，炼制丹药', type: 'alchemy' },
    { name: '夜观星象', desc: '夜观星象，领悟星辰运转', type: 'stars' },
    { name: '静听风雨', desc: '静听风雨声，感悟自然之道', type: 'nature' },
    { name: '踏雪寻梅', desc: '踏雪寻梅，偶遇隐世高人', type: 'hermit' },
    { name: '临溪抚琴', desc: '临溪抚琴，音律中感悟大道', type: 'music' }
  ];

  // 普通仙缘事件 (26-50)
  const normalEvents = [
    { name: '秘境开启', desc: '一处千年一开的秘境开启入口', type: 'secret_realm' },
    { name: '拍卖行', desc: '路过修仙坊市，参加拍卖行', type: 'auction' },
    { name: '丹炉炸毁', desc: '炼丹时意外炸毁，但有所收获', type: 'alchemy_accident' },
    { name: '功法感悟', desc: '修炼中对某种功法有所感悟', type: 'insight' },
    { name: '妖魔来袭', desc: '遭遇妖魔袭击，成功击退获得奖励', type: 'demon_attack' },
    { name: '商会任务', desc: '接受商会委托，完成获得报酬', type: 'guild_quest' },
    { name: '古修士传承', desc: '发现古修士传承洞府，获得机缘', type: 'ancient_inheritance' },
    { name: '灵脉枯竭', desc: '灵脉突然枯竭，需要寻找新地点', type: 'vein_depletion' },
    { name: '同行结交', desc: '结识同修行的朋友，交流心得', type: 'friendship' },
    { name: '劫后余生', desc: '遭遇修仙劫，渡过后境界提升', type: 'tribulation' },
    { name: '炼器成功', desc: '炼制出一件不错的法器', type: 'refining' },
    { name: '异象突现', desc: '天降异象，预示着某种机缘', type: 'omen' },
    { name: '秘境关闭', desc: '秘境即将关闭，最后的机会获取宝物', type: 'realm_closing' },
    { name: '师父召唤', desc: '师父召唤，传授新的修炼法门', type: 'master_summon' },
    { name: '魔宗入侵', desc: '魔宗突然入侵，参与抵抗获得奖励', type: 'demon_invasion' },
    { name: '宗门大比', desc: '参加宗门大比，展现实力', type: 'sect_competition' },
    { name: '丹道交流', desc: '参加丹道交流会，学习新技巧', type: 'alchemy_exchange' },
    { name: '器宗论道', desc: '与器宗修士论道，获得指点', type: 'refining_discussion' },
    { name: '阵法破解', desc: '破解古阵法，获得其中宝物', type: 'formation_break' },
    { name: '灵兽驯服', desc: '成功驯服一只野生灵兽', type: 'beast_taming' },
    { name: '药园守护', desc: '受托守护药园，获得丰厚报酬', type: 'herb_garden' },
    { name: '矿脉开采', desc: '参与矿脉开采，获得珍贵材料', type: 'mining' },
    { name: '坊市巡逻', desc: '在坊市巡逻，维护秩序获得奖励', type: 'market_patrol' },
    { name: '传送失误', desc: '传送阵法失误，来到神秘之地', type: 'teleport_error' },
    { name: '时空裂缝', desc: '发现时空裂缝，探索未知世界', type: 'time_crack' }
  ];

  // 困难仙缘事件 (51-75)
  const hardEvents = [
    { name: '天劫降临', desc: '遭遇天劫考验，生死关头', type: 'heavenly_tribulation' },
    { name: '上古秘境', desc: '发现一处上古时代的秘境', type: 'ancient_realm' },
    { name: '邪修截杀', desc: '遭遇邪修截杀，惊险逃脱', type: 'evil_ambush' },
    { name: '神兽守护', desc: '发现神兽守护的宝地，需要战斗', type: 'beast_guard' },
    { name: '大道争锋', desc: '与其他修士争夺大道机缘', type: 'dao_competition' },
    { name: '魔窟探险', desc: '深入魔窟，寻找上古魔宝', type: 'demon_cave' },
    { name: '龙潭虎穴', desc: '明知山有虎，偏向虎山行', type: 'dangerous_quest' },
    { name: '血海修罗', desc: '遭遇血海修罗场，九死一生', type: 'blood_sea' },
    { name: '九幽炼魂', desc: '误入九幽之地，炼魂考验', type: 'nine_underworld' },
    { name: '雷劫淬体', desc: '主动引雷劫淬体，脱胎换骨', type: 'lightning_body' },
    { name: '心魔劫难', desc: '遭遇重大心魔劫，道心动摇', type: 'heart_demon' },
    { name: '上古战场', desc: '闯入上古战场，寻获遗迹', type: 'ancient_battlefield' },
    { name: '妖皇挑战', desc: '挑战妖皇，争夺妖界统治权', type: 'demon_emperor' },
    { name: '仙门试炼', desc: '参加仙门试炼，争夺入门资格', type: 'immortal_trial' },
    { name: '轮回井底', desc: '探索轮回井，窥探前世今生', type: 'reincarnation_well' },
    { name: '万鬼窟行', desc: '深入万鬼窟，超度亡魂', type: 'ghost_cave' },
    { name: '逆天改命', desc: '寻找逆天改命之法，对抗天道', type: 'defy_heaven' },
    { name: '破而后立', desc: '修为被废，重新开始修炼', type: 'rebuild_cultivation' },
    { name: '生死一线', desc: '遭遇生死危机，绝境逢生', type: 'life_death' },
    { name: '道心崩塌', desc: '道心崩塌，重新建立信念', type: 'dao_heart_collapse' },
    { name: '因果纠缠', desc: '卷入复杂因果，需要化解', type: 'karma_entanglement' },
    { name: '天命争夺', desc: '参与天命争夺，改变命运轨迹', type: 'destiny_fight' },
    { name: '法则感悟', desc: '感悟天地法则，触摸大道', type: 'law_comprehension' },
    { name: '时空穿梭', desc: '意外穿越时空，改变历史', type: 'time_travel' },
    { name: '轮回转世', desc: '轮回转世，保留记忆重修', type: 'rebirth' }
  ];

  // 传说仙缘事件 (76-100)
  const legendaryEvents = [
    { name: '鸿蒙初开', desc: '回到鸿蒙初开时代，见证创世', type: 'primordial_beginning' },
    { name: '天道化身', desc: '成为天道化身，掌管天地法则', type: 'heaven_dao_avatar' },
    { name: '宇宙漫游', desc: '神游宇宙，见识无限世界', type: 'universe_roam' },
    { name: '时空主宰', desc: '掌控时空，成为时空主宰', type: 'spacetime_master' },
    { name: '万界之主', desc: '统御万界，成为至高存在', type: 'multiverse_ruler' },
    { name: '大道本源', desc: '触及大道本源，超脱一切限制', type: 'great_dao_origin' },
    { name: '混沌不灭', desc: '身化混沌，永恒不灭', type: 'chaos_immortal' },
    { name: '鸿蒙紫气', desc: '获得鸿蒙紫气，立地成圣', type: 'hongmeng_purple_qi' },
    { name: '开天辟地', desc: '获得开天辟地功德，创世成圣', type: 'create_heaven_earth' },
    { name: '万法归一', desc: '万法归于一身，成就无上大道', type: 'ten_thousand_dao_unite' },
    { name: '超脱轮回', desc: '超脱轮回之外，不受命运束缚', type: 'transcend_reincarnation' },
    { name: '永恒存在', desc: '成为永恒存在，见证宇宙生灭', type: 'eternal_existence' },
    { name: '造化众生', desc: '造化众生，成为创世之神', type: 'create_life' },
    { name: '逆转阴阳', desc: '逆转阴阳，重塑天地秩序', type: 'reverse_yin_yang' },
    { name: '掌控五行', desc: '掌控五行，制定世界规则', type: 'control_five_elements' },
    { name: '执掌乾坤', desc: '执掌乾坤，做命运的主人', type: 'control_universe' },
    { name: '超脱大道', desc: '超脱大道之上，无所不能', type: 'beyond_great_dao' },
    { name: '无量量劫', desc: '度过无量量劫，成就终极存在', type: 'infinite_calamities' },
    { name: '万古长存', desc: '万古长存，与时间同寿', type: 'eternal_existence' },
    { name: '宇宙终极', desc: '达到宇宙终极，一切归于道', type: 'universe_ultimate' },
    { name: '虚无之境', desc: '进入虚无之境，超越存在', type: 'void_realm' },
    { name: '混沌本源', desc: '触及混沌本源，掌握创世之力', type: 'chaos_origin' },
    { name: '时空尽头', desc: '到达时空尽头，见证一切起源', type: 'spacetime_end' },
    { name: '大道圆满', desc: '大道圆满，无所不通', type: 'great_dao_perfection' },
    { name: '终极超脱', desc: '终极超脱，无拘无束', type: 'ultimate_transcendence' }
  ];

  // 将所有事件添加到数组中
  [...easyEvents, ...normalEvents, ...hardEvents, ...legendaryEvents].forEach((event, index) => {
    const difficulty = index < 25 ? 1 : index < 50 ? 2 : index < 75 ? 3 : 4;
    const baseReward = 100 * Math.pow(2, difficulty - 1);
    
    realms.push({
      id: `fairy-realm-${index + 1}`,
      name: event.name,
      desc: event.desc,
      type: event.type as any,
      difficulty: difficulty as any,
      unlocked: true,
      explored: false,
      costLingshi: Math.floor(baseReward * (0.5 + Math.random())),
      rewards: {
        lingshi: Math.floor(baseReward * (1 + Math.random())),
        xiuwei: Math.floor(baseReward * 0.8 * (1 + Math.random())),
        items: Math.random() > 0.7 ? [`随机道具x${Math.floor(Math.random() * 3 + 1)}`] : undefined,
        special: Math.random() > 0.9 ? '特殊机缘' : undefined
      },
      requirements: {
        realm: Math.floor(index / 25), // 每25关需要更高境界
        cultivation: difficulty * 1000 // 基础修为要求
      }
    });
  });

  return realms;
}