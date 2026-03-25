/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

console.log('[boot] index loaded');
AppRegistry.registerComponent(appName, () => App);
console.log('[boot] app registered', appName);
