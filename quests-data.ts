import { Quest } from './state';

export const generateQuests = (): Quest[] => {
  const quests: Quest[] = [];

  // 炼气期任务 (1-20)
  for (let i = 1; i <= 20; i++) {
    const questTypes = [
      {
        name: `修炼任务${i}`,
        desc: '努力修炼，提升修为',
        type: 'cultivation' as const,
        target: 5000 + i * 1000,
        lingshi: 100 + i * 20,
        shengwang: 10 + i * 2
      },
      {
        name: `历练任务${i}`,
        desc: '外出历练，收集资源',
        type: 'adventure' as const,
        target: 1 + Math.floor(i / 5),
        lingshi: 200 + i * 30,
        shengwang: 20 + i * 3
      },
      {
        name: `收集任务${i}`,
        desc: '收集指定物品',
        type: 'collection' as const,
        target: 3 + i,
        lingshi: 150 + i * 25,
        xiuwei: 1000 + i * 200
      }
    ];

    const questType = questTypes[i % 3];
    quests.push({
      id: `quest-qi-${i}`,
      name: questType.name,
      desc: questType.desc,
      type: questType.type,
      minLevel: 0,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: questType.target,
      timeLimit: 3600000 + i * 60000, // 1小时 + 递增
      rewards: {
        lingshi: questType.lingshi,
        shengwang: questType.shengwang,
        xiuwei: questType.xiuwei
      }
    });
  }

  // 筑基期任务 (21-40)
  for (let i = 21; i <= 40; i++) {
    const questTypes = [
      {
        name: `筑基修炼${i}`,
        desc: '巩固修为，追求更高境界',
        type: 'cultivation' as const,
        target: 10000 + (i - 20) * 2000,
        lingshi: 500 + (i - 20) * 50,
        shengwang: 50 + (i - 20) * 5
      },
      {
        name: `筑基历练${i}`,
        desc: '挑战更强的对手',
        type: 'adventure' as const,
        target: 2 + Math.floor((i - 20) / 4),
        lingshi: 800 + (i - 20) * 60,
        shengwang: 80 + (i - 20) * 8
      },
      {
        name: `筑基收集${i}`,
        desc: '收集稀有材料',
        type: 'collection' as const,
        target: 5 + (i - 20),
        lingshi: 600 + (i - 20) * 45,
        xiuwei: 5000 + (i - 20) * 500
      }
    ];

    const questType = questTypes[i % 3];
    quests.push({
      id: `quest-zhuji-${i}`,
      name: questType.name,
      desc: questType.desc,
      type: questType.type,
      minLevel: 9,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: questType.target,
      timeLimit: 7200000 + (i - 20) * 120000, // 2小时 + 递增
      rewards: {
        lingshi: questType.lingshi,
        shengwang: questType.shengwang,
        xiuwei: questType.xiuwei
      }
    });
  }

  // 金丹期任务 (41-60)
  for (let i = 41; i <= 60; i++) {
    const questTypes = [
      {
        name: `金丹修炼${i}`,
        desc: '修炼金丹大道，追求长生',
        type: 'cultivation' as const,
        target: 50000 + (i - 40) * 5000,
        lingshi: 1500 + (i - 40) * 100,
        shengwang: 150 + (i - 40) * 10
      },
      {
        name: `金丹历练${i}`,
        desc: '挑战险地，机缘天降',
        type: 'adventure' as const,
        target: 3 + Math.floor((i - 40) / 3),
        lingshi: 2000 + (i - 40) * 150,
        shengwang: 200 + (i - 40) * 15
      },
      {
        name: `金丹收集${i}`,
        desc: '收集天材地宝',
        type: 'collection' as const,
        target: 8 + (i - 40),
        lingshi: 1800 + (i - 40) * 120,
        xiuwei: 20000 + (i - 40) * 1000
      }
    ];

    const questType = questTypes[i % 3];
    quests.push({
      id: `quest-jindan-${i}`,
      name: questType.name,
      desc: questType.desc,
      type: questType.type,
      minLevel: 18,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: questType.target,
      timeLimit: 14400000 + (i - 40) * 240000, // 4小时 + 递增
      rewards: {
        lingshi: questType.lingshi,
        shengwang: questType.shengwang,
        xiuwei: questType.xiuwei
      }
    });
  }

  // 元婴期任务 (61-80)
  for (let i = 61; i <= 80; i++) {
    const questTypes = [
      {
        name: `元婴修炼${i}`,
        desc: '孕育元婴，神通自成',
        type: 'cultivation' as const,
        target: 100000 + (i - 60) * 10000,
        lingshi: 5000 + (i - 60) * 200,
        shengwang: 500 + (i - 60) * 20
      },
      {
        name: `元婴历练${i}`,
        desc: '云游四海，寻找仙缘',
        type: 'adventure' as const,
        target: 5 + Math.floor((i - 60) / 2),
        lingshi: 6000 + (i - 60) * 300,
        shengwang: 600 + (i - 60) * 30
      },
      {
        name: `元婴收集${i}`,
        desc: '收集上古遗物',
        type: 'collection' as const,
        target: 12 + (i - 60),
        lingshi: 5500 + (i - 60) * 250,
        xiuwei: 50000 + (i - 60) * 2000
      }
    ];

    const questType = questTypes[i % 3];
    quests.push({
      id: `quest-yuanying-${i}`,
      name: questType.name,
      desc: questType.desc,
      type: questType.type,
      minLevel: 27,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: questType.target,
      timeLimit: 28800000 + (i - 60) * 300000, // 8小时 + 递增
      rewards: {
        lingshi: questType.lingshi,
        shengwang: questType.shengwang,
        xiuwei: questType.xiuwei
      }
    });
  }

  // 化神期及以上任务 (81-100)
  for (let i = 81; i <= 100; i++) {
    const questTypes = [
      {
        name: `化神修炼${i}`,
        desc: '化神归一，通天彻地',
        type: 'cultivation' as const,
        target: 500000 + (i - 80) * 50000,
        lingshi: 15000 + (i - 80) * 500,
        shengwang: 1500 + (i - 80) * 50
      },
      {
        name: `化神历练${i}`,
        desc: '挑战天劫，逆天改命',
        type: 'adventure' as const,
        target: 8 + (i - 80),
        lingshi: 20000 + (i - 80) * 800,
        shengwang: 2000 + (i - 80) * 80
      },
      {
        name: `化神收集${i}`,
        desc: '收集天地奇珍',
        type: 'collection' as const,
        target: 20 + (i - 80),
        lingshi: 18000 + (i - 80) * 600,
        xiuwei: 100000 + (i - 80) * 5000
      }
    ];

    const questType = questTypes[i % 3];
    quests.push({
      id: `quest-huashen-${i}`,
      name: questType.name,
      desc: questType.desc,
      type: questType.type,
      minLevel: 36,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: questType.target,
      timeLimit: 86400000 + (i - 80) * 600000, // 24小时 + 递增
      rewards: {
        lingshi: questType.lingshi,
        shengwang: questType.shengwang,
        xiuwei: questType.xiuwei
      }
    });
  }

  // 特殊任务 (20个)
  const specialQuests = [
    {
      id: 'special-1',
      name: '新人指导',
      desc: '完成所有新手任务',
      type: 'special' as const,
      minLevel: 0,
      target: 5,
      lingshi: 1000,
      shengwang: 100
    },
    {
      id: 'special-2',
      name: '门派新人',
      desc: '成功加入一个门派',
      type: 'special' as const,
      minLevel: 0,
      target: 1,
      lingshi: 2000,
      shengwang: 200
    },
    {
      id: 'special-3',
      name: '装备新手',
      desc: '穿戴全套装备',
      type: 'special' as const,
      minLevel: 0,
      target: 5,
      lingshi: 1500,
      xiuwei: 5000
    },
    {
      id: 'special-4',
      name: '宠物伙伴',
      desc: '激活第一只宠物',
      type: 'special' as const,
      minLevel: 0,
      target: 1,
      lingshi: 1200,
      shengwang: 120
    },
    {
      id: 'special-5',
      name: '丹药初试',
      desc: '使用第一颗丹药',
      type: 'special' as const,
      minLevel: 0,
      target: 1,
      lingshi: 800,
      xiuwei: 3000
    },
    {
      id: 'special-6',
      name: '洞府建设',
      desc: '建造第一个洞府建筑',
      type: 'special' as const,
      minLevel: 0,
      target: 1,
      lingshi: 3000,
      shengwang: 300
    },
    {
      id: 'special-7',
      name: '功法研习',
      desc: '学会5部功法',
      type: 'special' as const,
      minLevel: 0,
      target: 5,
      lingshi: 4000,
      xiuwei: 8000
    },
    {
      id: 'special-8',
      name: '灵根提升',
      desc: '洗髓到上品灵根',
      type: 'special' as const,
      minLevel: 0,
      target: 1,
      lingshi: 5000,
      xiuwei: 10000
    },
    {
      id: 'special-9',
      name: '历练新手',
      desc: '完成10次历练',
      type: 'special' as const,
      minLevel: 0,
      target: 10,
      lingshi: 2500,
      shengwang: 250
    },
    {
      id: 'special-10',
      name: '活动达人',
      desc: '完成5个活动',
      type: 'special' as const,
      minLevel: 0,
      target: 5,
      lingshi: 3000,
      shengwang: 300
    }
  ];

  specialQuests.forEach((quest) => {
    quests.push({
      ...quest,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      rewards: {
        lingshi: quest.lingshi,
        shengwang: quest.shengwang,
        xiuwei: quest.xiuwei
      }
    });
  });

  // 高级特殊任务 (10个)
  for (let i = 1; i <= 10; i++) {
    quests.push({
      id: `special-advanced-${i}`,
      name: `传奇挑战${i}`,
      desc: `完成传奇级别的挑战任务`,
      type: 'special' as const,
      minLevel: 18,
      accepted: false,
      completed: false,
      claimed: false,
      progress: 0,
      target: 1,
      timeLimit: undefined, // 无时间限制
      rewards: {
        lingshi: 10000 + i * 5000,
        shengwang: 1000 + i * 500,
        xiuwei: 50000 + i * 10000
      }
    });
  }

  return quests;
};