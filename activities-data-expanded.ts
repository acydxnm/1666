// 活动系统数据 - 100种随机事件

import { Activity } from './state';

export function generateActivities(): Activity[] {
  const activities: Activity[] = [];
  const now = Date.now();

  // 每日刷新的活动 (1-60)
  const dailyActivities = [
    {
      name: '双倍修炼',
      desc: '今日修炼效率翻倍，抓住机会提升修为！',
      type: 'daily' as const,
      rewardLingshi: 1000,
      rewardShengwang: 100
    },
    {
      name: '灵石雨',
      desc: '天降灵石雨，收集免费灵石！',
      type: 'daily' as const,
      rewardLingshi: 2000,
      rewardShengwang: 0
    },
    {
      name: '声望倍增',
      desc: '今日获得声翻倍，提升声望的好时机！',
      type: 'daily' as const,
      rewardLingshi: 500,
      rewardShengwang: 200
    },
    {
      name: '宠物试炼',
      desc: '宠物历练收益提升50%',
      type: 'daily' as const,
      rewardLingshi: 800,
      rewardShengwang: 150
    },
    {
      name: '丹药炼制',
      desc: '今日炼丹成功率提升30%',
      type: 'daily' as const,
      rewardLingshi: 1200,
      rewardShengwang: 80
    },
    {
      name: '装备强化',
      desc: '装备强化成功率提升40%',
      type: 'daily' as const,
      rewardLingshi: 1500,
      rewardShengwang: 120
    },
    {
      name: '秘籍领悟',
      desc: '学习秘籍消耗减少25%',
      type: 'daily' as const,
      rewardLingshi: 1000,
      rewardShengwang: 180
    },
    {
      name: '洞天探索',
      desc: '探索洞天福地消耗降低20%',
      type: 'daily' as const,
      rewardLingshi: 1300,
      rewardShengwang: 160
    },
    {
      name: '门派贡献',
      desc: '门派贡献获得翻倍',
      type: 'daily' as const,
      rewardLingshi: 900,
      rewardShengwang: 140
    },
    {
      name: '突破祈福',
      desc: '今日突破成功率提升20%',
      type: 'daily' as const,
      rewardLingshi: 1100,
      rewardShengwang: 130
    },
    {
      name: '灵根洗涤',
      desc: '洗髓伐骨成功率提升35%',
      type: 'daily' as const,
      rewardLingshi: 800,
      rewardShengwang: 110
    },
    {
      name: '奇遇降临',
      desc: '历练奇遇概率提升50%',
      type: 'daily' as const,
      rewardLingshi: 700,
      rewardShengwang: 90
    }
  ];

  // 生成每日活动
  for (let i = 0; i < 30; i++) {
    const activity = dailyActivities[i % dailyActivities.length];
    activities.push({
      id: `daily-activity-${i + 1}`,
      name: activity.name,
      desc: activity.desc,
      type: activity.type,
      startTime: now,
      endTime: now + 24 * 60 * 60 * 1000, // 24小时
      rewards: {
        lingshi: activity.rewardLingshi,
        shengwang: activity.rewardShengwang
      },
      completed: false,
      claimed: false
    });
  }

  // 每周活动 (61-80)
  const weeklyActivities = [
    {
      name: '修炼大赛',
      desc: '本周修炼大赛，根据修炼排名发放丰厚奖励！',
      type: 'weekly' as const,
      rewardLingshi: 10000,
      rewardShengwang: 1000
    },
    {
      name: '秘境探索',
      desc: '开启限时秘境，稀有材料大放送！',
      type: 'weekly' as const,
      rewardLingshi: 8000,
      rewardShengwang: 1200
    },
    {
      name: '宠物竞赛',
      desc: '宠物技能大赛，优胜者获得神兽！',
      type: 'weekly' as const,
      rewardLingshi: 9000,
      rewardShengwang: 800
    },
    {
      name: '炼丹大会',
      desc: '全服炼丹大赛，极品丹药等您来炼！',
      type: 'weekly' as const,
      rewardLingshi: 12000,
      rewardShengwang: 600
    },
    {
      name: '装备展示',
      desc: '神兵利器展览会，展示您的装备获得奖励！',
      type: 'weekly' as const,
      rewardLingshi: 7000,
      rewardShengwang: 1400
    },
    {
      name: '门派对决',
      desc: '门派之间友好切磋，增进感情获得贡献！',
      type: 'weekly' as const,
      rewardLingshi: 6000,
      rewardShengwang: 1000
    }
  ];

  // 生成每周活动
  for (let i = 0; i < 10; i++) {
    const activity = weeklyActivities[i % weeklyActivities.length];
    activities.push({
      id: `weekly-activity-${i + 1}`,
      name: activity.name,
      desc: activity.desc,
      type: activity.type,
      startTime: now,
      endTime: now + 7 * 24 * 60 * 60 * 1000, // 7天
      rewards: {
        lingshi: activity.rewardLingshi,
        shengwang: activity.rewardShengwang
      },
      completed: false,
      claimed: false
    });
  }

  // 限时活动 (81-100)
  const limitedActivities = [
    {
      name: '天降鸿福',
      desc: '鸿蒙紫气降临，修为暴涨的机会！',
      type: 'limited' as const,
      durationHours: 6,
      rewardLingshi: 50000,
      rewardShengwang: 5000
    },
    {
      name: '仙帝传承',
      desc: '上古仙帝开启传承池，绝世功法等你拿！',
      type: 'limited' as const,
      durationHours: 12,
      rewardLingshi: 30000,
      rewardShengwang: 8000
    },
    {
      name: '神魔大战',
      desc: '神魔两道开启战场，参与获得史诗奖励！',
      type: 'limited' as const,
      durationHours: 24,
      rewardLingshi: 80000,
      rewardShengwang: 3000
    },
    {
      name: '时空裂缝',
      desc: '时空出现裂缝，异界宝物掉落！',
      type: 'limited' as const,
      durationHours: 8,
      rewardLingshi: 40000,
      rewardShengwang: 6000
    },
    {
      name: '轮回试炼',
      desc: '六道轮回开启试炼，通过获无上奖励！',
      type: 'limited' as const,
      durationHours: 18,
      rewardLingshi: 60000,
      rewardShengwang: 4000
    },
    {
      name: '创世庆典',
      desc: '庆祝开天辟地，全服福利大放送！',
      type: 'limited' as const,
      durationHours: 48,
      rewardLingshi: 100000,
      rewardShengwang: 10000
    },
    {
      name: '混沌降临',
      desc: '混沌原力泄露，掌握可获得混沌功法！',
      type: 'limited' as const,
      durationHours: 10,
      rewardLingshi: 45000,
      rewardShengwang: 7000
    },
    {
      name: '大道共鸣',
      desc: '天地大道产生共鸣，悟性大幅提升！',
      type: 'limited' as const,
      durationHours: 16,
      rewardLingshi: 55000,
      rewardShengwang: 5500
    },
    {
      name: '九天雷劫',
      desc: '天劫降临，渡过获仙帝传承！',
      type: 'limited' as const,
      durationHours: 20,
      rewardLingshi: 75000,
      rewardShengwang: 4500
    },
    {
      name: '万法归宗',
      desc: '万法本源现世，学习任何功法都有加成！',
      type: 'limited' as const,
      durationHours: 14,
      rewardLingshi: 35000,
      rewardShengwang: 9000
    }
  ];

  // 生成限时活动
  for (let i = 0; i < 10; i++) {
    const activity = limitedActivities[i % limitedActivities.length];
    activities.push({
      id: `limited-activity-${i + 1}`,
      name: activity.name,
      desc: activity.desc,
      type: activity.type,
      startTime: now + (i * 24 * 60 * 60 * 1000), // 每隔一天开始一个
      endTime: now + (i * 24 * 60 * 60 * 1000) + (activity.durationHours * 60 * 60 * 1000),
      rewards: {
        lingshi: activity.rewardLingshi,
        shengwang: activity.rewardShengwang
      },
      completed: false,
      claimed: false
    });
  }

  // 默认显示前3个每日活动
  for (let i = 0; i < Math.min(3, activities.length); i++) {
    activities[i].completed = true; // 标记为可领取
  }

  return activities;
}