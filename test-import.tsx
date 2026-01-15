import React from 'react';
import { defaultState } from './state';
import { gameReducer } from './reducer';

// 测试基本导入
console.log('State import test:', defaultState ? 'OK' : 'FAIL');
console.log('Reducer import test:', gameReducer ? 'OK' : 'FAIL');

export default function Test() {
  return <div>Import Test</div>;
}