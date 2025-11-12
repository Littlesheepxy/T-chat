# 🎨 使用 GitHub 官方 Demo UI

如果你想要和 GitHub 仓库完全一样的 UI，可以直接使用官方 Demo。

## 📦 方法 1: 克隆官方仓库

### 步骤 1: 克隆仓库

```bash
cd ~/Desktop
git clone https://github.com/TencentCloud/chat-uikit-react
cd chat-uikit-react
```

### 步骤 2: 安装依赖

```bash
npm install
```

### 步骤 3: 配置登录信息

编辑 `src/pages/ChatGithub/index.tsx`：

```typescript
const loginInfo = {
  SDKAppID: 1600112924,           // 你的 SDKAppID
  userID: 'administrator',        // 你的 userID
  userSig: '你的 userSig',        // 从控制台生成
};
```

### 步骤 4: 运行

```bash
npm run dev
```

## 🎯 方法 2: 在当前项目中使用 GitHub Demo 样式

如果你想保留当前项目，但使用 GitHub Demo 的 UI 样式：

### 1. 查看官方样式文件

访问：
```
https://github.com/TencentCloud/chat-uikit-react/tree/main/src
```

### 2. 复制样式配置

官方 Demo 的主要配置在：
- `src/pages/ChatGithub/index.tsx` - 主页面配置
- `src/App.tsx` - 应用配置
- CSS/SCSS 文件 - 样式文件

### 3. 对比差异

**你的项目**：
```typescript
// 简化版配置
<UIKitProvider theme={'light'} language={'zh-CN'}>
  <ChatApp />
</UIKitProvider>
```

**GitHub Demo**：
```typescript
// 可能包含更多自定义配置
// 查看官方仓库获取完整代码
```

## 🔍 UI 差异的主要原因

### 1. 版本不同

- **你的版本**：v3.4.4
- **GitHub**：可能展示的是开发中的版本

### 2. 组件选择不同

UIKit 提供多种组件组合方式：

**你当前使用**：
```typescript
<Chat>
  <ChatHeader />
  <MessageList />
  <MessageInput />
</Chat>
```

**可能的其他方式**：
- 使用 `TUIConversation`
- 使用 `TUIChat`
- 自定义组合

### 3. 主题和样式

- 默认主题 vs 自定义主题
- 中文界面 vs 英文界面
- 浅色模式 vs 深色模式

## 📊 当前项目 vs GitHub Demo

| 特性 | 当前项目 | GitHub Demo |
|------|---------|-------------|
| 版本 | 3.4.4 (稳定版) | Latest (可能更新) |
| 配置 | 简化配置 | 完整 Demo |
| 文档 | 中文 | 英文为主 |
| 目的 | 快速集成 | 展示所有功能 |

## 💡 建议

### 开发建议

1. **保持现有项目**（推荐）
   - 已经配置好
   - 版本稳定
   - 满足基本需求

2. **参考 GitHub Demo**
   - 学习高级用法
   - 了解最佳实践
   - 获取设计灵感

### UI 定制建议

如果想要特定的 UI 效果：

1. **自定义主题**
   ```typescript
   <UIKitProvider 
     theme={{
       primaryColor: '#006EFF',
       // 更多自定义...
     }}
   >
   ```

2. **自定义组件**
   - 参考官方文档的"自定义组件"部分
   - 覆盖默认样式

3. **使用 CSS 覆盖**
   ```css
   /* 在 App.css 中 */
   .tui-chat-header {
     /* 自定义样式 */
   }
   ```

## 🔗 相关链接

- [GitHub 仓库](https://github.com/TencentCloud/chat-uikit-react)
- [官方文档](https://cloud.tencent.com/document/product/269/83749)
- [NPM 包](https://www.npmjs.com/package/@tencentcloud/chat-uikit-react)

## 🆘 如果需要完全一致的 UI

最简单的方法：**直接克隆并使用官方 Demo**

```bash
git clone https://github.com/TencentCloud/chat-uikit-react
cd chat-uikit-react
npm install
# 配置 loginInfo
npm run dev
```

---

**总结**：你的项目使用的是稳定版本，UI 略有不同是正常的。如果需要完全一致，可以克隆官方仓库！

