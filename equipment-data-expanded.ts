// 装备系统数据 - 100种新装备

import { Equipment } from './state';

export function generateEquipment(): Equipment[] {
  const equipment: Equipment[] = [];

  // 普通武器 (1-15)
  const commonWeapons = [
    { name: '新手剑', desc: '修仙者入门的基础武器', type: 'weapon', quality: 'common', power: 10, bonus: { attack: 5 } },
    { name: '精钢剑', desc: '锻造精良的钢制长剑', type: 'weapon', quality: 'common', power: 15, bonus: { attack: 8 } },
    { name: '玄铁刀', desc: '玄铁打造的锋利战刀', type: 'weapon', quality: 'common', power: 12, bonus: { attack: 6 } },
    { name: '白玉法杖', desc: '温润白玉制成的法杖', type: 'weapon', quality: 'common', power: 8, bonus: { magic: 4 } },
    { name: '银制飞剑', desc: '轻盈如飞的银制剑器', type: 'weapon', quality: 'common', power: 18, bonus: { attack: 9, speed: 2 } },
    { name: '青铜战斧', desc: '青铜铸造的重型战斧', type: 'weapon', quality: 'common', power: 20, bonus: { attack: 12 } },
    { name: '金纹长枪', desc: '刻有金纹的长枪', type: 'weapon', quality: 'common', power: 16, bonus: { attack: 7, range: 3 } },
    { name: '水晶匕首', desc: '晶莹剔透的水晶匕首', type: 'weapon', quality: 'common', power: 11, bonus: { attack: 5, crit: 1 } },
    { name: '铁骨扇', desc: '铁骨扇骨的奇特武器', type: 'weapon', quality: 'common', power: 13, bonus: { magic: 6 } },
    { name: '木法球', desc: '蕴含灵力的木制法球', type: 'weapon', quality: 'common', power: 9, bonus: { magic: 5 } },
    { name: '石锤', desc: '巨大沉重的石制战锤', type: 'weapon', quality: 'common', power: 25, bonus: { attack: 15 } },
    { name: '铜制弓箭', desc: '精准的铜制弓箭', type: 'weapon', quality: 'common', power: 14, bonus: { attack: 7, range: 5 } },
    { name: '黑铁双刀', desc: '黑铁打造的双持短刀', type: 'weapon', quality: 'common', power: 17, bonus: { attack: 8, speed: 3 } },
    { name: '青玉佩剑', desc: '青玉制成的佩剑', type: 'weapon', quality: 'common', power: 19, bonus: { attack: 9, magic: 3 } },
    { name: '银丝软剑', desc: '银丝制成的柔软长剑', type: 'weapon', quality: 'common', power: 16, bonus: { attack: 8, speed: 4 } },
    { name: '玄金短刃', desc: '玄金铸造的精良短刃', type: 'weapon', quality: 'common', power: 21, bonus: { attack: 11 } }
  ];

  // 精良武器 (16-25)
  const rareWeapons = [
    { name: '紫电青霜剑', desc: '蕴含雷电与寒冰之力的神剑', type: 'weapon', quality: 'rare', power: 50, bonus: { attack: 25, magic: 15, speed: 5 } },
    { name: '烈焰魔刀', desc: '燃烧熊熊烈焰的魔刀', type: 'weapon', quality: 'rare', power: 45, bonus: { attack: 22, fire: 10 } },
    { name: '玄冰法杖', desc: '凝聚寒冰之力的法杖', type: 'weapon', quality: 'rare', power: 35, bonus: { magic: 20, ice: 12 } },
    { name: '裂地战斧', desc: '能开山裂地的重型战斧', type: 'weapon', quality: 'rare', power: 60, bonus: { attack: 30, earth: 8 } },
    { name: '破风长弓', desc: '射出破风之箭的强弓', type: 'weapon', quality: 'rare', power: 40, bonus: { attack: 18, wind: 10, range: 8 } },
    { name: '血魔双刃', desc: '浸染魔气的邪异双刃', type: 'weapon', quality: 'rare', power: 48, bonus: { attack: 24, lifesteal: 5 } },
    { name: '千幻灵剑', desc: '千变万化的幻影剑', type: 'weapon', quality: 'rare', power: 42, bonus: { attack: 21, illusion: 15 } },
    { name: '镇海神枪', desc: '镇压四海的神力长枪', type: 'weapon', quality: 'rare', power: 55, bonus: { attack: 27, water: 12 } },
    { name: '焚天龙刀', desc: '如龙火焚天的绝世刀', type: 'weapon', quality: 'rare', power: 65, bonus: { attack: 32, fire: 20, dragon: 8 } },
    { name: '九天神杖', desc: '蕴含九天之力的神圣法杖', type: 'weapon', quality: 'rare', power: 38, bonus: { magic: 25, holy: 15 } }
  ];

  // 史诗武器 (26-35)
  const epicWeapons = [
    { name: '斩仙剑', desc: '能够斩断仙缘的绝世神剑', type: 'weapon', quality: 'epic', power: 100, bonus: { attack: 50, immaterial: 20 } },
    { name: '灭世魔刀', desc: '威力足以灭世的魔刀', type: 'weapon', quality: 'epic', power: 90, bonus: { attack: 45, demon: 25 } },
    { name: '造化玉如意', desc: '实现心愿的造化神兵', type: 'weapon', quality: 'epic', power: 70, bonus: { magic: 35, creation: 15 } },
    { name: '时空裂隙刃', desc: '撕裂时空的禁忌武器', type: 'weapon', quality: 'epic', power: 85, bonus: { attack: 42, time: 30, space: 20 } },
    { name: '轮回盘', desc: '掌控轮回之力的神器', type: 'weapon', quality: 'epic', power: 75, bonus: { magic: 40, reincarnation: 25 } },
    { name: '混沌战斧', desc: '混沌之力凝聚的战斧', type: 'weapon', quality: 'epic', power: 120, bonus: { attack: 60, chaos: 30 } },
    { name: '天道法轮', desc: '天道运转的法轮神兵', type: 'weapon', quality: 'epic', power: 80, bonus: { magic: 45, dao: 35 } },
    { name: '破军枪', desc: '可破千军万马的霸王枪', type: 'weapon', quality: 'epic', power: 95, bonus: { attack: 47, army: 40 } },
    { name: '万法归宗剑', desc: '万法尽归一宗的至高剑', type: 'weapon', quality: 'epic', power: 110, bonus: { attack: 55, comprehension: 50 } },
    { name: '无极弓', desc: '射出无极之箭的神弓', type: 'weapon', quality: 'epic', power: 88, bonus: { attack: 44, infinite: 35 } }
  ];

  // 传说武器 (36-40)
  const legendaryWeapons = [
    { name: '鸿蒙剑', desc: '开天辟地的鸿蒙神剑', type: 'weapon', quality: 'legendary', power: 200, bonus: { attack: 100, primordial: 50, creation: 100 } },
    { name: '灭世魔剑', desc: '终焉灭世的禁忌魔剑', type: 'weapon', quality: 'legendary', power: 180, bonus: { attack: 90, destruction: 80, void: 60 } },
    { name: '造化玉蝶', desc: '掌握造化之力的无上神器', type: 'weapon', quality: 'legendary', power: 150, bonus: { magic: 75, creation: 150, life: 50 } },
    { name: '时空权杖', desc: '掌控时空运转的至尊权杖', type: 'weapon', quality: 'legendary', power: 160, bonus: { magic: 80, time: 100, space: 80 } },
    { name: '大道之轮', desc: '大道运转的本源法轮', type: 'weapon', quality: 'legendary', power: 170, bonus: { magic: 85, dao: 150, comprehension: 100 } }
  ];

  // 所有装备
  const allItems = [...commonWeapons, ...rareWeapons, ...epicWeapons, ...legendaryWeapons];

  allItems.forEach((item, index) => {
    const getCost = (quality: string, power: number) => {
      switch (quality) {
        case 'common': return power * 10;
        case 'rare': return power * 25;
        case 'epic': return power * 50;
        case 'legendary': return power * 100;
        default: return power * 10;
      }
    };

    const getLevel = (quality: string) => {
      switch (quality) {
        case 'common': return Math.floor(Math.random() * 20) + 1;
        case 'rare': return Math.floor(Math.random() * 40) + 20;
        case 'epic': return Math.floor(Math.random() * 40) + 40;
        case 'legendary': return Math.floor(Math.random() * 20) + 60;
        default: return 1;
      }
    };

    equipment.push({
      id: `equipment-${index + 1}`,
      name: item.name,
      desc: item.desc,
      type: item.type,
      quality: item.quality,
      level: getLevel(item.quality),
      stats: item.bonus,
      cost: getCost(item.quality, item.power),
      unlocked: item.quality === 'common',
      equipped: false,
      count: 1
    });
  });

  return equipment;
}