import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { LogBox, NativeModules, NativeEventEmitter, Platform } from 'react-native';
import { useLinkTo } from '@react-navigation/native';
import { NativeModulesProxy } from 'expo-modules-core';
import AppNavigator from './src/navigation/AppNavigator';

// Suppress the pointerEvents deprecation warning
LogBox.ignoreLogs([
  'props.pointerEvents is deprecated. Use style.pointerEvents',
]);

export default function App() {
  return (
    <>
      <AppNavigator />
      <StatusBar style="auto" />
    </>
  );
}
