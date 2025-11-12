# 🚀 快速启动指南

## 选择你要运行的项目

### 💻 Web 端（浏览器）

```bash
# 1. 进入 Web 项目目录
cd web

# 2. 安装依赖
npm install

# 3. 配置 SDKAppID（编辑 src/App.tsx）
# 将 SDKAppID: 0 改为你的实际值
# 将 userID 和 userSig 填入

# 4. 启动项目
npm run dev

# 5. 浏览器自动打开 http://localhost:3000
```

### 📱 移动端（React Native）

```bash
# 1. 进入移动端项目目录
cd mobile

# 2. 安装依赖
npm install

# 3. iOS 额外步骤（仅 Mac）
cd ios
pod install
cd ..

# 4. 配置 SDKAppID（编辑 App.tsx）
# 将 SDKAppID: 0 改为你的实际值
# 将 userID 和 userSig 填入

# 5. 运行 Android
npm start
# 新开终端
npm run android

# 或运行 iOS（仅 Mac）
npm run ios
```

## 🔑 获取配置参数

### 步骤 1: 获取 SDKAppID

1. 访问 [腾讯云 IM 控制台](https://console.cloud.tencent.com/im)
2. 点击"创建新应用"
3. 复制生成的 **SDKAppID**

### 步骤 2: 创建测试账号

1. 在控制台切换到"账号管理"
2. 创建 2-3 个测试账号（例如：test_1, test_2）
3. 记录 **userID**

### 步骤 3: 生成 UserSig

1. 在控制台切换到"开发工具" → "UserSig生成&校验"
2. 输入你创建的 userID（如 test_1）
3. 点击"生成 UserSig"
4. 复制生成的 **userSig**

## ⚡ 配置示例

**Web 端** (`web/src/App.tsx` 第 38 行):

```typescript
const { status } = useLoginState({
  SDKAppID: 1400123456,        // ← 你的 SDKAppID
  userID: 'test_1',            // ← 你的测试账号
  userSig: 'eJyrVarUy7fS...',  // ← 生成的 userSig
});
```

**移动端** (`mobile/App.tsx` 第 31 行):

```typescript
TUILogin.login({
  SDKAppID: 1400123456,        // ← 你的 SDKAppID
  userID: 'test_1',            // ← 你的测试账号
  userSig: 'eJyrVarUy7fS...',  // ← 生成的 userSig
  useUploadPlugin: true,
  framework: 'rn',
})
```

## ✅ 验证运行

### Web 端验证

1. 浏览器打开后应该看到登录界面
2. 自动登录成功后显示会话列表
3. 左侧可以切换"会话"和"联系人"
4. 选择一个会话，可以发送消息

### 移动端验证

1. App 启动后显示登录页面
2. 点击"登录"按钮
3. 进入会话列表页面
4. 点击会话可以进入聊天页面
5. 可以发送文本、图片等消息

## 🆘 遇到问题？

### Web 端常见问题

**登录失败显示错误**
- 检查控制台（F12）查看具体错误信息
- 确认 SDKAppID、userID、userSig 配置正确

**无法发送消息**
- 确保已经创建了第二个测试账号
- 在控制台"账号管理"中可以查看所有账号

### 移动端常见问题

**Android 运行失败**
```bash
# 运行环境诊断
npx react-native doctor

# 常见解决方案
# 1. 检查 JDK 版本（必须是 17）
java -version

# 2. 确保手机开启 USB 调试
# 3. 手机连接模式选择"传输文件"
```

**iOS 编译失败**
```bash
# 清理并重新安装 pods
cd ios
rm -rf Pods Podfile.lock
pod install --repo-update
cd ..
npm run ios
```

## 📖 完整文档

详细文档请查看 [README.md](./README.md)

## 💡 提示

⚠️ **重要**: 示例中的 userSig 仅用于测试，生产环境必须在服务端生成！

祝你集成顺利！🎉

