# 腾讯云 IM Web 端集成

基于官方文档: [https://cloud.tencent.com/document/product/269/83749](https://cloud.tencent.com/document/product/269/83749)

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 SDKAppID

编辑 `src/App.tsx`，配置你的 SDKAppID、userID 和 userSig:

```typescript
const { status } = useLoginState({
  SDKAppID: 0, // 替换为你的 SDKAppID
  userID: '',  // 替换为你的 userID
  userSig: '', // 替换为你的 userSig
});
```

### 3. 运行项目

```bash
npm run dev
```

## 获取配置信息

1. **SDKAppID**: 在 [IM 控制台](https://console.cloud.tencent.com/im) 创建应用获取
2. **userID**: 在控制台"账号管理"中创建测试账号
3. **userSig**: 在控制台"开发工具"中生成

## 功能特性

- ✅ 会话管理
- ✅ 消息收发（文本、图片、文件）
- ✅ 联系人管理
- ✅ 群组功能
- ✅ 多语言支持
- ✅ 主题切换

## 技术栈

- React 18
- TypeScript
- Rsbuild
- @tencentcloud/chat-uikit-react

## 命令说明

```bash
npm run dev      # 开发模式
npm run build    # 生产构建
npm run preview  # 预览构建结果
```

