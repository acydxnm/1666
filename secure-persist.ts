// 安全存档系统
import { GameState } from './state';

const STORAGE_KEY = 'xiuzhen_save_secure';
const SALT = 'xiuzhen_game_salt_2024';

function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(36);
}

function obfuscate(data: string): string {
  return btoa(data.split('').map((char, i) => 
    String.fromCharCode(char.charCodeAt(0) + (i % 3) + 1)
  ).join(''));
}

function deobfuscate(data: string): string {
  try {
    return atob(data).split('').map((char, i) => 
      String.fromCharCode(char.charCodeAt(0) - (i % 3) - 1)
    ).join('');
  } catch {
    return '';
  }
}

export function secureSave(state: GameState): void {
  try {
    const stateStr = JSON.stringify(state);
    const checksum = hashString(stateStr + SALT);
    const obfuscated = obfuscate(stateStr);
    const saveData = {
      data: obfuscated,
      checksum,
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saveData));
  } catch (error) {
    console.error('存档保存失败:', error);
  }
}

export function secureLoad(): GameState | null {
  try {
    const saveStr = localStorage.getItem(STORAGE_KEY);
    if (!saveStr) return null;
    
    const saveData = JSON.parse(saveStr);
    const deobfuscated = deobfuscate(saveData.data);
    const checksum = hashString(deobfuscated + SALT);
    
    if (checksum !== saveData.checksum) {
      console.warn('存档校验失败，可能被篡改');
      return null;
    }
    
    return JSON.parse(deobfuscated);
  } catch (error) {
    console.error('存档加载失败:', error);
    return null;
  }
}

export function exportSecureSaveString(state: GameState): string {
  try {
    const stateStr = JSON.stringify(state);
    const checksum = hashString(stateStr + SALT);
    const obfuscated = obfuscate(stateStr);
    const saveData = {
      data: obfuscated,
      checksum,
      timestamp: Date.now()
    };
    return btoa(JSON.stringify(saveData));
  } catch (error) {
    console.error('导出存档失败:', error);
    return '';
  }
}

export function importSecureSaveString(saveString: string): GameState | null {
  try {
    const decoded = atob(saveString);
    const saveData = JSON.parse(decoded);
    const deobfuscated = deobfuscate(saveData.data);
    const checksum = hashString(deobfuscated + SALT);
    
    if (checksum !== saveData.checksum) {
      console.warn('导入存档校验失败');
      return null;
    }
    
    return JSON.parse(deobfuscated);
  } catch (error) {
    console.error('导入存档失败:', error);
    return null;
  }
}