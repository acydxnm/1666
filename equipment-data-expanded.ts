// 装备系统数据 - 50种新装备

import { Equipment } from './state';

export function generateEquipment(): Equipment[] {
  const equipment: Equipment[] = [];

  // 普通武器 (1-15)
  const commonWeapons = [
    { name: '新手剑', desc: '修仙者入门的基础武器', type: 'weapon', rarity: 'common', power: 10, bonus: { attack: 5 } },
    { name: '精钢剑', desc: '锻造精良的钢制长剑', type: 'weapon', rarity: 'common', power: 15, bonus: { attack: 8 } },
    { name: '玄铁刀', desc: '玄铁打造的锋利战刀', type: 'weapon', rarity: 'common', power: 12, bonus: { attack: 6 } },
    { name: '白玉法杖', desc: '温润白玉制成的法杖', type: 'weapon', rarity: 'common', power: 8, bonus: { magic: 4 } },
    { name: '银制飞剑', desc: '轻盈如飞的银制剑器', type: 'weapon', rarity: 'common', power: 18, bonus: { attack: 9, speed: 2 } },
    { name: '青铜战斧', desc: '青铜铸造的重型战斧', type: 'weapon', rarity: 'common', power: 20, bonus: { attack: 12 } },
    { name: '金纹长枪', desc: '刻有金纹的长枪', type: 'weapon', rarity: 'common', power: 16, bonus: { attack: 7, range: 3 } },
    { name: '水晶匕首', desc: '晶莹剔透的水晶匕首', type: 'weapon', rarity: 'common', power: 11, bonus: { attack: 5, crit: 1 } },
    { name: '铁骨扇', desc: '铁骨扇骨的奇特武器', type: 'weapon', rarity: 'common', power: 13, bonus: { magic: 6 } },
    { name: '木法球', desc: '蕴含灵力的木制法球', type: 'weapon', rarity: 'common', power: 9, bonus: { magic: 5 } },
    { name: '石锤', desc: '巨大沉重的石制战锤', type: 'weapon', rarity: 'common', power: 25, bonus: { attack: 15 } },
    { name: '铜制弓箭', desc: '精准的铜制弓箭', type: 'weapon', rarity: 'common', power: 14, bonus: { attack: 7, range: 5 } },
    { name: '黑铁双刀', desc: '黑铁打造的双持短刀', type: 'weapon', rarity: 'common', power: 17, bonus: { attack: 8, speed: 3 } },
    { name: '青玉佩剑', desc: '青玉制成的佩剑', type: 'weapon', rarity: 'common', power: 19, bonus: { attack: 9, magic: 3 } },
    { name: '银丝软剑', desc: '银丝制成的柔软长剑', type: 'weapon', rarity: 'common', power: 16, bonus: { attack: 8, speed: 4 } },
    { name: '玄金短刃', desc: '玄金铸造的精良短刃', type: 'weapon', rarity: 'common', power: 21, bonus: { attack: 11 } }
  ];

  // 精良武器 (16-25)
  const rareWeapons = [
    { name: '紫电青霜剑', desc: '蕴含雷电与寒冰之力的神剑', type: 'weapon', rarity: 'rare', power: 50, bonus: { attack: 25, magic: 15, speed: 5 } },
    { name: '烈焰魔刀', desc: '燃烧熊熊烈焰的魔刀', type: 'weapon', rarity: 'rare', power: 45, bonus: { attack: 22, fire: 10 } },
    { name: '玄冰法杖', desc: '凝聚寒冰之力的法杖', type: 'weapon', rarity: 'rare', power: 35, bonus: { magic: 20, ice: 12 } },
    { name: '裂地战斧', desc: '能开山裂地的重型战斧', type: 'weapon', rarity: 'rare', power: 60, bonus: { attack: 30, earth: 8 } },
    { name: '破风长弓', desc: '射出破风之箭的强弓', type: 'weapon', rarity: 'rare', power: 40, bonus: { attack: 18, wind: 10, range: 8 } },
    { name: '血魔双刃', desc: '浸染魔气的邪异双刃', type: 'weapon', rarity: 'rare', power: 48, bonus: { attack: 24, lifesteal: 5 } },
    { name: '千幻灵剑', desc: '千变万化的幻影剑', type: 'weapon', rarity: 'rare', power: 42, bonus: { attack: 21, illusion: 15 } },
    { name: '镇海神枪', desc: '镇压四海的神力长枪', type: 'weapon', rarity: 'rare', power: 55, bonus: { attack: 27, water: 12 } },
    { name: '焚天龙刀', desc: '如龙火焚天的绝世刀', type: 'weapon', rarity: 'rare', power: 65, bonus: { attack: 32, fire: 20, dragon: 8 } },
    { name: '九天神杖', desc: '蕴含九天之力的神圣法杖', type: 'weapon', rarity: 'rare', power: 38, bonus: { magic: 25, holy: 15 } }
  ];

  // 史诗武器 (26-35)
  const epicWeapons = [
    { name: '斩仙剑', desc: '能够斩断仙缘的绝世神剑', type: 'weapon', rarity: 'epic', power: 100, bonus: { attack: 50, immaterial: 20 } },
    { name: '灭世魔刀', desc: '威力足以灭世的魔刀', type: 'weapon', rarity: 'epic', power: 90, bonus: { attack: 45, demon: 25 } },
    { name: '造化玉如意', desc: '实现心愿的造化神兵', type: 'weapon', rarity: 'epic', power: 70, bonus: { magic: 35, creation: 15 } },
    { name: '时空裂隙刃', desc: '撕裂时空的禁忌武器', type: 'weapon', rarity: 'epic', power: 85, bonus: { attack: 42, time: 30, space: 20 } },
    { name: '轮回盘', desc: '掌控轮回之力的神器', type: 'weapon', rarity: 'epic', power: 75, bonus: { magic: 40, reincarnation: 25 } },
    { name: '混沌战斧', desc: '混沌之力凝聚的战斧', type: 'weapon', rarity: 'epic', power: 120, bonus: { attack: 60, chaos: 30 } },
    { name: '天道法轮', desc: '天道运转的法轮神兵', type: 'weapon', rarity: 'epic', power: 80, bonus: { magic: 45, dao: 35 } },
    { name: '破军枪', desc: '可破千军万马的霸王枪', type: 'weapon', rarity: 'epic', power: 95, bonus: { attack: 47, army: 40 } },
    { name: '万法归宗剑', desc: '万法尽归一宗的至高剑', type: 'weapon', rarity: 'epic', power: 110, bonus: { attack: 55, comprehension: 50 } },
    { name: '无极弓', desc: '射出无极之箭的神弓', type: 'weapon', rarity: 'epic', power: 88, bonus: { attack: 44, infinite: 35 } }
  ];

  // 防具
  const commonArmor = [
    { name: '布衣', desc: '简单的布制衣服', type: 'armor', rarity: 'common', power: 5, bonus: { defense: 3 } },
    { name: '皮甲', desc: '兽皮制成的轻便护甲', type: 'armor', rarity: 'common', power: 10, bonus: { defense: 8 } },
    { name: '铁甲', desc: '坚固的铁制重甲', type: 'armor', rarity: 'common', power: 15, bonus: { defense: 12 } },
    { name: '银丝软甲', desc: '银丝织就的柔软甲衣', type: 'armor', rarity: 'common', power: 12, bonus: { defense: 10, speed: 2 } },
    { name: '玄铁战甲', desc: '玄铁打造的精良战甲', type: 'armor', rarity: 'common', power: 18, bonus: { defense: 15 } },
    { name: '玉光仙袍', desc: '散发玉光的仙家法袍', type: 'armor', rarity: 'common', power: 8, bonus: { defense: 6, magic: 5 } },
    { name: '青铜套装', desc: '完整的青铜制套装', type: 'armor', rarity: 'common', power: 20, bonus: { defense: 18, set: 2 } },
    { name: '秘银轻甲', desc: '秘银打造的轻巧护甲', type: 'armor', rarity: 'common', power: 14, bonus: { defense: 11, speed: 4 } }
  ];

  const rareArmor = [
    { name: '龙鳞战甲', desc: '龙鳞打造的传说战甲', type: 'armor', rarity: 'rare', power: 60, bonus: { defense: 30, dragon: 15 } },
    { name: '凤羽仙袍', desc: '凤凰羽毛织就的仙袍', type: 'armor', rarity: 'rare', power: 40, bonus: { defense: 20, phoenix: 12, speed: 8 } },
    { name: '金刚不坏甲', desc: '金刚不坏的护身神甲', type: 'armor', rarity: 'rare', power: 70, bonus: { defense: 35, indestructible: 20 } },
    { name: '玄天圣衣', desc: '玄天赐福的圣洁之衣', type: 'armor', rarity: 'rare', power: 50, bonus: { defense: 25, holy: 18, magic: 15 } },
    { name: '混沌重铠', desc: '混沌之力凝聚的重型铠甲', type: 'armor', rarity: 'rare', power: 80, bonus: { defense: 40, chaos: 25 } }
  ];

  const epicArmor = [
    { name: '天道法袍', desc: '天道护体的无上法袍', type: 'armor', rarity: 'epic', power: 120, bonus: { defense: 60, dao: 40, immaterial: 30 } },
    { name: '轮回圣甲', desc: '轮回守护的永恒战甲', type: 'armor', rarity: 'epic', power: 100, bonus: { defense: 50, reincarnation: 40, eternal: 35 } },
    { name: '造化神铠', desc: '造化之力凝聚的神铠', type: 'armor', rarity: 'epic', power: 140, bonus: { defense: 70, creation: 50, regeneration: 30 } },
    { name: '无极仙衣', desc: '无极生太极的仙家宝衣', type: 'armor', rarity: 'epic', power: 110, bonus: { defense: 55, yinyang: 45, comprehension: 35 } },
    { name: '破碎虚空甲', desc: '破碎虚空法则的禁忌神甲', type: 'armor', rarity: 'epic', power: 160, bonus: { defense: 80, space: 60, void: 50 } }
  ];

  // 饰品
  const commonAccessories = [
    { name: '木戒指', desc: '简单雕花的木制戒指', type: 'accessory', rarity: 'common', power: 3, bonus: { cultivation: 2 } },
    { name: '铜项链', desc: '古朴的铜制项链', type: 'accessory', rarity: 'common', power: 5, bonus: { health: 10 } },
    { name: '玉佩', desc: '温润的玉石佩饰', type: 'accessory', rarity: 'common', power: 7, bonus: { magic: 4, luck: 2 } },
    { name: '银手镯', desc: '精工银制的手镯', type: 'accessory', rarity: 'common', power: 8, bonus: { defense: 6, speed: 3 } },
    { name: '铁护符', desc: '刻有符文的铁制护符', type: 'accessory', rarity: 'common', power: 6, bonus: { protection: 4 } }
  ];

  const rareAccessories = [
    { name: '龙牙戒指', desc: '龙牙制成的威力戒指', type: 'accessory', rarity: 'rare', power: 30, bonus: { attack: 15, dragon: 10 } },
    { name: '凤凰玉佩', desc: '凤凰玉制成的灵性玉佩', type: 'accessory', rarity: 'rare', power: 25, bonus: { cultivation: 15, phoenix: 12, luck: 8 } },
    { name: '星月项链', desc: '星月同辉的神秘项链', type: 'accessory', rarity: 'rare', power: 28, bonus: { magic: 20, stars: 15, moon: 10 } },
    { name: '玄金手镯', desc: '玄金炼制的贵重手镯', type: 'accessory', rarity: 'rare', power: 32, bonus: { comprehension: 18, wisdom: 15 } },
    { name: '镇魂符', desc: '镇压邪魂的强力护符', type: 'accessory', rarity: 'rare', power: 26, bonus: { protection: 20, soul: 15 } }
  ];

  const epicAccessories = [
    { name: '轮回玉佩', desc: '轮回之力凝聚的玉佩', type: 'accessory', rarity: 'epic', power: 60, bonus: { reincarnation: 40, eternal: 30, comprehension: 35 } },
    { name: '天道指环', desc: '天道赐福的无上指环', type: 'accessory', rarity: 'epic', power: 70, bonus: { dao: 50, luck: 40, comprehension: 45 } },
    { name: '混沌手镯', desc: '混沌之力凝聚的神镯', type: 'accessory', rarity: 'epic', power: 80, bonus: { chaos: 50, creation: 40, power: 35 } },
    { name: '无极项链', desc: '无极生太极的神秘项链', type: 'accessory', rarity: 'epic', power: 65, bonus: { yinyang: 50, balance: 45, harmony: 40 } },
    { name: '时空护符', desc: '掌控时空的禁忌护符', type: 'accessory', rarity: 'epic', power: 90, bonus: { time: 60, space: 50, void: 45 } }
  ];

  // 添加所有装备到equipment数组
  [...commonWeapons, ...rareWeapons, ...epicWeapons,
   ...commonArmor, ...rareArmor, ...epicArmor,
   ...commonAccessories, ...rareAccessories, ...epicAccessories].forEach((item, index) => {
    equipment.push({
      id: `equipment-${index + 1}`,
      name: item.name,
      desc: item.desc,
      type: item.type,
      rarity: item.rarity,
      power: item.power,
      bonus: item.bonus,
      unlocked: item.rarity === 'common',
      equipped: false,
      count: 1
    });
  });

  return equipment;
}