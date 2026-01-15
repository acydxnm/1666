// 闯关系统数据 - 5000关逐渐增加难度

export interface Challenge {
  id: number;
  name: string;
  desc: string;
  difficulty: number;
  requiredRealm: number;
  rewards: {
    lingshi: number;
    xiuwei: number;
    items?: string[];
  };
  enemies: {
    name: string;
    power: number;
    count: number;
  }[];
}

export function generateChallenges(): Challenge[] {
  const challenges: Challenge[] = [];
  
  // 关卡类型
  const challengeTypes = [
    { type: '妖兽', prefix: '斩杀', enemyBase: '妖兽' },
    { type: '邪修', prefix: '击败', enemyBase: '邪修' },
    { type: '魔头', prefix: '挑战', enemyBase: '魔头' },
    { type: '守护', prefix: '守护', enemyBase: '守护兽' },
    { type: '试炼', prefix: '通过', enemyBase: '试炼妖' }
  ];

  // 生成5000关
  for (let i = 1; i <= 5000; i++) {
    const challengeType = challengeTypes[Math.floor((i - 1) / 1000) % challengeTypes.length];
    const difficulty = Math.floor((i - 1) / 500) + 1; // 每500关增加难度
    const realmRequired = Math.floor((i - 1) / 1000); // 每1000关需要更高境界
    
    const enemyPower = 100 + (i * 2) + (difficulty * 50);
    const enemyCount = Math.min(1 + Math.floor(i / 200), 10);
    const baseReward = 100 * Math.pow(1.2, difficulty);
    
    const challenge: Challenge = {
      id: i,
      name: `${challengeType.prefix}第${i}关`,
      desc: `${challengeType.type}挑战，难度等级${difficulty}`,
      difficulty: difficulty,
      requiredRealm: realmRequired,
      rewards: {
        lingshi: Math.floor(baseReward * (1 + i * 0.01)),
        xiuwei: Math.floor(baseReward * 0.5 * (1 + i * 0.008)),
        items: i % 100 === 0 ? [`丹药x${Math.floor(difficulty/2)}`, `装备x${Math.floor(difficulty/3)}`] : undefined
      },
      enemies: Array.from({ length: enemyCount }, (_, index) => ({
        name: `${challengeType.enemyBase}${index + 1}`,
        power: enemyPower + (index * 20),
        count: 1
      }))
    };
    
    challenges.push(challenge);
  }
  
  return challenges;
}

// 获取指定关卡的挑战
export function getChallenge(level: number): Challenge | null {
  const challenges = generateChallenges();
  return challenges.find(c => c.id === level) || null;
}

// 获取关卡范围内的挑战
export function getChallengesInRange(startLevel: number, count: number = 10): Challenge[] {
  const challenges = generateChallenges();
  return challenges.filter(c => c.id >= startLevel && c.id < startLevel + count);
}