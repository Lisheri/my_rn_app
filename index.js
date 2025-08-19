/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

console.info("start app")

// 注册组件, 第一个参数代表app的名称, 第二个参数代表app的根组件
AppRegistry.registerComponent(appName, () => App);
