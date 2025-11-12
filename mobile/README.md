# 腾讯云 IM React Native 集成

基于官方文档: [https://cloud.tencent.com/document/product/269/92670](https://cloud.tencent.com/document/product/269/92670)

## 快速开始

### 1. 安装依赖

```bash
npm install

# iOS 额外步骤
cd ios && pod install && cd ..
```

### 2. 配置 SDKAppID

编辑 `App.tsx`，配置你的 SDKAppID、userID 和 userSig:

```typescript
TUILogin.login({
  SDKAppID: 0, // 替换为你的 SDKAppID
  userID: 'test_1', // 替换为你的 userID
  userSig: '', // 替换为你的 userSig
  useUploadPlugin: true,
  framework: 'rn',
})
```

### 3. 运行项目

#### Android

```bash
npm start
# 新终端
npm run android
```

#### iOS

```bash
npm run ios
```

## 环境要求

- Node.js v18+
- React Native 0.75.0
- Android: JDK 17, Android Studio
- iOS: Xcode 14.0+

## 功能特性

- ✅ 会话列表
- ✅ 单聊/群聊
- ✅ 多媒体消息（文本、图片、文件、音频、视频）
- ✅ 聊天设置
- ✅ 群组管理
- ✅ 多语言支持

## 技术栈

- React Native 0.75.0
- TypeScript
- @tencentcloud/chat-uikit-react-native
- React Navigation

## 环境诊断

```bash
npx react-native doctor
```

## 常见问题

### Android 设备配置

1. 开启开发者模式
2. 打开 USB 调试
3. 连接方式选择"传输文件"

### iOS 配置

确保已安装 CocoaPods 并运行:

```bash
cd ios
pod install --repo-update
cd ..
```

