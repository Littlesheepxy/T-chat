/**
 * 腾讯云 IM UIKit React Native 主应用
 * 基于官方文档：https://cloud.tencent.com/document/product/269/92670
 */

import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  StyleSheet,
} from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UIKitProvider } from '@tencentcloud/chat-uikit-react-native';
import resources from '@tencentcloud/chat-uikit-react-native/i18n';
import { TUITranslateService } from '@tencentcloud/chat-uikit-engine';
import { TUILogin } from '@tencentcloud/tui-core';
import { ConversationListScreen, ChatScreen, ChatSettingScreen } from './src/screens/Screens';
import { IM_CONFIG } from '../config';

/**
 * 登录页面
 * TODO: 请在这里填写你的 SDKAppID、userID 和 userSig
 */
const LoginScreen = () => {
  const navigation = useNavigation<any>();

  // 初始化国际化
  // 支持语言：'zh-CN'（简体中文）、'en-US'（英文）
  TUITranslateService.provideLanguages(resources);
  TUITranslateService.useI18n('zh-CN'); // 使用简体中文

  // 登录函数
  const Login = () => {
    TUILogin.login({
      SDKAppID: IM_CONFIG.SDKAppID,
      userID: IM_CONFIG.userID,
      userSig: IM_CONFIG.userSig,
      useUploadPlugin: true,
      framework: 'rn',
    }).then(() => {
      console.log('登录成功');
      navigation.navigate('ConversationList');
    }).catch((error: any) => {
      console.error('登录失败:', error);
    });
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={{uri: 'https://web.sdk.qcloud.com/im/assets/images/tencent_rtc_logo.png'}}
      />
      <Text style={styles.title}>腾讯云即时通信 IM</Text>
      <Text style={styles.subtitle}>React Native UIKit 示例</Text>
      <TouchableOpacity style={styles.buttonContainer} onPress={Login}>
        <Text style={styles.buttonText}>登录</Text>
      </TouchableOpacity>
      <View style={styles.tips}>
        <Text style={styles.tipsText}>⚠️ 使用前请先配置：</Text>
        <Text style={styles.tipsText}>1. 在 App.tsx 中填写 SDKAppID</Text>
        <Text style={styles.tipsText}>2. 填写测试用的 userID 和 userSig</Text>
      </View>
    </View>
  );
};

/**
 * 导航配置
 */
const Navigation = () => {
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen} />
        <Stack.Screen
          name="ConversationList"
          component={ConversationListScreen} />
        <Stack.Screen
          name="Chat"
          component={ChatScreen} />
        <Stack.Screen
          name="ChatSetting"
          component={ChatSettingScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

/**
 * 主应用组件
 */
const App = () => {
  return (
    <UIKitProvider>
      <Navigation />
    </UIKitProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  logo: {
    width: 232,
    height: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 15,
    borderRadius: 8,
    backgroundColor: '#006EFF',
  },
  buttonText: {
    fontSize: 18,
    lineHeight: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  tips: {
    marginTop: 40,
    padding: 15,
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  tipsText: {
    fontSize: 12,
    color: '#856404',
    marginVertical: 2,
  },
});

export default App;

