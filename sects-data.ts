import { Sect } from './state';

// 100个普通门派 + 10个隐藏门派
export const generateSects = (): Sect[] => {
  const sects: Sect[] = [];

  // 1星门派 (20个) - 初期可进入
  for (let i = 1; i <= 20; i++) {
    sects.push({
      id: `sect-1star-${i}`,
      name: `${['青云', '白鹤', '青松', '紫竹', '金风', '玉泉', '明月', '清风', '流水', '白云'][i % 10]}${['宗', '门', '派', '阁', '庄'][Math.floor(i / 10)]}`,
      desc: '小型修真门派，底蕴有限但心性纯良',
      starLevel: 1,
      type: 'normal',
      entryCost: 100 + i * 10,
      minRealmIndex: 0,
      maxRealmIndex: 10, // 筑基期
      benefits: {
        efficiencyBonus: 0.05 + i * 0.002,
        breakthroughBonus: 0.02 + i * 0.001,
      },
      secretManuals: [`basic-manual-${i % 5 + 1}`],
      joined: false,
      level: 0,
      contribution: 0
    });
  }

  // 2星门派 (25个) - 筑基期可进入
  for (let i = 1; i <= 25; i++) {
    sects.push({
      id: `sect-2star-${i}`,
      name: `${['天剑', '地煞', '玄天', '苍穹', '九幽', '烈焰', '寒冰', '雷霆', '狂风', '暴雨'][i % 10]}${['宗', '门', '派', '阁', '庄'][Math.floor(i / 10)]}`,
      desc: '中等修真门派，有一定传承和实力',
      starLevel: 2,
      type: 'normal',
      entryCost: 500 + i * 20,
      minRealmIndex: 9,
      maxRealmIndex: 20, // 金丹期
      benefits: {
        efficiencyBonus: 0.08 + i * 0.003,
        breakthroughBonus: 0.04 + i * 0.002,
        adventureBonus: 0.03 + i * 0.001,
      },
      secretManuals: [`intermediate-manual-${i % 8 + 1}`],
      joined: false,
      level: 0,
      contribution: 0
    });
  }

  // 3星门派 (25个) - 金丹期可进入
  for (let i = 1; i <= 25; i++) {
    sects.push({
      id: `sect-3star-${i}`,
      name: `${['紫霄', '太虚', '混元', '无极', '八卦', '阴阳', '五行', '星辰', '日月', '天地'][i % 10]}${['宫', '殿', '府', '观', '堂'][Math.floor(i / 10)]}`,
      desc: '大型修真门派，传承悠久，实力雄厚',
      starLevel: 3,
      type: 'normal',
      entryCost: 2000 + i * 50,
      minRealmIndex: 18,
      maxRealmIndex: 30, // 元婴期
      benefits: {
        efficiencyBonus: 0.12 + i * 0.004,
        breakthroughBonus: 0.06 + i * 0.002,
        adventureBonus: 0.05 + i * 0.002,
        alchemyBonus: 0.03 + i * 0.001,
      },
      secretManuals: [`advanced-manual-${i % 10 + 1}`],
      joined: false,
      level: 0,
      contribution: 0
    });
  }

  // 4星门派 (20个) - 元婴期可进入
  for (let i = 1; i <= 20; i++) {
    sects.push({
      id: `sect-4star-${i}`,
      name: `${['瑶池', '昆仑', '蓬莱', '方丈', '瀛洲', '归墟', '不周', '扶桑', '广寒', '天宫'][i % 10]}${['圣地', '仙府', '神宫', '天界'][Math.floor(i / 5)]}`,
      desc: '顶级修真门派，接近仙道，神秘莫测',
      starLevel: 4,
      type: 'normal',
      entryCost: 10000 + i * 200,
      minRealmIndex: 27,
      maxRealmIndex: 40, // 化神期
      benefits: {
        efficiencyBonus: 0.18 + i * 0.005,
        breakthroughBonus: 0.10 + i * 0.003,
        adventureBonus: 0.08 + i * 0.002,
        alchemyBonus: 0.06 + i * 0.002,
      },
      secretManuals: [`master-manual-${i % 12 + 1}`],
      joined: false,
      level: 0,
      contribution: 0
    });
  }

  // 5星门派 (10个) - 化神期可进入
  for (let i = 1; i <= 10; i++) {
    sects.push({
      id: `sect-5star-${i}`,
      name: `${['天道', '仙道', '神道', '圣道', '尊道'][Math.floor((i-1)/2)]}${['宗门', '圣地'][i % 2]}`,
      desc: '传说中的修真圣地，只有达到一定境界才能进入',
      starLevel: 5,
      type: 'normal',
      entryCost: 50000 + i * 1000,
      minRealmIndex: 35,
      benefits: {
        efficiencyBonus: 0.25 + i * 0.01,
        breakthroughBonus: 0.15 + i * 0.005,
        adventureBonus: 0.12 + i * 0.003,
        alchemyBonus: 0.10 + i * 0.002,
      },
      secretManuals: [`legendary-manual-${i % 15 + 1}`],
      joined: false,
      level: 0,
      contribution: 0
    });
  }

  // 10个隐藏门派 - 需要特殊机缘发现
  const hiddenSects = [
    {
      id: 'hidden-immortal-palace',
      name: '无极仙宫',
      desc: '传说中的上古仙宫，藏着无上传承',
      hiddenChance: 0.001,
      entryCost: 100000,
      benefits: {
        efficiencyBonus: 0.5,
        breakthroughBonus: 0.3,
        adventureBonus: 0.2,
        alchemyBonus: 0.15,
      },
      secretManuals: ['immortal-legacy']
    },
    {
      id: 'hidden-demon-sect',
      name: '九幽魔殿',
      desc: '魔道至高圣地，诡异而强大',
      hiddenChance: 0.001,
      entryCost: 80000,
      benefits: {
        efficiencyBonus: 0.4,
        breakthroughBonus: 0.35,
        adventureBonus: 0.25,
      },
      secretManuals: ['demon-forbidden-art']
    },
    {
      id: 'hidden-buddha-land',
      name: '西天佛土',
      desc: '佛门圣地，慈悲为怀但实力惊人',
      hiddenChance: 0.001,
      entryCost: 90000,
      benefits: {
        efficiencyBonus: 0.35,
        breakthroughBonus: 0.25,
        alchemyBonus: 0.2,
      },
      secretManuals: ['buddha-sutra']
    },
    {
      id: 'hidden-sword-pavilion',
      name: '天剑阁',
      desc: '剑修的终极圣地，一剑破万法',
      hiddenChance: 0.0008,
      entryCost: 75000,
      benefits: {
        efficiencyBonus: 0.3,
        breakthroughBonus: 0.2,
        adventureBonus: 0.3,
      },
      secretManuals: ['heaven-sword-technique']
    },
    {
      id: 'hidden-alchemy-hall',
      name: '丹神殿',
      desc: '炼丹师的至高殿堂，能炼制神丹',
      hiddenChance: 0.001,
      entryCost: 85000,
      benefits: {
        efficiencyBonus: 0.25,
        alchemyBonus: 0.4,
      },
      secretManuals: ['divine-alchemy']
    },
    {
      id: 'hidden-formation-palace',
      name: '八卦神宫',
      desc: '阵法大师的隐居地，藏有上古阵图',
      hiddenChance: 0.0005,
      entryCost: 95000,
      benefits: {
        efficiencyBonus: 0.2,
        adventureBonus: 0.15,
        breakthroughBonus: 0.3,
      },
      secretManuals: ['ancient-formation']
    },
    {
      id: 'hidden-beast-mountain',
      name: '万兽山',
      desc: '灵兽的圣地，可驯服神兽',
      hiddenChance: 0.001,
      entryCost: 70000,
      benefits: {
        efficiencyBonus: 0.15,
        adventureBonus: 0.4,
      },
      secretManuals: ['beast-taming-art']
    },
    {
      id: 'hidden-time-tower',
      name: '时光之塔',
      desc: '能操控时间的神秘建筑',
      hiddenChance: 0.0003,
      entryCost: 150000,
      benefits: {
        efficiencyBonus: 0.6,
        breakthroughBonus: 0.4,
      },
      secretManuals: ['time-manipulation']
    },
    {
      id: 'hidden-space-palace',
      name: '虚空神殿',
      desc: '空间系修士的终极追求',
      hiddenChance: 0.0002,
      entryCost: 120000,
      benefits: {
        efficiencyBonus: 0.35,
        adventureBonus: 0.35,
      },
      secretManuals: ['space-void-art']
    },
    {
      id: 'hidden-chaos-abode',
      name: '混沌仙府',
      desc: '混沌初开时的第一座仙府',
      hiddenChance: 0.0001,
      entryCost: 200000,
      benefits: {
        efficiencyBonus: 0.8,
        breakthroughBonus: 0.5,
        adventureBonus: 0.4,
        alchemyBonus: 0.3,
      },
      secretManuals: ['chaos-creation']
    }
  ];

  hiddenSects.forEach((sect, index) => {
    sects.push({
      id: sect.id,
      name: sect.name,
      desc: sect.desc,
      starLevel: 5,
      type: 'hidden',
      entryCost: sect.entryCost,
      minRealmIndex: 20,
      hiddenChance: sect.hiddenChance,
      benefits: sect.benefits,
      secretManuals: sect.secretManuals,
      joined: false,
      level: 0,
      contribution: 0
    });
  });

  return sects;
};