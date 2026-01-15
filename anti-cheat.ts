// 反作弊系统
export interface AntiCheatStatus {
  lastValidTime: number;
  suspiciousActivity: number;
  isBlocked: boolean;
}

let antiCheatStatus: AntiCheatStatus = {
  lastValidTime: Date.now(),
  suspiciousActivity: 0,
  isBlocked: false
};

export function initializeAntiCheat(): void {
  antiCheatStatus = {
    lastValidTime: Date.now(),
    suspiciousActivity: 0,
    isBlocked: false
  };
  localStorage.setItem('antiCheat', JSON.stringify(antiCheatStatus));
}

export function checkTimeModification(): boolean {
  try {
    const saved = localStorage.getItem('antiCheat');
    if (!saved) return true;
    
    const savedStatus: AntiCheatStatus = JSON.parse(saved);
    const currentTime = Date.now();
    const timeDiff = currentTime - savedStatus.lastValidTime;
    
    // 如果时间差异超过24小时，可能是时间作弊
    if (timeDiff > 24 * 60 * 60 * 1000) {
      antiCheatStatus.suspiciousActivity++;
      if (antiCheatStatus.suspiciousActivity > 3) {
        antiCheatStatus.isBlocked = true;
      }
    }
    
    antiCheatStatus.lastValidTime = currentTime;
    localStorage.setItem('antiCheat', JSON.stringify(antiCheatStatus));
    
    return !antiCheatStatus.isBlocked;
  } catch {
    return true;
  }
}

export function getAntiCheatStatus(): AntiCheatStatus {
  return { ...antiCheatStatus };
}

export function getSuspiciousActivityReport(): string {
  if (antiCheatStatus.suspiciousActivity === 0) {
    return '未检测到可疑活动';
  } else if (antiCheatStatus.suspiciousActivity < 3) {
    return `检测到${antiCheatStatus.suspiciousActivity}次可疑时间修改`;
  } else {
    return '检测到多次时间作弊，部分功能可能受限';
  }
}