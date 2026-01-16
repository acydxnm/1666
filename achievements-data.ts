import { Achievement } from './state';

export const generateAchievements = (): Achievement[] => {
  const achievements: Achievement[] = [];

  // 修炼成就 (30个)
  const cultivationAchievements = [
    // 等级成就
    { name: '初入仙途', desc: '达到筑基期', target: 1, rarity: 'common' as const, lingshi: 1000 },
    { name: '金丹大道', desc: '达到金丹期', target: 2, rarity: 'rare' as const, lingshi: 5000 },
    { name: '元婴出世', desc: '达到元婴期', target: 3, rarity: 'epic' as const, lingshi: 20000 },
    { name: '化神归一', desc: '达到化神期', target: 4, rarity: 'legendary' as const, lingshi: 100000 },
    { name: '炼虚合道', desc: '达到炼虚期', target: 5, rarity: 'legendary' as const, lingshi: 150000 },
    { name: '合体之境', desc: '达到合体期', target: 6, rarity: 'legendary' as const, lingshi: 200000 },
    { name: '大乘金身', desc: '达到大乘期', target: 7, rarity: 'legendary' as const, lingshi: 300000 },
    { name: '渡劫成仙', desc: '达到渡劫期', target: 8, rarity: 'legendary' as const, lingshi: 500000 },
    { name: '真仙之位', desc: '达到真仙期', target: 9, rarity: 'legendary' as const, lingshi: 1000000 },
    
    // 修为成就
    { name: '修为初成', desc: '累计获得100万修为', target: 1000000, rarity: 'common' as const, lingshi: 2000 },
    { name: '修为精进', desc: '累计获得1000万修为', target: 10000000, rarity: 'rare' as const, lingshi: 10000 },
    { name: '修为大成', desc: '累计获得1亿修为', target: 100000000, rarity: 'epic' as const, lingshi: 50000 },
    { name: '修为通天', desc: '累计获得10亿修为', target: 1000000000, rarity: 'legendary' as const, lingshi: 200000 },
    { name: '修为无量', desc: '累计获得100亿修为', target: 10000000000, rarity: 'legendary' as const, lingshi: 500000 },
    
    // 境界突破成就
    { name: '突破新手', desc: '成功突破10次', target: 10, rarity: 'common' as const, lingshi: 1500 },
    { name: '突破达人', desc: '成功突破50次', target: 50, rarity: 'rare' as const, lingshi: 8000 },
    { name: '突破大师', desc: '成功突破100次', target: 100, rarity: 'epic' as const, lingshi: 30000 },
    { name: '突破至尊', desc: '成功突破500次', target: 500, rarity: 'legendary' as const, lingshi: 150000 },
    { name: '突破神话', desc: '成功突破1000次', target: 1000, rarity: 'legendary' as const, lingshi: 300000 },
    
    // 修炼时间成就
    { name: '勤修不辍', desc: '累计修炼1小时', target: 3600000, rarity: 'common' as const, lingshi: 800 },
    { name: '持之以恒', desc: '累计修炼24小时', target: 86400000, rarity: 'rare' as const, lingshi: 4000 },
    { name: '刻苦钻研', desc: '累计修炼168小时（一周）', target: 604800000, rarity: 'epic' as const, lingshi: 20000 },
    { name: '仙道永恒', desc: '累计修炼1680小时（70天）', target: 6048000000, rarity: 'legendary' as const, lingshi: 100000 },
    
    // 特殊修炼成就
    { name: '灵根天才', desc: '洗髓到天灵根', target: 1, rarity: 'epic' as const, xiuwei: 50000 },
    { name: '功法大师', desc: '学会所有功法', target: 10, rarity: 'legendary' as const, lingshi: 50000, xiuwei: 100000 },
    { name: '效率提升', desc: '修炼效率达到300%', target: 300, rarity: 'rare' as const, lingshi: 6000 },
    { name: '效率极限', desc: '修炼效率达到500%', target: 500, rarity: 'epic' as const, lingshi: 25000 },
    { name: '效率破表', desc: '修炼效率达到1000%', target: 1000, rarity: 'legendary' as const, lingshi: 80000 },
    { name: '一指弹成仙', desc: '单次获得100万修为', target: 1000000, rarity: 'epic' as const, lingshi: 30000 },
    { name: '一步登天', desc: '单次获得1000万修为', target: 10000000, rarity: 'legendary' as const, lingshi: 200000 },
    { name: '修炼圣地', desc: '洞府达到满级', target: 10, rarity: 'rare' as const, lingshi: 7000 },
    { name: '洞府大亨', desc: '所有洞府建筑满级', target: 5, rarity: 'epic' as const, lingshi: 35000 }
  ];

  cultivationAchievements.forEach((achievement, index) => {
    achievements.push({
      id: `cultivation-${index}`,
      name: achievement.name,
      desc: achievement.desc,
      category: 'cultivation',
      rarity: achievement.rarity,
      completed: false,
      claimed: false,
      progress: 0,
      target: achievement.target,
      rewards: {
        lingshi: achievement.lingshi,
        shengwang: achievement.rarity === 'legendary' ? 1000 : achievement.rarity === 'epic' ? 500 : achievement.rarity === 'rare' ? 200 : 50,
        xiuwei: achievement.xiuwei
      }
    });
  });

  // 历练成就 (30个)
  const adventureAchievements = [
    // 副本成就
    { name: '初出茅庐', desc: '完成10次历练', target: 10, rarity: 'common' as const, lingshi: 1200 },
    { name: '历练老兵', desc: '完成50次历练', target: 50, rarity: 'rare' as const, lingshi: 6000 },
    { name: '历练大师', desc: '完成200次历练', target: 200, rarity: 'epic' as const, lingshi: 25000 },
    { name: '历练至尊', desc: '完成1000次历练', target: 1000, rarity: 'legendary' as const, lingshi: 120000 },
    { name: '历练神话', desc: '完成5000次历练', target: 5000, rarity: 'legendary' as const, lingshi: 500000 },
    { name: '历练万古', desc: '完成10000次历练', target: 10000, rarity: 'legendary' as const, lingshi: 1000000 },
    
    // 特定副本成就
    { name: '灵兽猎手', desc: '通关灵兽森林50次', target: 50, rarity: 'common' as const, lingshi: 1500 },
    { name: '遗迹探险家', desc: '通关上古遗迹30次', target: 30, rarity: 'rare' as const, lingshi: 7500 },
    { name: '除魔专家', desc: '通关妖魔洞府20次', target: 20, rarity: 'epic' as const, lingshi: 30000 },
    { name: '天机守护者', desc: '通关天机阁10次', target: 10, rarity: 'legendary' as const, lingshi: 100000 },
    { name: '万妖之王', desc: '通关万妖窟100次', target: 100, rarity: 'epic' as const, lingshi: 40000 },
    { name: '仙门试炼', desc: '通关仙门试炼50次', target: 50, rarity: 'legendary' as const, lingshi: 80000 },
    
    // 声望成就
    { name: '小有名气', desc: '声望达到1000', target: 1000, rarity: 'common' as const, lingshi: 1800 },
    { name: '声名远扬', desc: '声望达到10000', target: 10000, rarity: 'rare' as const, lingshi: 9000 },
    { name: '威震四方', desc: '声望达到50000', target: 50000, rarity: 'epic' as const, lingshi: 40000 },
    { name: '名震天下', desc: '声望达到100000', target: 100000, rarity: 'legendary' as const, lingshi: 180000 },
    { name: '威震寰宇', desc: '声望达到500000', target: 500000, rarity: 'legendary' as const, lingshi: 500000 },
    { name: '名垂万古', desc: '声望达到1000000', target: 1000000, rarity: 'legendary' as const, lingshi: 1000000 },
    
    // 资源获取成就
    { name: '小富即安', desc: '累计获得10万灵石', target: 100000, rarity: 'common' as const, lingshi: 2000 },
    { name: '中产阶级', desc: '累计获得100万灵石', target: 1000000, rarity: 'rare' as const, lingshi: 10000 },
    { name: '大富翁', desc: '累计获得1000万灵石', target: 10000000, rarity: 'epic' as const, lingshi: 50000 },
    { name: '富可敌国', desc: '累计获得1亿灵石', target: 100000000, rarity: 'legendary' as const, lingshi: 200000 },
    { name: '财富神话', desc: '累计获得10亿灵石', target: 1000000000, rarity: 'legendary' as const, lingshi: 1000000 },
    
    // 宠物成就
    { name: '宠物主人', desc: '获得3只宠物', target: 3, rarity: 'common' as const, lingshi: 1300 },
    { name: '宠物达人', desc: '获得10只宠物', target: 10, rarity: 'rare' as const, lingshi: 7000 },
    { name: '宠物大师', desc: '宠物全部达到满级', target: 10, rarity: 'epic' as const, lingshi: 35000 },
    { name: '宠物至尊', desc: '宠物全部进化完成', target: 5, rarity: 'legendary' as const, lingshi: 150000 },
    
    // 特殊历练成就
    { name: '装备收集者', desc: '获得50件装备', target: 50, rarity: 'rare' as const, lingshi: 8000 },
    { name: '丹药大师', desc: '使用100颗丹药', target: 100, rarity: 'epic' as const, lingshi: 32000 },
    { name: '秘籍收藏家', desc: '学会20部秘籍', target: 20, rarity: 'legendary' as const, lingshi: 160000 },
    { name: '冒险王', desc: '单次历练获得10万灵石', target: 100000, rarity: 'epic' as const, lingshi: 28000 },
    { name: '欧皇附体', desc: '获得传说级装备', target: 1, rarity: 'legendary' as const, lingshi: 80000 }
  ];

  adventureAchievements.forEach((achievement, index) => {
    achievements.push({
      id: `adventure-${index}`,
      name: achievement.name,
      desc: achievement.desc,
      category: 'adventure',
      rarity: achievement.rarity,
      completed: false,
      claimed: false,
      progress: 0,
      target: achievement.target,
      rewards: {
        lingshi: achievement.lingshi,
        shengwang: achievement.rarity === 'legendary' ? 1500 : achievement.rarity === 'epic' ? 700 : achievement.rarity === 'rare' ? 300 : 80,
        xiuwei: achievement.xiuwei
      }
    });
  });

  // 收集成就 (30个)
  const collectionAchievements = [
    // 装备收集
    { name: '装备入门', desc: '收集10件装备', target: 10, rarity: 'common' as const, lingshi: 1400 },
    { name: '装备爱好者', desc: '收集30件装备', target: 30, rarity: 'rare' as const, lingshi: 6500 },
    { name: '装备收藏家', desc: '收集80件装备', target: 80, rarity: 'epic' as const, lingshi: 28000 },
    { name: '装备大亨', desc: '收集150件装备', target: 150, rarity: 'legendary' as const, lingshi: 130000 },
    { name: '装备神话', desc: '收集300件装备', target: 300, rarity: 'legendary' as const, lingshi: 300000 },
    { name: '装备万古', desc: '收集500件装备', target: 500, rarity: 'legendary' as const, lingshi: 800000 },
    
    // 丹药收集
    { name: '丹药初学', desc: '收集20种丹药', target: 20, rarity: 'common' as const, lingshi: 1600 },
    { name: '丹药精通', desc: '收集40种丹药', target: 40, rarity: 'rare' as const, lingshi: 7200 },
    { name: '丹药大师', desc: '收集50种丹药', target: 50, rarity: 'epic' as const, lingshi: 30000 },
    { name: '丹药至尊', desc: '收集60种丹药', target: 60, rarity: 'legendary' as const, lingshi: 80000 },
    
    // 秘籍收集
    { name: '秘籍入门', desc: '收集10部秘籍', target: 10, rarity: 'common' as const, lingshi: 1700 },
    { name: '秘籍专家', desc: '收集30部秘籍', target: 30, rarity: 'rare' as const, lingshi: 7800 },
    { name: '秘籍大师', desc: '收集60部秘籍', target: 60, rarity: 'epic' as const, lingshi: 32000 },
    { name: '秘籍至尊', desc: '收集100部秘籍', target: 100, rarity: 'legendary' as const, lingshi: 140000 },
    { name: '秘籍万卷', desc: '收集150部秘籍', target: 150, rarity: 'legendary' as const, lingshi: 300000 },
    
    // 宠物收集
    { name: '宠物初识', desc: '收集5种宠物', target: 5, rarity: 'common' as const, lingshi: 1500 },
    { name: '宠物之友', desc: '收集15种宠物', target: 15, rarity: 'rare' as const, lingshi: 6800 },
    { name: '宠物宗师', desc: '收集30种宠物', target: 30, rarity: 'epic' as const, lingshi: 29000 },
    { name: '宠物至尊', desc: '收集50种宠物', target: 50, rarity: 'legendary' as const, lingshi: 120000 },
    { name: '宠物万灵', desc: '收集100种宠物', target: 100, rarity: 'legendary' as const, lingshi: 500000 },
    
    // 门派成就
    { name: '门派新手', desc: '加入1个门派', target: 1, rarity: 'common' as const, lingshi: 1800 },
    { name: '门派达人', desc: '加入5个不同门派', target: 5, rarity: 'rare' as const, lingshi: 8200 },
    { name: '门派大师', desc: '门派等级达到20', target: 20, rarity: 'epic' as const, lingshi: 34000 },
    { name: '门派传奇', desc: '加入隐藏门派', target: 1, rarity: 'legendary' as const, lingshi: 100000 },
    { name: '门派神话', desc: '门派等级达到100', target: 100, rarity: 'legendary' as const, lingshi: 600000 },
    
    // 特殊收集
    { name: '稀有装备', desc: '收集20件稀有装备', target: 20, rarity: 'rare' as const, lingshi: 7500 },
    { name: '史诗装备', desc: '收集10件史诗装备', target: 10, rarity: 'epic' as const, lingshi: 31000 },
    { name: '传说装备', desc: '收集5件传说装备', target: 5, rarity: 'legendary' as const, lingshi: 110000 },
    { name: '完美收集', desc: '全部位装备齐全', target: 5, rarity: 'epic' as const, lingshi: 33000 },
    { name: '收集狂人', desc: '物品总数达到500', target: 500, rarity: 'legendary' as const, lingshi: 150000 },
    { name: '收藏之神', desc: '物品总数达到1000', target: 1000, rarity: 'legendary' as const, lingshi: 500000 }
  ];

  collectionAchievements.forEach((achievement, index) => {
    achievements.push({
      id: `collection-${index}`,
      name: achievement.name,
      desc: achievement.desc,
      category: 'collection',
      rarity: achievement.rarity,
      completed: false,
      claimed: false,
      progress: 0,
      target: achievement.target,
      rewards: {
        lingshi: achievement.lingshi,
        shengwang: achievement.rarity === 'legendary' ? 1200 : achievement.rarity === 'epic' ? 600 : achievement.rarity === 'rare' ? 250 : 60
      }
    });
  });

  // 特殊成就 (30个)
  const specialAchievements = [
    // 时间成就
    { name: '朝生暮死', desc: '游戏内时间达到1年', target: 1, rarity: 'common' as const, lingshi: 2000 },
    { name: '百年修仙', desc: '游戏内时间达到100年', target: 100, rarity: 'rare' as const, lingshi: 10000 },
    { name: '千年道行', desc: '游戏内时间达到1000年', target: 1000, rarity: 'epic' as const, lingshi: 45000 },
    { name: '万古长青', desc: '游戏内时间达到10000年', target: 10000, rarity: 'legendary' as const, lingshi: 200000 },
    { name: '永恒存在', desc: '游戏内时间达到100000年', target: 100000, rarity: 'legendary' as const, lingshi: 1000000 },
    
    // 极限成就
    { name: '速度之王', desc: '1小时内突破10次境界', target: 10, rarity: 'epic' as const, lingshi: 38000 },
    { name: '资源暴发户', desc: '单次获得50万灵石', target: 500000, rarity: 'legendary' as const, lingshi: 180000 },
    { name: '完美突破', desc: '连续成功突破20次', target: 20, rarity: 'epic' as const, lingshi: 36000 },
    { name: '传说猎手', desc: '获得3件传说装备', target: 3, rarity: 'legendary' as const, lingshi: 160000 },
    { name: '极限突破', desc: '连续成功突破100次', target: 100, rarity: 'legendary' as const, lingshi: 800000 },
    { name: '神话速度', desc: '10分钟内突破50次', target: 50, rarity: 'legendary' as const, lingshi: 600000 },
    
    // 活动成就
    { name: '活动参与者', desc: '完成5个活动', target: 5, rarity: 'common' as const, lingshi: 2200 },
    { name: '活动达人', desc: '完成20个活动', target: 20, rarity: 'rare' as const, lingshi: 11000 },
    { name: '活动大师', desc: '完成50个活动', target: 50, rarity: 'epic' as const, lingshi: 48000 },
    { name: '活动至尊', desc: '完成100个活动', target: 100, rarity: 'legendary' as const, lingshi: 220000 },
    { name: '活动神话', desc: '完成500个活动', target: 500, rarity: 'legendary' as const, lingshi: 1500000 },
    
    // 门派特殊成就
    { name: '门派忠诚', desc: '同一门派贡献达到10000', target: 10000, rarity: 'rare' as const, lingshi: 9200 },
    { name: '门派领袖', desc: '门派等级达到50', target: 50, rarity: 'epic' as const, lingshi: 40000 },
    { name: '门派传奇', desc: '加入10个隐藏门派', target: 10, rarity: 'legendary' as const, lingshi: 250000 },
    { name: '门派神话', desc: '门派贡献达到100万', target: 1000000, rarity: 'legendary' as const, lingshi: 800000 },
    
    // 战斗相关成就
    { name: '初战告捷', desc: '完成首次闯关', target: 1, rarity: 'common' as const, lingshi: 2400 },
    { name: '闯关新手', desc: '完成100关', target: 100, rarity: 'rare' as const, lingshi: 12000 },
    { name: '闯关高手', desc: '完成1000关', target: 1000, rarity: 'epic' as const, lingshi: 52000 },
    { name: '闯关至尊', desc: '完成3000关', target: 3000, rarity: 'legendary' as const, lingshi: 240000 },
    { name: '闯关神话', desc: '完成10000关', target: 10000, rarity: 'legendary' as const, lingshi: 2000000 },
    
    // 仙缘成就
    { name: '仙缘初遇', desc: '完成10次仙缘', target: 10, rarity: 'common' as const, lingshi: 3000 },
    { name: '仙缘达人', desc: '完成100次仙缘', target: 100, rarity: 'epic' as const, lingshi: 70000 },
    { name: '仙缘至尊', desc: '完成1000次仙缘', target: 1000, rarity: 'legendary' as const, lingshi: 400000 },
    
    // 终极成就
    { name: '仙途圆满', desc: '达到仙皇境界', target: 1, rarity: 'legendary' as const, lingshi: 300000, xiuwei: 1000000 },
    { name: '全能修士', desc: '完成所有普通成就', target: 90, rarity: 'legendary' as const, lingshi: 500000, shengwang: 5000 },
    { name: '成就大师', desc: '完成所有成就', target: 100, rarity: 'legendary' as const, lingshi: 1000000, shengwang: 10000, xiuwei: 5000000 },
    { name: '修真传说', desc: '全属性达到顶峰', target: 1, rarity: 'legendary' as const, lingshi: 888888, xiuwei: 8888888 },
    { name: '登顶仙途', desc: '完成10000关闯关', target: 10000, rarity: 'legendary' as const, lingshi: 8888888, shengwang: 88888, xiuwei: 88888888 }
  ];

  specialAchievements.forEach((achievement, index) => {
    achievements.push({
      id: `special-${index}`,
      name: achievement.name,
      desc: achievement.desc,
      category: 'special',
      rarity: achievement.rarity,
      completed: false,
      claimed: false,
      progress: 0,
      target: achievement.target,
      rewards: {
        lingshi: achievement.lingshi,
        shengwang: achievement.shengwang,
        xiuwei: achievement.xiuwei
      }
    });
  });

  return achievements;
};