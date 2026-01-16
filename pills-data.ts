import { Pill } from './state';

export function generatePills(): Pill[] {
  const pills: Pill[] = [];

  // 基础丹药 (1-20) - 炼制难度：入门级
  const basicPills = [
    {
      name: '聚气丹',
      desc: '基础修炼丹药，提升少量修为',
      type: 'cultivation' as const,
      rarity: 'common' as const,
      effect: { xiuwei: 200, efficiency: 1.1 },
      cost: 50,
      duration: 3600000,
      difficulty: '入门'
    },
    {
      name: '回血丹',
      desc: '恢复体力的基础丹药',
      type: 'recovery' as const,
      rarity: 'common' as const,
      effect: { health: 150 },
      cost: 30,
      duration: 0,
      difficulty: '入门'
    },
    {
      name: '清心丹',
      desc: '清心明目，提升悟性',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { breakthrough: 1.1, cultivation: 1.05 },
      cost: 80,
      duration: 7200000,
      difficulty: '入门'
    },
    {
      name: '养神丹',
      desc: '滋养元神，修炼更持久',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { cultivation: 1.08, health: 50 },
      cost: 60,
      duration: 10800000,
      difficulty: '入门'
    },
    {
      name: '小回灵丹',
      desc: '快速恢复灵气的丹药',
      type: 'recovery' as const,
      rarity: 'common' as const,
      effect: { health: 100, xiuwei: 50 },
      cost: 40,
      duration: 0,
      difficulty: '入门'
    },
    {
      name: '筑基丹',
      desc: '辅助筑基的丹药，提高成功率',
      type: 'breakthrough' as const,
      rarity: 'common' as const,
      effect: { breakthrough: 1.2 },
      cost: 120,
      duration: 0,
      difficulty: '基础'
    },
    {
      name: '凝气散',
      desc: '凝聚体内灵气的散剂',
      type: 'cultivation' as const,
      rarity: 'common' as const,
      effect: { xiuwei: 150, efficiency: 1.05 },
      cost: 35,
      duration: 1800000,
      difficulty: '入门'
    },
    {
      name: '定神丸',
      desc: '稳定心神的小药丸',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { cultivation: 1.03, breakthrough: 1.05 },
      cost: 45,
      duration: 5400000,
      difficulty: '入门'
    },
    {
      name: '活血膏',
      desc: '活血化瘀的外用膏药',
      type: 'recovery' as const,
      rarity: 'common' as const,
      effect: { health: 200 },
      cost: 25,
      duration: 0,
      difficulty: '入门'
    },
    {
      name: '辟谷丹',
      desc: '可代替食物的丹药，专心修炼',
      type: 'cultivation' as const,
      rarity: 'common' as const,
      effect: { efficiency: 1.15 },
      cost: 55,
      duration: 14400000,
      difficulty: '基础'
    },
    {
      name: '增元丹',
      desc: '增加元气的基础丹药',
      type: 'cultivation' as const,
      rarity: 'common' as const,
      effect: { xiuwei: 180, health: 30 },
      cost: 42,
      duration: 7200000,
      difficulty: '入门'
    },
    {
      name: '安神丹',
      desc: '安定心神，修炼时更加专注',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { cultivation: 1.06, efficiency: 1.08 },
      cost: 48,
      duration: 9000000,
      difficulty: '入门'
    },
    {
      name: '养血丹',
      desc: '滋养血液，增强体质',
      type: 'body' as const,
      rarity: 'common' as const,
      effect: { health: 180, cultivation: 1.04 },
      cost: 38,
      duration: 10800000,
      difficulty: '入门'
    },
    {
      name: '明目丹',
      desc: '清肝明目，提升感知',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { breakthrough: 1.08, cultivation: 1.02 },
      cost: 52,
      duration: 12600000,
      difficulty: '基础'
    },
    {
      name: '润喉散',
      desc: '润喉开音，施法更顺畅',
      type: 'cultivation' as const,
      rarity: 'common' as const,
      effect: { efficiency: 1.12, xiuwei: 120 },
      cost: 36,
      duration: 5400000,
      difficulty: '入门'
    },
    {
      name: '健体丸',
      desc: '强健体魄，增强体力',
      type: 'body' as const,
      rarity: 'common' as const,
      effect: { health: 220, cultivation: 1.05 },
      cost: 44,
      duration: 14400000,
      difficulty: '基础'
    },
    {
      name: '静心丸',
      desc: '静心凝神，排除杂念',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { cultivation: 1.07, breakthrough: 1.06 },
      cost: 58,
      duration: 16200000,
      difficulty: '基础'
    },
    {
      name: '补气丹',
      desc: '补充气血，恢复精力',
      type: 'recovery' as const,
      rarity: 'common' as const,
      effect: { health: 160, xiuwei: 80 },
      cost: 46,
      duration: 0,
      difficulty: '入门'
    },
    {
      name: '开窍散',
      desc: '开启九窍，增强感知',
      type: 'mental' as const,
      rarity: 'common' as const,
      effect: { breakthrough: 1.12, cultivation: 1.08 },
      cost: 65,
      duration: 18000000,
      difficulty: '基础'
    },
    {
      name: '延寿丹',
      desc: '延年益寿，增加寿命',
      type: 'special' as const,
      rarity: 'common' as const,
      effect: { health: 100, cultivation: 1.03 },
      cost: 75,
      duration: 86400000,
      difficulty: '基础'
    }
  ];

  // 进阶丹药 (21-40) - 炼制难度：熟练级
  const advancedPills = [
    {
      name: '金丹',
      desc: '金丹期修士必备的丹药',
      type: 'cultivation' as const,
      rarity: 'rare' as const,
      effect: { xiuwei: 800, efficiency: 1.3, breakthrough: 1.15 },
      cost: 500,
      duration: 7200000,
      difficulty: '熟练'
    },
    {
      name: '元婴丹',
      desc: '凝聚元神的珍贵丹药',
      type: 'breakthrough' as const,
      rarity: 'epic' as const,
      effect: { breakthrough: 1.4, xiuwei: 1200 },
      cost: 1200,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '九转还魂丹',
      desc: '九转炼制，功效神奇',
      type: 'recovery' as const,
      rarity: 'epic' as const,
      effect: { health: 500, xiuwei: 300 },
      cost: 800,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '淬骨丹',
      desc: '淬炼骨骼，强化肉身',
      type: 'body' as const,
      rarity: 'rare' as const,
      effect: { health: 300, cultivation: 1.2 },
      cost: 600,
      duration: 10800000,
      difficulty: '熟练'
    },
    {
      name: '洗髓丹',
      desc: '洗涤骨髓，改变体质',
      type: 'body' as const,
      rarity: 'epic' as const,
      effect: { cultivation: 1.25, breakthrough: 1.1 },
      cost: 1000,
      duration: 21600000,
      difficulty: '精通'
    },
    {
      name: '化神丹',
      desc: '帮助化神的丹药',
      type: 'breakthrough' as const,
      rarity: 'epic' as const,
      effect: { breakthrough: 1.5, xiuwei: 1500 },
      cost: 1500,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '培元丹',
      desc: '培养元气的温和丹药',
      type: 'cultivation' as const,
      rarity: 'rare' as const,
      effect: { xiuwei: 600, efficiency: 1.2 },
      cost: 450,
      duration: 14400000,
      difficulty: '熟练'
    },
    {
      name: '固本培元丹',
      desc: '巩固根基，培养元气',
      type: 'cultivation' as const,
      rarity: 'rare' as const,
      effect: { xiuwei: 700, cultivation: 1.15 },
      cost: 550,
      duration: 21600000,
      difficulty: '熟练'
    },
    {
      name: '大还丹',
      desc: '功效强大的还魂丹药',
      type: 'recovery' as const,
      rarity: 'epic' as const,
      effect: { health: 800, xiuwei: 500 },
      cost: 900,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '破障丹',
      desc: '打破修炼障壁的特殊丹药',
      type: 'breakthrough' as const,
      rarity: 'epic' as const,
      effect: { breakthrough: 1.6 },
      cost: 1300,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '通天丹',
      desc: '通天彻地，功效非凡',
      type: 'cultivation' as const,
      rarity: 'epic' as const,
      effect: { xiuwei: 1000, efficiency: 1.35 },
      cost: 1100,
      duration: 28800000,
      difficulty: '精通'
    },
    {
      name: '炼形丹',
      desc: '淬炼形体，重塑肉身',
      type: 'body' as const,
      rarity: 'rare' as const,
      effect: { health: 450, cultivation: 1.22 },
      cost: 680,
      duration: 25200000,
      difficulty: '熟练'
    },
    {
      name: '凝神露',
      desc: '凝聚精神，提升悟性',
      type: 'mental' as const,
      rarity: 'rare' as const,
      effect: { breakthrough: 1.25, cultivation: 1.18 },
      cost: 720,
      duration: 32400000,
      difficulty: '熟练'
    },
    {
      name: '冲虚丹',
      desc: '冲击虚无，突破境界',
      type: 'breakthrough' as const,
      rarity: 'epic' as const,
      effect: { breakthrough: 1.45, xiuwei: 900 },
      cost: 1050,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '归元丹',
      desc: '回归本元，重塑根基',
      type: 'cultivation' as const,
      rarity: 'rare' as const,
      effect: { xiuwei: 750, efficiency: 1.28 },
      cost: 620,
      duration: 19800000,
      difficulty: '熟练'
    },
    {
      name: '易筋丹',
      desc: '易筋换骨，脱胎换骨',
      type: 'body' as const,
      rarity: 'epic' as const,
      effect: { health: 550, cultivation: 1.3 },
      cost: 950,
      duration: 28800000,
      difficulty: '精通'
    },
    {
      name: '破凡丹',
      desc: '破凡成仙，蜕变超凡',
      type: 'breakthrough' as const,
      rarity: 'epic' as const,
      effect: { breakthrough: 1.55, xiuwei: 1100 },
      cost: 1350,
      duration: 0,
      difficulty: '精通'
    },
    {
      name: '养魂丹',
      desc: '滋养灵魂，壮大元神',
      type: 'mental' as const,
      rarity: 'rare' as const,
      effect: { cultivation: 1.24, breakthrough: 1.2 },
      cost: 780,
      duration: 27000000,
      difficulty: '熟练'
    },
    {
      name: '纯阳丹',
      desc: '纯阳之力，驱邪避魔',
      type: 'special' as const,
      rarity: 'rare' as const,
      effect: { health: 400, cultivation: 1.26, xiuwei: 650 },
      cost: 820,
      duration: 21600000,
      difficulty: '熟练'
    },
    {
      name: '太阴丹',
      desc: '太阴之能，滋养阴元',
      type: 'special' as const,
      rarity: 'rare' as const,
      effect: { health: 380, cultivation: 1.23, efficiency: 1.32 },
      cost: 760,
      duration: 23400000,
      difficulty: '熟练'
    }
  ];

  // 传说丹药 (41-50) - 炼制难度：大师级
  const legendaryPills = [
    {
      name: '九转金丹',
      desc: '九转炼制的金丹，功效惊人',
      type: 'cultivation' as const,
      rarity: 'legendary' as const,
      effect: { xiuwei: 2000, efficiency: 1.6, breakthrough: 1.3 },
      cost: 3000,
      duration: 43200000,
      difficulty: '大师'
    },
    {
      name: '太上还魂丹',
      desc: '太上老君秘传，死而复生',
      type: 'recovery' as const,
      rarity: 'legendary' as const,
      effect: { health: 2000, xiuwei: 1500 },
      cost: 5000,
      duration: 0,
      difficulty: '大师'
    },
    {
      name: '混元一气丹',
      desc: '混元一气，天地同寿',
      type: 'breakthrough' as const,
      rarity: 'legendary' as const,
      effect: { breakthrough: 2.0, xiuwei: 2500 },
      cost: 6000,
      duration: 0,
      difficulty: '大师'
    },
    {
      name: '造化丹',
      desc: '夺天地造化，逆天改命',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 1500, cultivation: 1.8, efficiency: 2.0 },
      cost: 4500,
      duration: 86400000,
      difficulty: '大师'
    },
    {
      name: '乾坤丹',
      desc: '乾坤再造，脱胎换骨',
      type: 'body' as const,
      rarity: 'legendary' as const,
      effect: { health: 1800, cultivation: 1.7 },
      cost: 4000,
      duration: 129600000,
      difficulty: '大师'
    },
    {
      name: '阴阳合和丹',
      desc: '阴阳调和，万法归一',
      type: 'cultivation' as const,
      rarity: 'legendary' as const,
      effect: { xiuwei: 2200, efficiency: 1.8, breakthrough: 1.6 },
      cost: 4200,
      duration: 64800000,
      difficulty: '大师'
    },
    {
      name: '渡劫丹',
      desc: '渡劫飞升，直指大道',
      type: 'breakthrough' as const,
      rarity: 'legendary' as const,
      effect: { breakthrough: 2.5, xiuwei: 3000 },
      cost: 8000,
      duration: 0,
      difficulty: '宗师'
    },
    {
      name: '长生不老丹',
      desc: '长生不老，与天同寿',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 3000, cultivation: 2.0, efficiency: 1.5 },
      cost: 10000,
      duration: 259200000,
      difficulty: '宗师'
    },
    {
      name: '大道金丹',
      desc: '直指大道，一步登天',
      type: 'cultivation' as const,
      rarity: 'legendary' as const,
      effect: { xiuwei: 3500, efficiency: 2.2, breakthrough: 1.8 },
      cost: 7000,
      duration: 172800000,
      difficulty: '宗师'
    },
    {
      name: '归墟丹',
      desc: '归于虚无，重获新生',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 2500, cultivation: 1.9, xiuwei: 2800 },
      cost: 5500,
      duration: 216000000,
      difficulty: '大师'
    }
  ];

  // 特殊丹药 (51-70) - 炼制难度：秘传级
  const specialPills = [
    {
      name: '时光丹',
      desc: '逆转时光，重返青春',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 1000, cultivation: 1.5, efficiency: 1.8 },
      cost: 9000,
      duration: 432000000,
      difficulty: '秘传'
    },
    {
      name: '轮回丹',
      desc: '轮回转世，记忆不失',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { breakthrough: 3.0, cultivation: 2.2, xiuwei: 4000 },
      cost: 12000,
      duration: 0,
      difficulty: '神话'
    },
    {
      name: '因果丹',
      desc: '斩断因果，逍遥自在',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { cultivation: 2.5, breakthrough: 2.2, efficiency: 2.5 },
      cost: 15000,
      duration: 864000000,
      difficulty: '神话'
    },
    {
      name: '虚无丹',
      desc: '虚无缥缈，如梦如幻',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 2000, cultivation: 2.8, xiuwei: 3200 },
      cost: 8000,
      duration: 345600000,
      difficulty: '秘传'
    },
    {
      name: '创世丹',
      desc: '开天辟地，创造世界',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 5000, cultivation: 3.0, efficiency: 3.0, xiuwei: 5000 },
      cost: 20000,
      duration: 1296000000,
      difficulty: '神话'
    },
    {
      name: '灭世丹',
      desc: '灭世重生，破而后立',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { breakthrough: 4.0, cultivation: 3.5, xiuwei: 6000 },
      cost: 25000,
      duration: 0,
      difficulty: '神话'
    },
    {
      name: '永恒丹',
      desc: '永恒不灭，万劫不磨',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 8000, cultivation: 4.0, efficiency: 2.8 },
      cost: 18000,
      duration: 2592000000,
      difficulty: '神话'
    },
    {
      name: '混沌丹',
      desc: '混沌初开，万法之源',
      type: 'cultivation' as const,
      rarity: 'legendary' as const,
      effect: { xiuwei: 8000, efficiency: 3.5, breakthrough: 2.8 },
      cost: 16000,
      duration: 1728000000,
      difficulty: '神话'
    },
    {
      name: '鸿蒙丹',
      desc: '鸿蒙紫气，大道根基',
      type: 'breakthrough' as const,
      rarity: 'legendary' as const,
      effect: { breakthrough: 5.0, cultivation: 4.5, xiuwei: 10000 },
      cost: 30000,
      duration: 0,
      difficulty: '神话'
    },
    {
      name: '大道丹',
      desc: '直指大道，超脱轮回',
      type: 'special' as const,
      rarity: 'legendary' as const,
      effect: { health: 10000, cultivation: 5.0, efficiency: 4.0, xiuwei: 12000 },
      cost: 50000,
      duration: 5184000000,
      difficulty: '神话'
    }
  ];

  // 将所有丹药添加到数组中
  basicPills.forEach((pill, index) => {
    pills.push({
      id: `pill-basic-${index + 1}`,
      ...pill,
      unlocked: true,
      owned: 0
    });
  });

  advancedPills.forEach((pill, index) => {
    pills.push({
      id: `pill-advanced-${index + 21}`,
      ...pill,
      unlocked: pill.rarity === 'common',
      owned: 0
    });
  });

  legendaryPills.forEach((pill, index) => {
    pills.push({
      id: `pill-legendary-${index + 41}`,
      ...pill,
      unlocked: false,
      owned: 0
    });
  });

  specialPills.forEach((pill, index) => {
    pills.push({
      id: `pill-special-${index + 51}`,
      ...pill,
      unlocked: false,
      owned: 0
    });
  });

  return pills;
}