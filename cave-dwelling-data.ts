import { CaveDwelling } from './state';

export function generateCaveDwellings(): CaveDwelling[] {
  const dwellings: CaveDwelling[] = [];

  // 简单山洞 - 基础洞府
  dwellings.push({
    id: 'simple-cave',
    name: '简单山洞',
    desc: '简单的山洞，提供基础的修炼环境',
    level: 1,
    maxLevel: 10,
    efficiencyBonus: 0.1,
    breakthroughBonus: 0.05,
    cultivationBonus: 0.1,
    buildCost: { lingshi: 1000, wood: 10, stone: 20 },
    upgradeCost: { lingshi: 500, wood: 5, stone: 10 },
    materials: { wood: 10, stone: 20 },
    unlocked: true,
    built: false,
    currentLevel: 0
  });

  // 灵泉洞府
  dwellings.push({
    id: 'spirit-spring-cave',
    name: '灵泉洞府',
    desc: '拥有灵泉的洞府，修炼速度提升',
    level: 2,
    maxLevel: 10,
    efficiencyBonus: 0.2,
    breakthroughBonus: 0.1,
    cultivationBonus: 0.15,
    buildCost: { lingshi: 5000, wood: 50, stone: 100, spiritStone: 10 },
    upgradeCost: { lingshi: 2000, wood: 20, stone: 40, spiritStone: 5 },
    materials: { wood: 50, stone: 100, spiritStone: 10 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  // 聚灵阵
  dwellings.push({
    id: 'spirit-gathering-array',
    name: '聚灵阵',
    desc: '聚集天地灵气的阵法，大幅提升修炼效率',
    level: 3,
    maxLevel: 10,
    efficiencyBonus: 0.3,
    breakthroughBonus: 0.15,
    cultivationBonus: 0.25,
    buildCost: { lingshi: 8000, wood: 100, stone: 200, spiritStone: 20 },
    upgradeCost: { lingshi: 3000, wood: 40, stone: 80, spiritStone: 8 },
    materials: { wood: 100, stone: 200, spiritStone: 20 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  // 炼丹房
  dwellings.push({
    id: 'alchemy-room',
    name: '炼丹房',
    desc: '炼制丹药的地方，可以制作各种修炼丹药',
    level: 2,
    maxLevel: 10,
    efficiencyBonus: 0.15,
    breakthroughBonus: 0.08,
    cultivationBonus: 0.3,
    buildCost: { lingshi: 6000, wood: 80, stone: 150, flame: 10 },
    upgradeCost: { lingshi: 2500, wood: 30, stone: 60, flame: 5 },
    materials: { wood: 80, stone: 150, flame: 10 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  // 炼器室
  dwellings.push({
    id: 'refining-room',
    name: '炼器室',
    desc: '锻造法器的地方，可以制作各种装备',
    level: 3,
    maxLevel: 10,
    efficiencyBonus: 0.18,
    breakthroughBonus: 0.12,
    cultivationBonus: 0.2,
    buildCost: { lingshi: 10000, wood: 120, stone: 250, metal: 30 },
    upgradeCost: { lingshi: 4000, wood: 50, stone: 100, metal: 12 },
    materials: { wood: 120, stone: 250, metal: 30 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  // 藏经阁
  dwellings.push({
    id: 'scripture-pavilion',
    name: '藏经阁',
    desc: '收藏各种功法秘籍的地方，提升学习效率',
    level: 2,
    maxLevel: 10,
    efficiencyBonus: 0.12,
    breakthroughBonus: 0.1,
    cultivationBonus: 0.35,
    buildCost: { lingshi: 7000, wood: 60, stone: 180, jade: 15 },
    upgradeCost: { lingshi: 2800, wood: 25, stone: 72, jade: 6 },
    materials: { wood: 60, stone: 180, jade: 15 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  // 高级洞府
  dwellings.push({
    id: 'advanced-cave',
    name: '高级洞府',
    desc: '高级洞府，全方位修炼加成',
    level: 4,
    maxLevel: 10,
    efficiencyBonus: 0.25,
    breakthroughBonus: 0.2,
    cultivationBonus: 0.3,
    buildCost: { lingshi: 15000, wood: 200, stone: 400, spiritStone: 50 },
    upgradeCost: { lingshi: 6000, wood: 80, stone: 160, spiritStone: 20 },
    materials: { wood: 200, stone: 400, spiritStone: 50 },
    unlocked: false,
    built: false,
    currentLevel: 0
  });

  return dwellings;
}