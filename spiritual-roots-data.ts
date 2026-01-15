import { SpiritualRoot } from './state';

export function generateSpiritualRoots(): SpiritualRoot[] {
  const roots: SpiritualRoot[] = [];

  // 废灵根
  roots.push({
    id: 'waste-root',
    name: '废灵根',
    desc: '五行杂乱，几乎无法修炼',
    rarity: 'common',
    efficiencyBonus: 0.5,
    breakthroughBonus: 0.8,
    cultivationBonus: 0.3,
    cost: 0,
    unlocked: true,
    owned: true
  });

  // 凡品灵根
  roots.push({
    id: 'mortal-root',
    name: '凡品灵根',
    desc: '资质平平，修炼缓慢',
    rarity: 'common',
    efficiencyBonus: 0.8,
    breakthroughBonus: 0.9,
    cultivationBonus: 0.6,
    cost: 1000,
    unlocked: true,
    owned: false
  });

  // 下品灵根 - 五行单系
  const lowerRoots = [
    { name: '火灵根', element: '火', desc: '火系灵根，炼丹有加成，突破时成功率提升' },
    { name: '水灵根', element: '水', desc: '水系灵根，炼器有加成，修炼速度稳定' },
    { name: '土灵根', element: '土', desc: '土系灵根，防御力强，根基稳固' },
    { name: '金灵根', element: '金', desc: '金系灵根，攻击力强，历练收益增加' },
    { name: '木灵根', element: '木', desc: '木系灵根，恢复力强，丹药效果提升' }
  ];

  lowerRoots.forEach((root, index) => {
    roots.push({
      id: `lower-${root.element}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'common',
      efficiencyBonus: 1.0,
      breakthroughBonus: 1.0,
      cultivationBonus: 0.8,
      cost: 5000,
      unlocked: true,
      owned: false
    });
  });

  // 中品灵根 - 双系组合
  const mediumRoots = [
    { name: '阴阳灵根', desc: '阴阳调和，修炼均衡，突破成功率大幅提升' },
    { name: '风雷灵根', desc: '风雷双系，速度极快，历练收益增加' },
    { name: '冰火灵根', desc: '冰火同源，威力强大，修炼效率波动但上限高' },
    { name: '光暗灵根', desc: '光暗共存，神秘莫测，奇遇概率增加' },
    { name: '水土灵根', desc: '水土相济，根基稳固，修炼稳定无风险' },
    { name: '金木灵根', desc: '金木相生，攻守兼备，历练收益 balanced' }
  ];

  mediumRoots.forEach((root, index) => {
    roots.push({
      id: `medium-${index}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'rare',
      efficiencyBonus: 1.3,
      breakthroughBonus: 1.2,
      cultivationBonus: 1.1,
      cost: 20000,
      unlocked: false,
      owned: false
    });
  });

  // 上品灵根 - 三系组合
  const superiorRoots = [
    { name: '天灵根', desc: '天生仙体，万中无一，修炼速度极快' },
    { name: '圣灵根', desc: '圣人之资，修炼神速，声望获取增加' },
    { name: '道灵根', desc: '大道之体，悟性超群，突破成功率极高' },
    { name: '剑灵根', desc: '剑修体质，战斗力强，历练收益大幅提升' },
    { name: '丹灵根', desc: '炼丹奇才，丹药效果翻倍，炼丹成功率提升' }
  ];

  superiorRoots.forEach((root, index) => {
    roots.push({
      id: `superior-${index}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'epic',
      efficiencyBonus: 1.8,
      breakthroughBonus: 1.5,
      cultivationBonus: 1.6,
      cost: 100000,
      unlocked: false,
      owned: false
    });
  });

  // 传说灵根 - 特殊体质
  const legendaryRoots = [
    { name: '混沌灵根', desc: '混沌初开，万法归一，修炼无瓶颈，突破必定成功' },
    { name: '鸿蒙灵根', desc: '鸿蒙紫气，仙道至尊，修炼效率翻倍，奇遇概率大幅增加' },
    { name: '造化灵根', desc: '造化玉碟，掌控乾坤，可感悟天道，修炼一日千里' },
    { name: '时空灵根', desc: '时空掌控，时间加速，修炼效率按时间流逝加倍' },
    { name: '轮回灵根', desc: '轮回转世，记忆传承，修炼速度累积，境界永不倒退' },
    { name: '不朽灵根', desc: '不朽不灭，肉身成圣，修炼无副作用，突破风险归零' }
  ];

  legendaryRoots.forEach((root, index) => {
    roots.push({
      id: `legendary-${index}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'legendary',
      efficiencyBonus: 2.5,
      breakthroughBonus: 2.0,
      cultivationBonus: 2.2,
      cost: 1000000,
      unlocked: false,
      owned: false
    });
  });

  // 神话灵根 - 隐藏内容
  const mythicalRoots = [
    { name: '大道本源', desc: '大道之始，万法之源，修炼速度无上限，一念通天' },
    { name: '混沌祖龙', desc: '龙族始祖，血脉至尊，战斗力惊天，修炼一日成仙' },
    { name: '鸿蒙紫莲', desc: '混沌青莲，造化至宝，可吞噬万物化为修为' }
  ];

  mythicalRoots.forEach((root, index) => {
    roots.push({
      id: `mythical-${index}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'legendary',
      efficiencyBonus: 5.0,
      breakthroughBonus: 3.0,
      cultivationBonus: 4.0,
      cost: 10000000,
      unlocked: false,
      owned: false
    });
  });

  // 特殊变异灵根
  const specialRoots = [
    { name: '变异雷灵根', desc: '普通雷灵根变异而来，威力更强但修炼风险增加' },
    { name: '异火灵根', desc: '异火融合的火灵根，炼丹效果超群但有反噬风险' },
    { name: '九幽灵根', desc: '幽冥属性灵根，修炼特殊功法，历练收益特殊' }
  ];

  specialRoots.forEach((root, index) => {
    roots.push({
      id: `special-${index}-root`,
      name: root.name,
      desc: root.desc,
      rarity: 'epic',
      efficiencyBonus: 1.6,
      breakthroughBonus: 1.8,
      cultivationBonus: 1.4,
      cost: 500000,
      unlocked: false,
      owned: false
    });
  });

  return roots;
}