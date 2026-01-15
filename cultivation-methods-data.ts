import { CultivationMethod } from './state';

export function generateCultivationMethods(): CultivationMethod[] {
  const methods: CultivationMethod[] = [];

  // 凡品功法 - 入门级别
  const mortalMethods = [
    {
      name: '吐纳术',
      desc: '基础的修炼功法，缓慢吸收天地灵气',
      type: 'basic' as const,
      efficiencyBonus: 0.8,
      breakthroughBonus: 0.9,
      cultivationBonus: 0.7,
      cost: 1000
    },
    {
      name: '导引术',
      desc: '引导灵气在体内运行的基础功法',
      type: 'basic' as const,
      efficiencyBonus: 0.9,
      breakthroughBonus: 0.9,
      cultivationBonus: 0.8,
      cost: 1500
    },
    {
      name: '静心诀',
      desc: '稳定心境，减少走火入魔的功法',
      type: 'basic' as const,
      efficiencyBonus: 0.7,
      breakthroughBonus: 1.1,
      cultivationBonus: 0.6,
      cost: 1200
    },
    {
      name: '养气功',
      desc: '培养元气，根基扎实的慢功夫',
      type: 'basic' as const,
      efficiencyBonus: 0.85,
      breakthroughBonus: 1.0,
      cultivationBonus: 0.75,
      cost: 800
    },
    {
      name: '炼体术',
      desc: '强化肉身，为修炼打下坚实基础',
      type: 'basic' as const,
      efficiencyBonus: 0.75,
      breakthroughBonus: 0.95,
      cultivationBonus: 0.85,
      cost: 1000
    },
    {
      name: '聚灵功',
      desc: '聚集周围灵气，提高修炼效率',
      type: 'basic' as const,
      efficiencyBonus: 1.0,
      breakthroughBonus: 0.9,
      cultivationBonus: 0.7,
      cost: 1800
    },
    {
      name: '五行诀',
      desc: '调和五行属性，平衡修为进境',
      type: 'basic' as const,
      efficiencyBonus: 0.9,
      breakthroughBonus: 1.0,
      cultivationBonus: 0.8,
      cost: 2000
    },
    {
      name: '引气入体',
      desc: '将外界灵气引入体内的基础法门',
      type: 'basic' as const,
      efficiencyBonus: 0.85,
      breakthroughBonus: 0.95,
      cultivationBonus: 0.7,
      cost: 1200
    },
    {
      name: '呼吸吐纳法',
      desc: '通过特殊呼吸法吸收天地灵气',
      type: 'basic' as const,
      efficiencyBonus: 0.8,
      breakthroughBonus: 1.0,
      cultivationBonus: 0.75,
      cost: 900
    },
    {
      name: '心法入门',
      desc: '修真界最基础的心法法门',
      type: 'basic' as const,
      efficiencyBonus: 0.95,
      breakthroughBonus: 0.9,
      cultivationBonus: 0.65,
      cost: 1600
    }
  ];

  // 玄品功法 - 进阶级别
  const mysticMethods = [
    {
      name: '玄天功',
      desc: '玄奥无比的上古功法，修炼速度极快',
      type: 'mystic' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.2,
      cost: 8000,
      rarity: 'rare' as const
    },
    {
      name: '紫霄神功',
      desc: '传说中紫霄天帝所创的绝学',
      type: 'mystic' as const,
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.3,
      cost: 10000,
      rarity: 'epic' as const
    },
    {
      name: '混元无极功',
      desc: '天地初开时的混元功法',
      type: 'mystic' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.1,
      cost: 9000,
      rarity: 'rare' as const
    },
    {
      name: '九转玄功',
      desc: '需经历九次生死考验才能练成',
      type: 'mystic' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.6,
      cultivationBonus: 1.4,
      cost: 12000,
      rarity: 'epic' as const
    },
    {
      name: '太上忘情录',
      desc: '斩断尘缘，忘却七情六欲的绝学',
      type: 'mystic' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.5,
      cost: 11000,
      rarity: 'rare' as const
    },
    {
      name: '大罗金仙诀',
      desc: '直指大罗金仙境界的无上功法',
      type: 'mystic' as const,
      efficiencyBonus: 1.7,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.6,
      cost: 15000,
      rarity: 'legendary' as const
    },
    {
      name: '三花聚顶功',
      desc: '凝聚三花，直指大道的玄妙功法',
      type: 'mystic' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.2,
      cost: 9500,
      rarity: 'rare' as const
    },
    {
      name: '五气朝元法',
      desc: '调和五脏五气，达到天人合一',
      type: 'mystic' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.3,
      cost: 8500,
      rarity: 'rare' as const
    },
    {
      name: '乾坤大挪移',
      desc: '移动乾坤，变化万千的神奇功法',
      type: 'mystic' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.1,
      cost: 13000,
      rarity: 'epic' as const
    },
    {
      name: '万法归宗',
      desc: '包罗万象，万法皆为一体的功法',
      type: 'mystic' as const,
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.4,
      cost: 14000,
      rarity: 'epic' as const
    }
  ];

  // 剑修功法 - 专精剑道
  const swordMethods = [
    {
      name: '基础剑诀',
      desc: '剑修入门的基础剑法',
      type: 'sword' as const,
      efficiencyBonus: 1.0,
      breakthroughBonus: 1.1,
      cultivationBonus: 0.9,
      cost: 2500
    },
    {
      name: '紫电青霜剑法',
      desc: '如紫电青霜般锋利的剑法',
      type: 'sword' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.1,
      cost: 6000,
      rarity: 'rare' as const
    },
    {
      name: '天外飞仙剑',
      desc: '飘逸如仙，剑出如飞的绝技',
      type: 'sword' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.2,
      cost: 8000,
      rarity: 'rare' as const
    },
    {
      name: '独孤九剑',
      desc: '独孤求败所创的无敌剑法',
      type: 'sword' as const,
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.5,
      cost: 12000,
      rarity: 'epic' as const
    },
    {
      name: '万剑归宗',
      desc: '万千剑法尽归一宗的至高剑道',
      type: 'sword' as const,
      efficiencyBonus: 1.8,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.6,
      cost: 16000,
      rarity: 'legendary' as const
    },
    {
      name: '心剑合一',
      desc: '心与剑合，意到处剑到处',
      type: 'sword' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.4,
      cost: 10000,
      rarity: 'epic' as const
    },
    {
      name: '无形剑气',
      desc: '无形无相，剑气伤人于无形',
      type: 'sword' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.3,
      cost: 7500,
      rarity: 'rare' as const
    },
    {
      name: '剑心通明',
      desc: '通明剑心，剑意自然生',
      type: 'sword' as const,
      efficiencyBonus: 1.1,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.4,
      cost: 5500,
      rarity: 'rare' as const
    },
    {
      name: '七杀剑诀',
      desc: '杀伐之气极重的霸道剑法',
      type: 'sword' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.1,
      cultivationBonus: 1.3,
      cost: 9000,
      rarity: 'rare' as const
    },
    {
      name: '天剑诀',
      desc: '引九天星辰之力入剑的无上剑法',
      type: 'sword' as const,
      efficiencyBonus: 1.7,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.4,
      cost: 14000,
      rarity: 'legendary' as const
    }
  ];

  // 丹修功法 - 专精炼丹
  const pillMethods = [
    {
      name: '炼丹入门',
      desc: '炼丹术的基础法门',
      type: 'pill' as const,
      efficiencyBonus: 0.9,
      breakthroughBonus: 1.1,
      cultivationBonus: 1.2,
      cost: 3000
    },
    {
      name: '百草丹经',
      desc: '记录百草特性的炼丹宝典',
      type: 'pill' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.0,
      cultivationBonus: 1.5,
      cost: 7000,
      rarity: 'rare' as const
    },
    {
      name: '太上丹道',
      desc: '太上老君传下的丹道真诀',
      type: 'pill' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.6,
      cost: 11000,
      rarity: 'epic' as const
    },
    {
      name: '九转还丹诀',
      desc: '炼制九转还丹的无上法门',
      type: 'pill' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.7,
      cost: 13000,
      rarity: 'epic' as const
    },
    {
      name: '药王真经',
      desc: '药王孙思邈留下的丹道秘籍',
      type: 'pill' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.8,
      cost: 15000,
      rarity: 'legendary' as const
    }
  ];

  // 阵修功法 - 专精阵法
  const formationMethods = [
    {
      name: '基础阵法',
      desc: '布阵的基础知识',
      type: 'formation' as const,
      efficiencyBonus: 1.0,
      breakthroughBonus: 1.2,
      cultivationBonus: 0.8,
      cost: 2800
    },
    {
      name: '五行阵图',
      desc: '运用五行相生相克的阵法',
      type: 'formation' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.1,
      cost: 6500,
      rarity: 'rare' as const
    },
    {
      name: '八卦阵法',
      desc: '先天八卦衍化而成的绝阵',
      type: 'formation' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.2,
      cost: 8500,
      rarity: 'rare' as const
    },
    {
      name: '九宫天阵',
      desc: '九宫变化，天机难测的仙阵',
      type: 'formation' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.3,
      cost: 12000,
      rarity: 'epic' as const
    },
    {
      name: '周天星斗大阵',
      desc: '引周天星力布下的惊天大阵',
      type: 'formation' as const,
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.4,
      cost: 14000,
      rarity: 'legendary' as const
    }
  ];

  // 体修功法 - 专精肉身
  const bodyMethods = [
    {
      name: '炼体入门',
      desc: '强化肉身的基础功法',
      type: 'body' as const,
      efficiencyBonus: 0.8,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.1,
      cost: 2200
    },
    {
      name: '金刚不坏功',
      desc: '练就金刚不坏之体的法门',
      type: 'body' as const,
      efficiencyBonus: 1.1,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.3,
      cost: 6000,
      rarity: 'rare' as const
    },
    {
      name: '七十二变',
      desc: '变化无穷的神通法门',
      type: 'body' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.4,
      cost: 8000,
      rarity: 'rare' as const
    },
    {
      name: '八九玄功',
      desc: '天地间最强的变化神功',
      type: 'body' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.5,
      cost: 11000,
      rarity: 'epic' as const
    },
    {
      name: '盘古开天诀',
      desc: '盘古大神传下的开天神功',
      type: 'body' as const,
      efficiencyBonus: 1.7,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.6,
      cost: 16000,
      rarity: 'legendary' as const
    }
  ];

  // 佛修功法 - 专精佛法
  const buddhaMethods = [
    {
      name: '金刚经',
      desc: '佛门根本经典，修金刚不坏之身',
      type: 'buddha' as const,
      efficiencyBonus: 1.0,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.1,
      cost: 3500
    },
    {
      name: '大悲咒',
      desc: '慈悲为怀，普度众生的法门',
      type: 'buddha' as const,
      efficiencyBonus: 1.1,
      breakthroughBonus: 1.1,
      cultivationBonus: 1.3,
      cost: 5500,
      rarity: 'rare' as const
    },
    {
      name: '般若波罗蜜多心经',
      desc: '智慧圆满，见性成佛的无上法门',
      type: 'buddha' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.5,
      cost: 9000,
      rarity: 'epic' as const
    },
    {
      name: '佛光普照诀',
      desc: '佛光普照，净化一切邪魔',
      type: 'buddha' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.3,
      cultivationBonus: 1.4,
      cost: 12000,
      rarity: 'epic' as const
    },
    {
      name: '莲花化身法',
      desc: '化身万千，步步生莲的神通',
      type: 'buddha' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.3,
      cost: 7500,
      rarity: 'rare' as const
    }
  ];

  // 魔修功法 - 专精魔道
  const demonMethods = [
    {
      name: '血魔功',
      desc: '以血为媒，修炼魔力的邪法',
      type: 'demon' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.1,
      cultivationBonus: 1.0,
      cost: 4000
    },
    {
      name: '天魔解体大法',
      desc: '燃烧精血，瞬间爆发的魔功',
      type: 'demon' as const,
      efficiencyBonus: 1.4,
      breakthroughBonus: 1.0,
      cultivationBonus: 1.2,
      cost: 8000,
      rarity: 'rare' as const
    },
    {
      name: '修罗杀道',
      desc: '杀伐之气冲天，威震三界',
      type: 'demon' as const,
      efficiencyBonus: 1.5,
      breakthroughBonus: 1.1,
      cultivationBonus: 1.3,
      cost: 11000,
      rarity: 'epic' as const
    },
    {
      name: '幽冥鬼王诀',
      desc: '来自九幽地府的无上魔功',
      type: 'demon' as const,
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.4,
      cost: 13000,
      rarity: 'epic' as const
    }
  ];

  // 特殊功法 - 罕见奇功
  const specialMethods = [
    {
      name: '御风术',
      desc: '驾驭风云，翱翔九天的轻功',
      type: 'special' as const,
      efficiencyBonus: 1.1,
      breakthroughBonus: 1.3,
      cultivationBonus: 0.9,
      cost: 3200
    },
    {
      name: '隐身诀',
      desc: '气息全无，形影无踪的奇术',
      type: 'special' as const,
      efficiencyBonus: 0.9,
      breakthroughBonus: 1.4,
      cultivationBonus: 1.0,
      cost: 4800,
      rarity: 'rare' as const
    },
    {
      name: '分身术',
      desc: '一分二，二分四的神妙法门',
      type: 'special' as const,
      efficiencyBonus: 1.2,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.1,
      cost: 6800,
      rarity: 'rare' as const
    },
    {
      name: '缩地成寸',
      desc: '一步千里，缩地成寸的神通',
      type: 'special' as const,
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.3,
      cultivationBonus: 0.8,
      cost: 9200,
      rarity: 'epic' as const
    },
    {
      name: '撒豆成兵',
      desc: '一把豆子化作千军万马',
      type: 'special' as const,
      efficiencyBonus: 1.0,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.2,
      cost: 10000,
      rarity: 'epic' as const
    }
  ];

  // 添加所有功法到methods数组
  mortalMethods.forEach((method, index) => {
    methods.push({
      id: `mortal-${index}`,
      name: method.name,
      desc: method.desc,
      type: method.type,
      rarity: 'common',
      efficiencyBonus: method.efficiencyBonus,
      breakthroughBonus: method.breakthroughBonus,
      cultivationBonus: method.cultivationBonus,
      cost: method.cost,
      unlocked: true,
      learned: false
    });
  });

  // 添加其他所有类别的功法
  [...mysticMethods, ...swordMethods, ...pillMethods, ...formationMethods, 
   ...bodyMethods, ...buddhaMethods, ...demonMethods, ...specialMethods].forEach((method, index) => {
    methods.push({
      id: `${method.type}-${index}`,
      name: method.name,
      desc: method.desc,
      type: method.type,
      rarity: method.rarity || 'rare',
      efficiencyBonus: method.efficiencyBonus,
      breakthroughBonus: method.breakthroughBonus,
      cultivationBonus: method.cultivationBonus,
      cost: method.cost,
      unlocked: false,
      learned: false
    });
  });

  return methods;
}