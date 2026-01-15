// 秘籍系统数据 - 100种绝世秘籍

import { SecretManual } from './state';

export function generateSecretManuals(): SecretManual[] {
  const manuals: SecretManual[] = [];

  // 凡品秘籍 (1-20)
  for (let i = 1; i <= 20; i++) {
    const names = [
      '基础剑诀', '吐纳心法', '轻功步法', '护体真气', '炼气术',
      '基础拳法', '寒冰掌', '烈火功', '御风术', '土墙诀',
      '金光诀', '木生长术', '水镜术', '雷电掌', '石肤术',
      '血气功', '精神凝聚', '速度爆发', '铁布衫', '回春术'
    ];
    
    const categories = ['combat', 'alchemy', 'refining', 'formation', 'cultivation'];
    
    manuals.push({
      id: `secret-manual-${i}`,
      name: names[i - 1],
      desc: `基础修真秘籍，适合初学者修炼。`,
      category: categories[i % 5] as any,
      rarity: 'common',
      learned: false,
      effect: '战斗力+5%，修炼效率+2%',
      requirements: ['炼气·三层'],
      count: 1
    });
  }

  // 稀有秘籍 (21-50)
  for (let i = 21; i <= 50; i++) {
    const names = [
      '飞剑术', '真气护体', '九转玄功', '无影步', '万剑诀',
      '雷神降世', '寒冰领域', '烈焰焚天', '大地守护', '疾风步',
      '紫电狂雷', '玄冰护盾', '赤炎战甲', '厚土堡垒', '青木回春',
      '金光护体', '水流操控', '风神腿', '地震术', '生命吸取'
    ];
    
    const categories = ['combat', 'alchemy', 'refining', 'formation', 'cultivation'];
    const idx = i - 21;
    
    manuals.push({
      id: `secret-manual-${i}`,
      name: names[idx],
      desc: `进阶修真秘籍，需要一定修为基础才能领悟。`,
      category: categories[idx % 5] as any,
      rarity: 'rare',
      learned: false,
      effect: '战斗力+15%，修炼效率+5%，历练加成+10%',
      requirements: ['筑基·初期'],
      count: 1
    });
  }

  // 史诗秘籍 (51-80)
  for (let i = 51; i <= 80; i++) {
    const names = [
      '太虚剑意', '混沌战体', '星辰炼体术', '虚空步法', '万法归宗',
      '雷帝降世', '冰皇封天', '炎帝焚天录', '地尊守护', '风神逍遥步',
      '金仙不灭体', '水帝玄功', '木祖生命诀', '雷神审判', '土元不灭',
      '血魔真经', '魂天传承', '时空间道', '轮回法则', '创世之力'
    ];
    
    const categories = ['combat', 'alchemy', 'refining', 'formation', 'cultivation'];
    const idx = i - 51;
    
    manuals.push({
      id: `secret-manual-${i}`,
      name: names[idx],
      desc: `传说级修真秘籍，蕴含天地至理，悟之可一步登天。`,
      category: categories[idx % 5] as any,
      rarity: 'epic',
      learned: false,
      effect: '战斗力+35%，修炼效率+15%，突破成功率+20%，历练加成+25%',
      requirements: ['金丹·初期'],
      count: 1
    });
  }

  // 传说秘籍 (81-100)
  for (let i = 81; i <= 100; i++) {
    const names = [
      '道祖真经', '混沌开天诀', '鸿蒙创世录', '大道无极', '天道轮回',
      '万古长青', '不朽真身', '仙帝传承', '神皇印记', '圣人之道',
      '时空法则', '命运掌控', '因果律令', '生死簿', '轮回盘',
      '创世之光', '灭世黑洞', '阴阳太极', '八卦无极', '九天玄雷'
    ];
    
    const categories = ['combat', 'alchemy', 'refining', 'formation', 'cultivation'];
    const idx = i - 81;
    
    manuals.push({
      id: `secret-manual-${i}`,
      name: names[idx],
      desc: `绝世神级秘籍，传说中唯有天命之人方能领悟其真谛。`,
      category: categories[idx % 5] as any,
      rarity: 'legendary',
      learned: false,
      effect: '战斗力+100%，修炼效率+50%，突破成功率+50%，历练加成+100%，全属性+30%',
      requirements: ['元婴·初期'],
      count: 1
    });
  }

  // 新增特殊秘籍 (101-110) - 超绝传说级
  const specialManuals = [
    {
      id: 'secret-manual-101',
      name: '《天道化凡诀》',
      desc: '传说中的天道功法，可将仙力化为凡力，重修大道，脱胎换骨。',
      category: 'cultivation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '修炼效率+200%，突破成功率+150%，全属性+100%，可以重修境界',
      requirements: ['化神·圆满'],
      count: 1
    },
    {
      id: 'secret-manual-102',
      name: '《万法熔炉经》',
      desc: '融合天下万法的无上功法，可吞噬他人功法化为己用。',
      category: 'combat' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '战斗力+500%，可融合功法，修炼所有功法无限制',
      requirements: ['返虚·中期'],
      count: 1
    },
    {
      id: 'secret-manual-103',
      name: '《时空乾坤印》',
      desc: '掌控时空之力的秘法，可逆转时间，穿梭空间。',
      category: 'formation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '可瞬间移动，时间回溯，空间封锁，修炼速度+300%',
      requirements: ['合体·后期'],
      count: 1
    },
    {
      id: 'secret-manual-104',
      name: '《九天炼神鼎》',
      desc: '上古炼器秘法，可炼制神器级装备。',
      category: 'refining' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '炼器成功率+200%，可炼制神器，所有属性+150%',
      requirements: ['大乘·初期'],
      count: 1
    },
    {
      id: 'secret-manual-105',
      name: '《鸿蒙造化丹》',
      desc: '太古炼丹秘术，可炼制逆天改命的仙丹。',
      category: 'alchemy' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '炼丹成功率+200%，可炼制仙丹，寿命+10000年',
      requirements: ['大乘·中期'],
      count: 1
    },
    {
      id: 'secret-manual-106',
      name: '《轮回六道经》',
      desc: '掌控轮回之力的无上法门，可转世重生，保留记忆。',
      category: 'cultivation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '可转世重生，保留所有修为和记忆，每次转世实力+50%',
      requirements: ['渡劫·初期'],
      count: 1
    },
    {
      id: 'secret-manual-107',
      name: '《混沌开辟诀》',
      desc: '开天辟地的无上功法，可创造世界，毁灭天地。',
      category: 'combat' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '战斗力+1000%，可创造小世界，毁灭之力，修炼无上限',
      requirements: ['真仙·初期'],
      count: 1
    },
    {
      id: 'secret-manual-108',
      name: '《阴阳五行轮》',
      desc: '融合阴阳五行的终极秘法，可操控天地法则。',
      category: 'formation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '可操控阴阳五行，改变天地法则，全属性+300%',
      requirements: ['真仙·中期'],
      count: 1
    },
    {
      id: 'secret-manual-109',
      name: '《大道归一典》',
      desc: '万法归一的至高法门，可熔炼天下万法为一。',
      category: 'cultivation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '所有功法效果翻倍，修炼效率+500%，可创造新功法',
      requirements: ['金仙·初期'],
      count: 1
    },
    {
      id: 'secret-manual-110',
      name: '《鸿蒙紫气图》',
      desc: '记录鸿蒙紫气的神秘图谱，得之可一步成圣。',
      category: 'cultivation' as const,
      rarity: 'legendary' as const,
      learned: false,
      effect: '直接成圣，大道圆满，万法不侵，与天同寿',
      requirements: ['圣人·种子'],
      count: 1
    }
  ];

  // 添加特殊秘籍到数组中
  specialManuals.forEach(manual => {
    manuals.push(manual);
  });

  return manuals;
}