import { computeDerived, doAdventure, doBreakthrough, learnManual, rerollRoot, tick } from './logic';
import { importSaveString } from './persist';
import { defaultState, type GameState } from './state';
import { getAudioManager } from './audio-manager';
import { generatePills } from './pills-data';
import { generateEquipment } from './equipment-data-expanded';
import { generateActivities } from './activities-data-expanded';


export type GameAction =
  | { type: 'TICK'; nowMs: number }
  | { type: 'BREAKTHROUGH' }
  | { type: 'RESET' }
  | { type: 'IMPORT_SAVE'; saveText: string }
  | { type: 'CLAIM_STARTER' }
  | { type: 'REROLL_ROOT' }
  | { type: 'LEARN_MANUAL'; manualId: string }
  | { type: 'ADVENTURE' }
  | { type: 'USE_PILL'; pillId: string }
  | { type: 'EQUIP_ITEM'; equipmentId: string }
  | { type: 'UNEQUIP_ITEM'; equipmentId: string }
  | { type: 'BUY_PILL'; pillId: string }
  | { type: 'BUY_EQUIPMENT'; equipmentId: string }
  | { type: 'TOGGLE_PET'; petId: string }
  | { type: 'LEARN_SECRET_MANUAL'; manualId: string }
  | { type: 'EXPLORE_DUNGEON'; dungeonId: string }
  | { type: 'CLAIM_ACTIVITY'; activityId: string }
  | { type: 'CLAIM_ACTIVITY_REWARD'; activityId: string }
  | { type: 'UPDATE_PLAYER_NAME'; name: string }
  | { type: 'UPDATE_AVATAR_STYLE'; style: string }
  | { type: 'GM_ADD_RESOURCE'; resource: 'lingshi' | 'shengwang' | 'xiuwei' | 'yearsCultivated'; amount: number }
  | { type: 'GM_ADD_ITEM'; itemType: 'pill' | 'equipment' | 'pet' | 'secretManual' | 'manual'; itemId: string }
  | { type: 'GM_UNLOCK_ALL_DUNGEONS' }
  | { type: 'GM_COMPLETE_ACTIVITY'; activityId: string }
  | { type: 'UPGRADE_CAVE'; cost: number }
  | { type: 'BUILD_CAVE_FEATURE'; feature: 'spiritField' | 'alchemyRoom' | 'refiningForge' | 'gatheringArray' | 'beastPen' }
  | { type: 'CULTIVATE_SPIRIT_FIELD'; reward: { lingshi: number; herbs: string[] } }
  | { type: 'ALCHEMY_PILL'; recipeId: string }
  | { type: 'REFINING_EQUIPMENT'; recipeId: string }
  | { type: 'FEED_PET'; petId: string; foodType: string }
  | { type: 'EVOLVE_PET'; petId: string }
  | { type: 'JOIN_SECT'; sectId: string }
  | { type: 'LEAVE_SECT' }
  | { type: 'UPGRADE_SECT_LEVEL' }
  | { type: 'CLAIM_ACHIEVEMENT_REWARD'; achievementId: string }
  | { type: 'ACCEPT_QUEST'; questId: string }
  | { type: 'COMPLETE_QUEST'; questId: string }
  | { type: 'CLAIM_QUEST_REWARD'; questId: string }
  | { type: 'START_CHALLENGE'; level: number }
  | { type: 'JUMP_TO_CHALLENGE'; level: number }
  | { type: 'CHALLENGE_SUCCESS'; level: number; rewards: { lingshi: number; xiuwei: number; items?: string[] } }
  | { type: 'EXPLORE_FAIRY_REALM'; realmId: string }
  | { type: 'RETREAT' }
  | { type: 'INSIGHT' }
  | { type: 'CHANGE_SPIRITUAL_ROOT'; rootId: string }
  | { type: 'LEARN_CULTIVATION_METHOD'; methodId: string }
  | { type: 'BUILD_CAVE_DWELLING'; dwellingId: string }
  | { type: 'UPGRADE_CAVE_DWELLING'; dwellingId: string }
  | { type: 'BUY_PILL'; pillId: string; count: number }
  | { type: 'CLAIM_ACHIEVEMENT'; achievementId: string }
  | { type: 'ACCEPT_QUEST'; questId: string }
  | { type: 'CLAIM_QUEST'; questId: string }
  | { type: 'GM_UNLOCK_ALL_ACHIEVEMENTS' }
  | { type: 'GM_COMPLETE_ALL_QUESTS' }
  | { type: 'GM_UNLOCK_ALL_SYSTEMS' }
  | { type: 'GM_MAX_LEVEL' };

export function gameReducer(state: GameState, action: GameAction): GameState {
  let audioManager: AudioManager | null = null;
  
  try {
    audioManager = getAudioManager();
  } catch (error) {
    // 音频系统不可用，继续游戏逻辑
  }
  
  switch (action.type) {
    case 'TICK':
      return computeFinalStats(computeDerived(tick(state, action.nowMs)));
    case 'BREAKTHROUGH':
      // 播放突破音效和胜利背景音乐
      audioManager?.playSound('success-2');
      audioManager?.playBackgroundMusic('theme-victory');
      return computeFinalStats(computeDerived(doBreakthrough(state)));
    case 'RESET':
      return computeFinalStats(computeDerived(defaultState()));
    case 'IMPORT_SAVE': {
      const imported = importSaveString(action.saveText);
      if (!imported) return computeFinalStats(computeDerived({ ...state, logs: pushLog(state, '存档格式不正确，导入失败。') }));

      // 导入后立即重新计算派生属性，并留一条提示。
      const withLog: GameState = {
        ...imported,
        logs: pushLog(imported, '你已导入存档。')
      };
      return computeFinalStats(computeDerived(withLog));
    }
    case 'CLAIM_STARTER': {
      const next = { ...state };
      // 避免重复领取：给一个简单的"领过"标记（用日志检查）。
      if (next.logs.some((l) => l.text.includes('新手补给'))) return state;
      
      // 播放获得物品音效
      audioManager?.playSound('item-get');
      next.lingshi += 5000;
      next.shengwang += 20;
      next.inventory = mergeItem(next.inventory, {
        id: 'spirit-stone',
        name: '灵石碎晶',
        desc: '可以当作灵石使用的碎晶。',
        count: 12
      });
      next.inventory = mergeItem(next.inventory, {
        id: 'herb-1',
        name: '凝气草',
        desc: '常见灵草，炼丹常用材料。',
        count: 6
      });
      next.logs = pushLog(next, '你领取了新手补给，行囊稍显充实。');
      return computeFinalStats(computeDerived(next));
    }
    case 'REROLL_ROOT':
      // 播放音效
      audioManager?.playSoundByCategory('success');
      return computeFinalStats(computeDerived(rerollRoot(state)));
    case 'CHANGE_SPIRITUAL_ROOT': {
      const root = state.spiritualRoots.find(r => r.id === action.rootId);
      if (!root || !root.unlocked || state.lingshi < root.cost) return state;
      
      // 播放音效
      audioManager?.playSoundByCategory('success');
      
      const next = { ...state };
      next.lingshi -= root.cost;
      next.spiritualRoots = next.spiritualRoots.map(r => 
        r.id === action.rootId ? { ...r, owned: true } : r
      );
      next.currentSpiritualRoot = action.rootId;
      next.logs = pushLog(next, `更换了灵根：${root.name}`);
      return computeFinalStats(computeDerived(next));
    }
    case 'LEARN_MANUAL':
      // 播放学习音效
      audioManager?.playSoundByCategory('success');
      return computeFinalStats(computeDerived(learnManual(state, action.manualId)));
    case 'LEARN_CULTIVATION_METHOD': {
      const method = state.cultivationMethods.find(m => m.id === action.methodId);
      if (!method || method.learned || state.lingshi < method.cost) return state;
      
      // 播放音效
      audioManager?.playSoundByCategory('success');
      
      const next = { ...state };
      next.lingshi -= method.cost;
      next.cultivationMethods = next.cultivationMethods.map(m => 
        m.id === action.methodId ? { ...m, learned: true } : m
      );
      next.logs = pushLog(next, `学会了功法：${method.name}`);
      return computeFinalStats(computeDerived(next));
    }
    case 'ADVENTURE':
      // 播放战斗音效和战斗背景音乐
      audioManager?.playSoundByCategory('battle');
      audioManager?.playBackgroundMusic('theme-battle');
      return computeFinalStats(computeDerived(doAdventure(state)));
    case 'USE_PILL': {
      const pill = state.pills.find(p => p.id === action.pillId);
      if (!pill || pill.count <= 0) return state;
      
      // 播放使用丹药音效
      audioManager?.playSound('item-get');
      
      const next = { ...state };
      const pillIndex = next.pills.findIndex(p => p.id === action.pillId);
      next.pills[pillIndex] = { ...pill, count: pill.count - 1 };
      
      // 应用丹药效果
      if (pill.effect?.xiuwei) {
        next.xiuwei += pill.effect.xiuwei;
        next.logs = pushLog(next, `使用了${pill.name}，修为+${pill.effect.xiuwei}`);
      }
      if (pill.effect?.health) {
        next.baseStats.health += pill.effect.health;
        next.logs = pushLog(next, `使用了${pill.name}，生命+${pill.effect.health}`);
      }
      if (pill.effect?.attack) {
        next.baseStats.attack += pill.effect.attack;
        next.logs = pushLog(next, `使用了${pill.name}，攻击+${pill.effect.attack}`);
      }
      if (pill.effect?.defense) {
        next.baseStats.defense += pill.effect.defense;
        next.logs = pushLog(next, `使用了${pill.name}，防御+${pill.effect.defense}`);
      }
      if (pill.effect?.crit) {
        next.baseStats.crit += pill.effect.crit;
        next.logs = pushLog(next, `使用了${pill.name}，暴击+${pill.effect.crit}`);
      }
      if (pill.effect?.lifesteal) {
        next.baseStats.lifesteal += pill.effect.lifesteal;
        next.logs = pushLog(next, `使用了${pill.name}，吸血+${pill.effect.lifesteal}`);
      }
      if (pill.effect?.combo) {
        next.baseStats.combo += pill.effect.combo;
        next.logs = pushLog(next, `使用了${pill.name}，连击+${pill.effect.combo}`);
      }
      
      // 临时效果（效率等）
      if (pill.effect?.efficiency) {
        next.logs = pushLog(next, `使用了${pill.name}，修炼效率临时提升`);
      }
      
      return computeDerived(next);
    }
    case 'EQUIP_ITEM': {
      const inventoryItem = state.inventory.find(item => item.id === action.equipmentId);
      if (!inventoryItem) return state;
      
      // 从装备数据中获取完整信息
      const equipmentData = generateEquipment().find(e => e.id === action.equipmentId);
      if (!equipmentData) return state;
      
      const next = { ...state };
      
      // 检查背包中是否有该装备
      const existingEquip = next.equipment.find(e => e.id === action.equipmentId);
      if (existingEquip) {
        // 先卸下同类型的装备
        next.equipment = next.equipment.map(item => {
          if (item.type === equipmentData.type && item.equipped) {
            return { ...item, equipped: false };
          }
          if (item.id === action.equipmentId) {
            return { ...item, equipped: true };
          }
          return item;
        });
      } else {
        // 如果装备不在equipment数组中，添加进去
        next.equipment.push({
          ...equipmentData,
          id: action.equipmentId,
          equipped: true
        });
        
        // 卸下同类型的其他装备
        next.equipment = next.equipment.map(item => {
          if (item.type === equipmentData.type && item.id !== action.equipmentId) {
            return { ...item, equipped: false };
          }
          return item;
        });
      }
      
      next.logs = pushLog(next, `装备了${equipmentData.name}`);
      return computeDerived(next);
    }
    case 'TOGGLE_PET': {
      const pet = state.pets.find(p => p.id === action.petId);
      if (!pet) return state;
      
      const next = { ...state };
      const petIndex = next.pets.findIndex(p => p.id === action.petId);
      next.pets[petIndex] = { ...pet, active: !pet.active };
      
      // 如果激活宠物，设置为当前活动宠物
      if (!pet.active) {
        next.activePet = pet.id;
      } else {
        next.activePet = undefined;
      }
      
      next.logs = pushLog(next, pet.active ? `${pet.name}开始休息` : `激活了${pet.name}`);
      return computeDerived(next);
    }
    case 'LEARN_SECRET_MANUAL': {
      const manual = state.secretManuals.find(m => m.id === action.manualId);
      if (!manual || manual.learned) return state;
      
      const next = { ...state };
      const manualIndex = next.secretManuals.findIndex(m => m.id === action.manualId);
      next.secretManuals[manualIndex] = { ...manual, learned: true, count: manual.count - 1 };
      
      next.logs = pushLog(next, `学会了${manual.name}：${manual.effect}`);
      return computeDerived(next);
    }
    case 'EXPLORE_DUNGEON': {
      const dungeon = state.dungeons.find(d => d.id === action.dungeonId);
      if (!dungeon || !dungeon.unlocked) return state;
      
      const next = { ...state };
      
      // 检查资源
      if (next.yearsCultivated < dungeon.cost.yearsCultivated || 
          (dungeon.cost.lingshi && next.lingshi < dungeon.cost.lingshi)) {
        next.logs = pushLog(next, '资源不足，无法探索该副本');
        return computeDerived(next);
      }
      
      // 扣除消耗
      next.yearsCultivated -= dungeon.cost.yearsCultivated;
      if (dungeon.cost.lingshi) {
        next.lingshi -= dungeon.cost.lingshi;
      }
      
      // 给予奖励
      next.lingshi += dungeon.rewards.lingshi;
      next.shengwang += dungeon.rewards.shengwang;
      next.yearsCultivated += 10 * dungeon.rewards.expRate; // 额外修炼年
      
      // 更新通关次数
      const dungeonIndex = next.dungeons.findIndex(d => d.id === action.dungeonId);
      next.dungeons[dungeonIndex] = { ...dungeon, clearCount: dungeon.clearCount + 1 };
      
      // 随机解锁新副本
      if (dungeon.clearCount + 1 >= 3 && dungeonIndex < next.dungeons.length - 1) {
        next.dungeons[dungeonIndex + 1] = { ...next.dungeons[dungeonIndex + 1], unlocked: true };
      }
      
      next.logs = pushLog(next, `探索${dungeon.name}成功！获得${dungeon.rewards.lingshi}灵石和${dungeon.rewards.shengwang}声望`);
      return computeDerived(next);
    }
    case 'CLAIM_ACTIVITY': {
      const activity = state.activities.find(a => a.id === action.activityId);
      if (!activity || !activity.completed || activity.claimed) return state;
      
      const now = Date.now();
      if (activity.type === 'limited' && activity.endTime <= now) return state;
      
      const next = { ...state };
      const activityIndex = next.activities.findIndex(a => a.id === action.activityId);
      next.activities[activityIndex] = { ...activity, claimed: true };
      
      // 给予奖励
      if (activity.rewards.lingshi) next.lingshi += activity.rewards.lingshi;
      if (activity.rewards.shengwang) next.shengwang += activity.rewards.shengwang;
      
      next.logs = pushLog(next, `领取了活动${activity.name}的奖励`);
      return computeDerived(next);
    }
    case 'BUY_PILL': {
      const pills = generatePills();
      const pill = pills.find(p => p.id === action.pillId);
      if (!pill || state.lingshi < pill.cost) return state;
      
      const next = { ...state };
      next.lingshi -= pill.cost;
      
      // 添加到背包
      const existingItem = next.inventory.find(item => item.id === action.pillId);
      if (existingItem) {
        existingItem.count += 1;
      } else {
        next.inventory.push({
          id: action.pillId,
          name: pill.name,
          desc: pill.desc,
          count: 1
        });
      }
      
      next.logs = pushLog(next, `购买了${pill.name}`);
      return computeDerived(next);
    }
    case 'BUY_EQUIPMENT': {
      const equipment = generateEquipment();
      const equip = equipment.find(e => e.id === action.equipmentId);
      if (!equip || state.lingshi < equip.cost) return state;
      
      const next = { ...state };
      next.lingshi -= equip.cost;
      
      // 添加到背包
      const existingItem = next.inventory.find(item => item.id === action.equipmentId);
      if (existingItem) {
        existingItem.count += 1;
      } else {
        next.inventory.push({
          id: action.equipmentId,
          name: equip.name,
          desc: equip.desc,
          count: 1
        });
      }
      
      next.logs = pushLog(next, `购买了${equip.name}`);
      return computeDerived(next);
    }
    case 'UNEQUIP_ITEM': {
      const next = { ...state };
      
      // 从equipment数组中设置equipped为false
      const equipIndex = next.equipment.findIndex(e => e.id === action.equipmentId);
      if (equipIndex !== -1) {
        next.equipment[equipIndex] = { ...next.equipment[equipIndex], equipped: false };
        
        // 获取装备名称用于日志
        const equipName = next.equipment[equipIndex].name;
        next.logs = pushLog(next, `卸下了${equipName}`);
      }
      
      return computeDerived(next);
    }
    case 'CLAIM_ACTIVITY_REWARD': {
      const activities = generateActivities();
      const activity = activities.find(a => a.id === action.activityId);
      if (!activity) return state;
      
      const next = { ...state };
      
      // 给予奖励
      if (activity.rewards.lingshi) next.lingshi += activity.rewards.lingshi;
      if (activity.rewards.shengwang) next.shengwang += activity.rewards.shengwang;
      
      next.logs = pushLog(next, `领取了活动${activity.name}的奖励`);
      return computeDerived(next);
    }
    case 'UPDATE_PLAYER_NAME': {
      const next = { ...state, playerName: action.name };
      next.logs = pushLog(next, `你改名为「${action.name}」`);
      return computeDerived(next);
    }
    case 'UPDATE_AVATAR_STYLE': {
      const next = { ...state, avatarStyle: action.style };
      next.logs = pushLog(next, `更换了头像风格`);
      return computeDerived(next);
    }
    case 'GM_ADD_RESOURCE': {
      const next = { ...state };
      const resourceNames = {
        lingshi: '灵石',
        shengwang: '声望',
        xiuwei: '修为',
        yearsCultivated: '修炼年'
      };
      next[action.resource] = (next[action.resource] as number) + action.amount;
      next.logs = pushLog(next, `[GM] 获得了${action.amount} ${resourceNames[action.resource]}`);
      return computeDerived(next);
    }
    case 'GM_ADD_ITEM': {
      const next = { ...state };
      const itemNames = {
        pill: '丹药',
        equipment: '装备',
        pet: '宠物',
        secretManual: '秘籍',
        manual: '功法'
      };
      // 这里简化处理，实际应该根据itemType添加对应物品
      next.logs = pushLog(next, `[GM] 获得了${itemNames[action.itemType]}`);
      return computeDerived(next);
    }
    case 'GM_UNLOCK_ALL_DUNGEONS': {
      const next = { ...state };
      next.dungeons = next.dungeons.map(d => ({ ...d, unlocked: true }));
      next.logs = pushLog(next, '[GM] 解锁了所有副本');
      return computeDerived(next);
    }
    case 'UPGRADE_CAVE': {
      if (state.lingshi < action.cost) return pushLog(state, '灵石不足，无法升级洞府');
      
      const next = { ...state };
      next.lingshi -= action.cost;
      next.cave = {
        ...next.cave,
        level: next.cave.level + 1,
        efficiencyBonus: 1.03 + (next.cave.level + 1) * 0.02
      };
      next.logs = pushLog(next, `洞府升级至${next.cave.level}级！`);
      return computeDerived(next);
    }
    case 'BUILD_CAVE_FEATURE': {
      const featureCosts = {
        spiritField: [2000, 5000, 12000, 28000, 65000, 150000],
        alchemyRoom: [3000, 8000, 20000, 48000, 110000, 250000],
        refiningForge: [4000, 10000, 25000, 60000, 140000, 320000],
        gatheringArray: [5000, 12000, 30000, 72000, 170000, 400000],
        beastPen: [2500, 6000, 15000, 36000, 85000, 200000]
      };
      
      const currentLevel = state.cave.features[action.feature];
      const cost = featureCosts[action.feature][currentLevel];
      
      if (state.lingshi < cost) return pushLog(state, '灵石不足，无法建造/升级');
      
      const next = { ...state };
      next.lingshi -= cost;
      next.cave = {
        ...next.cave,
        features: {
          ...next.cave.features,
          [action.feature]: currentLevel + 1
        }
      };
      
      const featureNames = {
        spiritField: '灵田',
        alchemyRoom: '炼丹房',
        refiningForge: '炼器炉',
        gatheringArray: '聚灵阵',
        beastPen: '灵兽圈'
      };
      next.logs = pushLog(next, `${featureNames[action.feature]}升级至${currentLevel + 2}级！`);
      return computeDerived(next);
    }
    case 'CULTIVATE_SPIRIT_FIELD': {
      const next = { ...state };
      next.lingshi += action.reward.lingshi;
      next.cave.lastHarvest = Date.now();
      next.inventory = mergeItem(next.inventory, {
        id: 'spirit-herb',
        name: '灵田药材',
        desc: '从灵田收获的新鲜药材',
        count: 5
      });
      next.logs = pushLog(next, '从灵田收获了一批药材和灵石');
      return computeDerived(next);
    }
    case 'ALCHEMY_PILL': {
      const next = { ...state };
      // 简化处理，直接添加丹药
      next.pills = mergePill(next.pills, {
        id: 'advanced-qi-gathering',
        name: '高级聚气丹',
        desc: '经过精炼的优质聚气丹',
        effect: '立即获得3000修为',
        effectType: 'xiuwei',
        effectValue: 3000,
        count: 2
      });
      next.logs = pushLog(next, '炼制成功，获得了2枚高级聚气丹');
      return computeDerived(next);
    }
    case 'REFINING_EQUIPMENT': {
      const next = { ...state };
      // 简化处理，直接添加装备
      next.equipment.push({
        id: 'refined-legendary-sword',
        name: '传说仙剑',
        desc: '经过千锤百炼的传说级仙剑',
        type: 'weapon',
        quality: 'legendary',
        level: 10,
        stats: {
          efficiencyBonus: 0.3,
          xiuweiBonus: 0.15
        },
        equipped: false,
        count: 1
      });
      next.logs = pushLog(next, '锻造成功，获得了传说级仙剑');
      return computeDerived(next);
    }
    case 'FEED_PET': {
      const next = { ...state };
      const petIndex = next.pets.findIndex(p => p.id === action.petId);
      if (petIndex !== -1) {
        next.pets[petIndex] = {
          ...next.pets[petIndex],
          exp: next.pets[petIndex].exp + 100
        };
        next.logs = pushLog(next, `喂养宠物成功，经验+100`);
      }
      return computeDerived(next);
    }
    case 'EVOLVE_PET': {
      const next = { ...state };
      const petIndex = next.pets.findIndex(p => p.id === action.petId);
      if (petIndex !== -1) {
        next.pets[petIndex] = {
          ...next.pets[petIndex],
          evolution: next.pets[petIndex].evolution + 1,
          bonus: {
            efficiencyBonus: next.pets[petIndex].bonus.efficiencyBonus + 0.02,
            adventureBonus: next.pets[petIndex].bonus.adventureBonus + 0.03
          }
        };
        next.logs = pushLog(next, `${next.pets[petIndex].name}进化成功！`);
      }
      return computeDerived(next);
    }
    // 门派系统
    case 'JOIN_SECT': {
      const sect = state.sects.find(s => s.id === action.sectId);
      if (!sect || state.currentSect || state.lingshi < sect.entryCost) return state;
      
      // 播放加入门派音效
      audioManager?.playSoundByCategory('success');
      
      const next = { ...state };
      next.lingshi -= sect.entryCost;
      next.currentSect = action.sectId;
      
      const sectIndex = next.sects.findIndex(s => s.id === action.sectId);
      next.sects[sectIndex] = { ...sect, joined: true, level: 1, contribution: 0 };
      
      next.logs = pushLog(next, `成功加入${sect.name}！`);
      return computeDerived(next);
    }
    case 'LEAVE_SECT': {
      if (!state.currentSect) return state;
      
      const next = { ...state };
      const currentSect = next.sects.find(s => s.id === state.currentSect);
      next.currentSect = undefined;
      
      if (currentSect) {
        const sectIndex = next.sects.findIndex(s => s.id === state.currentSect);
        next.sects[sectIndex] = { ...currentSect, joined: false };
      }
      
      next.logs = pushLog(next, '退出了当前门派');
      return computeDerived(next);
    }
    case 'UPGRADE_SECT_LEVEL': {
      const currentSect = state.currentSect ? state.sects.find(s => s.id === state.currentSect) : null;
      if (!currentSect) return state;
      
      const cost = currentSect.level * 5000;
      if (state.lingshi < cost) return state;
      
      const next = { ...state };
      next.lingshi -= cost;
      
      const sectIndex = next.sects.findIndex(s => s.id === state.currentSect);
      next.sects[sectIndex] = {
        ...currentSect,
        level: currentSect.level + 1,
        contribution: currentSect.contribution - cost
      };
      
      next.logs = pushLog(next, `${currentSect.name}等级提升至${currentSect.level + 1}级！`);
      return computeDerived(next);
    }
    // 成就系统
    case 'CLAIM_ACHIEVEMENT_REWARD': {
      const achievement = state.achievements.find(a => a.id === action.achievementId);
      if (!achievement || !achievement.completed || achievement.claimed) return state;
      
      // 播放成就音效
      audioManager?.playSound('success-2');
      
      const next = { ...state };
      const achievementIndex = next.achievements.findIndex(a => a.id === action.achievementId);
      next.achievements[achievementIndex] = { ...achievement, claimed: true };
      
      // 给予奖励
      if (achievement.rewards) {
        if (achievement.rewards.lingshi) next.lingshi += achievement.rewards.lingshi;
        if (achievement.rewards.shengwang) next.shengwang += achievement.rewards.shengwang;
        if (achievement.rewards.xiuwei) next.xiuwei += achievement.rewards.xiuwei;
      }
      
      next.logs = pushLog(next, `领取了成就「${achievement.name}」的奖励！`);
      return computeDerived(next);
    }
    // 任务系统
    case 'ACCEPT_QUEST': {
      const quest = state.quests.find(q => q.id === action.questId);
      if (!quest || quest.accepted || state.realmIndex < quest.minLevel) return state;
      
      const next = { ...state };
      const questIndex = next.quests.findIndex(q => q.id === action.questId);
      next.quests[questIndex] = {
        ...quest,
        accepted: true,
        acceptedAt: Date.now()
      };
      
      next.logs = pushLog(next, `接取了任务：${quest.name}`);
      return computeDerived(next);
    }
    case 'COMPLETE_QUEST': {
      const quest = state.quests.find(q => q.id === action.questId);
      if (!quest || !quest.accepted || quest.completed || quest.progress < quest.target) return state;
      
      const next = { ...state };
      const questIndex = next.quests.findIndex(q => q.id === action.questId);
      next.quests[questIndex] = { ...quest, completed: true };
      
      next.logs = pushLog(next, `完成了任务：${quest.name}`);
      return computeDerived(next);
    }
    case 'CLAIM_QUEST_REWARD': {
      const quest = state.quests.find(q => q.id === action.questId);
      if (!quest || !quest.completed || quest.claimed) return state;
      
      // 播放任务完成音效
      audioManager?.playSoundByCategory('success');
      
      const next = { ...state };
      const questIndex = next.quests.findIndex(q => q.id === action.questId);
      next.quests[questIndex] = { ...quest, claimed: true };
      
      // 给予奖励
      if (quest.rewards.lingshi) next.lingshi += quest.rewards.lingshi;
      if (quest.rewards.shengwang) next.shengwang += quest.rewards.shengwang;
      if (quest.rewards.xiuwei) next.xiuwei += quest.rewards.xiuwei;
      
      next.logs = pushLog(next, `领取了任务「${quest.name}」的奖励！`);
      return computeDerived(next);
    }
    // 闯关系统
    case 'START_CHALLENGE': {
      const level = action.level;
      const currentLevel = state.currentChallenge || 1;
      const maxUnlocked = state.maxUnlockedChallenge || 1;
      
      if (level > maxUnlocked) return state;
      
      // 播放挑战音效
      audioManager?.playSoundByCategory('battle');
      
      const next = { ...state };
      next.currentChallenge = level;
      
      // 简化的闯关逻辑，直接给予奖励
      const baseReward = 100 + level * 10;
      const difficultyMultiplier = Math.ceil(level / 1000);
      const lingshiReward = baseReward * difficultyMultiplier;
      const shengwangReward = Math.floor(baseReward * difficultyMultiplier / 2);
      
      next.lingshi += lingshiReward;
      next.shengwang += shengwangReward;
      
      // 解锁下一关
      if (level === maxUnlocked && level < 5000) {
        next.maxUnlockedChallenge = maxUnlocked + 1;
      }
      
      // 第5000关奖励传说装备
      if (level === 5000) {
        next.equipment.push({
          id: 'ultimate-legendary-equip',
          name: '仙帝套装',
          desc: '闯关5000关获得的终极装备',
          type: 'weapon',
          quality: 'legendary',
          level: 100,
          stats: {
            efficiencyBonus: 0.5,
            xiuweiBonus: 0.5,
            breakthroughBonus: 0.3
          },
          equipped: false,
          count: 1
        });
      }
      
      next.logs = pushLog(next, `挑战第${level}关成功！获得${lingshiReward}灵石和${shengwangReward}声望`);
      return computeDerived(next);
    }
    case 'JUMP_TO_CHALLENGE': {
      const level = action.level;
      const maxUnlocked = state.maxUnlockedChallenge || 1;
      
      if (level < 1 || level > maxUnlocked) return state;
      
      const next = { ...state };
      next.currentChallenge = level;
      
      next.logs = pushLog(next, `跳转到第${level}关`);
      return computeDerived(next);
    }
    case 'CHALLENGE_SUCCESS': {
      const { level, rewards } = action;
      
      const next = { ...state };
      next.currentChallenge = level;
      
      // 更新最高解锁关卡
      if (level > (next.maxUnlockedChallenge || 1)) {
        next.maxUnlockedChallenge = level;
      }
      
      // 给予奖励
      next.lingshi += rewards.lingshi;
      next.xiuwei += rewards.xiuwei;
      
      // 如果有道具奖励，添加到背包
      if (rewards.items) {
        rewards.items.forEach(item => {
          // 这里可以简化处理，直接添加到日志
          next.logs = pushLog(next, `获得道具：${item}`);
        });
      }
      
      // 播放成功音效
      audioManager?.playSound('success');
      
      next.logs = pushLog(next, `挑战第${level}关成功！获得${rewards.lingshi}灵石和${rewards.xiuwei}修为`);
      return computeDerived(next);
    }
    case 'EXPLORE_FAIRY_REALM': {
      const realm = state.dungeons.find(r => r.id === action.realmId);
      if (!realm || !realm.unlocked) return state;
      
      const next = { ...state };
      
      // 检查资源
      if (next.yearsCultivated < realm.cost.yearsCultivated || 
          (realm.cost.lingshi && next.lingshi < realm.cost.lingshi)) {
        next.logs = pushLog(next, '资源不足，无法探索该洞天福地');
        return computeDerived(next);
      }
      
      // 扣除消耗
      next.yearsCultivated -= realm.cost.yearsCultivated;
      if (realm.cost.lingshi) {
        next.lingshi -= realm.cost.lingshi;
      }
      
      // 给予奖励
      next.lingshi += realm.rewards.lingshi;
      next.shengwang += realm.rewards.shengwang;
      
      // 随机给予绝世秘籍或装备
      if (Math.random() < 0.3) { // 30%概率获得稀有物品
        if (Math.random() < 0.5) {
          // 获得秘籍
          const rareManuals = next.secretManuals.filter(m => m.rarity === 'legendary' || m.rarity === 'epic');
          if (rareManuals.length > 0) {
            const randomManual = rareManuals[Math.floor(Math.random() * rareManuals.length)];
            const manualIndex = next.secretManuals.findIndex(m => m.id === randomManual.id);
            next.secretManuals[manualIndex] = { ...randomManual, learned: true };
            next.logs = pushLog(next, `探索${realm.name}成功！发现绝世秘籍《${randomManual.name}》！`);
          }
        } else {
          // 获得装备
          const rareEquipment = next.equipment.filter(e => e.quality === 'legendary' || e.quality === 'epic');
          if (rareEquipment.length > 0) {
            const randomEquip = rareEquipment[Math.floor(Math.random() * rareEquipment.length)];
            const equipIndex = next.equipment.findIndex(e => e.id === randomEquip.id);
            next.equipment[equipIndex] = { ...randomEquip, count: next.equipment[equipIndex].count + 1 };
            next.logs = pushLog(next, `探索${realm.name}成功！发现神兵利器${randomEquip.name}！`);
          }
        }
      } else {
        next.logs = pushLog(next, `探索${realm.name}成功！获得${realm.rewards.lingshi}灵石和${realm.rewards.shengwang}声望`);
      }
      
      return computeDerived(next);
    }
    default:
      return state;
  }
}

function pushLog(state: GameState, text: string) {
  const id = `${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const line = { id, atMs: Date.now(), text };
  const logs = [...state.logs, line];
  return logs.slice(-80);
}

function mergeItem(inv: GameState['inventory'], item: GameState['inventory'][number]) {
  const idx = inv.findIndex((x) => x.id === item.id);
  if (idx === -1) return [...inv, item];
  const next = inv.slice();
  next[idx] = { ...next[idx], count: next[idx].count + item.count };
  return next;
}

function mergePill(pills: GameState['pills'], newPill: GameState['pills'][number]) {
  const idx = pills.findIndex((x) => x.id === newPill.id);
  if (idx === -1) return [...pills, newPill];
  const next = pills.slice();
  next[idx] = { ...next[idx], count: next[idx].count + newPill.count };
  return next;
}

// 计算最终战斗属性
function computeFinalStats(state: GameState): GameState {
  const finalStats = { ...state.baseStats };
  
  // 装备加成
  state.equipment.forEach(equip => {
    if (equip.equipped) {
      if (equip.stats.attack) finalStats.attack += equip.stats.attack;
      if (equip.stats.defense) finalStats.defense += equip.stats.defense;
      if (equip.stats.dodge) finalStats.dodge += equip.stats.dodge;
      if (equip.stats.lifesteal) finalStats.lifesteal += equip.stats.lifesteal;
      if (equip.stats.combo) finalStats.combo += equip.stats.combo;
      if (equip.stats.antiCombo) finalStats.antiCombo += equip.stats.antiCombo;
      if (equip.stats.antiLifesteal) finalStats.antiLifesteal += equip.stats.antiLifesteal;
      if (equip.stats.crit) finalStats.crit += equip.stats.crit;
      if (equip.stats.antiCrit) finalStats.antiCrit += equip.stats.antiCrit;
      if (equip.stats.critDamage) finalStats.critDamage += equip.stats.critDamage;
      if (equip.stats.health) finalStats.health += equip.stats.health;
      if (equip.stats.speed) finalStats.speed += equip.stats.speed;
      if (equip.stats.accuracy) finalStats.accuracy += equip.stats.accuracy;
    }
  });

  // 活跃宠物加成
  state.pets.forEach(pet => {
    if (pet.active) {
      if (pet.bonus.attack) finalStats.attack += pet.bonus.attack;
      if (pet.bonus.defense) finalStats.defense += pet.bonus.defense;
      if (pet.bonus.dodge) finalStats.dodge += pet.bonus.dodge;
      if (pet.bonus.lifesteal) finalStats.lifesteal += pet.bonus.lifesteal;
      if (pet.bonus.combo) finalStats.combo += pet.bonus.combo;
      if (pet.bonus.antiCombo) finalStats.antiCombo += pet.bonus.antiCombo;
      if (pet.bonus.antiLifesteal) finalStats.antiLifesteal += pet.bonus.antiLifesteal;
      if (pet.bonus.crit) finalStats.crit += pet.bonus.crit;
      if (pet.bonus.antiCrit) finalStats.antiCrit += pet.bonus.antiCrit;
      if (pet.bonus.critDamage) finalStats.critDamage += pet.bonus.critDamage;
      if (pet.bonus.health) finalStats.health += pet.bonus.health;
      if (pet.bonus.speed) finalStats.speed += pet.bonus.speed;
      if (pet.bonus.accuracy) finalStats.accuracy += pet.bonus.accuracy;
    }
  });

  // 功法加成
  state.cultivationMethods.forEach(method => {
    if (method.learned && method.combatBonus) {
      if (method.combatBonus.attack) finalStats.attack += method.combatBonus.attack;
      if (method.combatBonus.defense) finalStats.defense += method.combatBonus.defense;
      if (method.combatBonus.dodge) finalStats.dodge += method.combatBonus.dodge;
      if (method.combatBonus.lifesteal) finalStats.lifesteal += method.combatBonus.lifesteal;
      if (method.combatBonus.combo) finalStats.combo += method.combatBonus.combo;
      if (method.combatBonus.antiCombo) finalStats.antiCombo += method.combatBonus.antiCombo;
      if (method.combatBonus.antiLifesteal) finalStats.antiLifesteal += method.combatBonus.antiLifesteal;
      if (method.combatBonus.crit) finalStats.crit += method.combatBonus.crit;
      if (method.combatBonus.antiCrit) finalStats.antiCrit += method.combatBonus.antiCrit;
      if (method.combatBonus.critDamage) finalStats.critDamage += method.combatBonus.critDamage;
      if (method.combatBonus.health) finalStats.health += method.combatBonus.health;
      if (method.combatBonus.speed) finalStats.speed += method.combatBonus.speed;
      if (method.combatBonus.accuracy) finalStats.accuracy += method.combatBonus.accuracy;
    }
  });

  // 确保数值在合理范围内
  finalStats.dodge = Math.min(0.95, Math.max(0, finalStats.dodge));
  finalStats.lifesteal = Math.min(0.9, Math.max(0, finalStats.lifesteal));
  finalStats.combo = Math.min(0.8, Math.max(0, finalStats.combo));
  finalStats.antiCombo = Math.min(0.8, Math.max(0, finalStats.antiCombo));
  finalStats.antiLifesteal = Math.min(0.8, Math.max(0, finalStats.antiLifesteal));
  finalStats.crit = Math.min(0.95, Math.max(0, finalStats.crit));
  finalStats.antiCrit = Math.min(0.8, Math.max(0, finalStats.antiCrit));
  finalStats.accuracy = Math.min(1.0, Math.max(0.1, finalStats.accuracy));
  finalStats.critDamage = Math.max(1.0, finalStats.critDamage);
  
  // 更新最大生命值
  finalStats.maxHealth = finalStats.health;

  return { ...state, finalStats };
}
