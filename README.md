# 🎤 腾讯云 IM 聊天应用（带语音消息）

基于腾讯云 IM SDK 的完整聊天解决方案，参考 Sendbird UIKit 设计理念，支持 Web 和 React Native。

## ✨ 特性

### 核心功能
- ✅ 文本消息收发
- ✅ 图片/文件发送
- ✅ **语音消息**（录制、播放、撤回、翻译）
- ✅ 会话管理
- ✅ 联系人管理
- ✅ 消息已读/未读
- ✅ 音视频通话（TUICallKit）

### 语音消息亮点 🎤
- 🎙️ **录音功能**：实时时长显示、进度条动画
- ▶️ **播放预览**：发送前可预览、暂停/继续
- 🎨 **波形动画**：播放时动态波形效果
- 🗑️ **消息撤回**：2分钟内可撤回
- 🌐 **语音转文字**：支持集成 ASR（预留接口）
- 📱 **响应式设计**：完美适配移动端

## 📁 项目结构

```
T-chat/
├── config.ts                  # 🔧 统一配置文件（SDKAppID、userID、userSig）
├── web/                       # 💻 Web 端（React）
│   ├── src/
│   │   ├── components/
│   │   │   └── VoiceMessage/  # 🎤 语音消息组件
│   │   │       ├── VoiceRecorder.tsx       # 录音器
│   │   │       ├── VoiceMessageInput.tsx   # 输入组件
│   │   │       └── VoiceMessageItem.tsx    # 消息展示
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
├── mobile/                    # 📱 移动端（React Native）
│   ├── App.tsx
│   └── package.json
└── demo/                      # 🎨 官方 Demo

📚 文档/
├── VOICE_QUICK_START.md       # 🚀 5分钟快速开始
├── VOICE_MESSAGE_INTEGRATION.md  # 📖 完整集成指南
├── SENDBIRD_COMPARISON.md     # 🆚 与 Sendbird 对比
└── GET_USERSIG.md            # 🔑 UserSig 获取指南
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone <your-repo>
cd T-chat
```

### 2. 配置 IM

编辑 `config.ts`：

```typescript
export const IM_CONFIG = {
  SDKAppID: 1600112924,        // 你的 SDKAppID
  userID: 'administrator',     // 用户ID
  userSig: 'your-usersig',     // 从控制台生成
};
```

**获取 UserSig**: 访问 [腾讯云 IM 控制台](https://console.cloud.tencent.com/im) → 开发工具 → UserSig生成&校验

### 3. 运行 Web 端

```bash
cd web
npm install
npm run dev
```

访问: http://localhost:3000

### 4. 运行移动端（可选）

```bash
cd mobile
npm install
npm run android  # 或 npm run ios
```

### 5. 运行官方 Demo（可选）

```bash
cd demo
npm install
npm run dev
```

## 🎤 语音消息使用

### 最简单的方式（一行代码）

```tsx
import { VoiceMessageInput } from './components/VoiceMessage';

<VoiceMessageInput
  chat={chatInstance}
  conversationID="C2Cuser123"
  enableVoiceMessage={true}  // 🎤 启用语音
/>
```

### 完整示例

```tsx
import React from 'react';
import { Chat, ChatHeader, MessageList } from '@tencentcloud/chat-uikit-react';
import { VoiceMessageInput, VoiceMessageItem } from './components/VoiceMessage';

export function ChatApp() {
  return (
    <Chat>
      <ChatHeader />
      
      {/* 消息列表 */}
      <MessageList
        renderMessage={(message) => {
          // 如果是语音消息，使用自定义组件
          if (message.type === 'TIMSoundElem') {
            return (
              <VoiceMessageItem
                message={message}
                isOwn={message.from === currentUserID}
                chat={chatInstance}
                onRecall={(msg) => chat.revokeMessage(msg)}
                onTranslate={(msg) => translateVoice(msg)}
              />
            );
          }
          return null;
        }}
      />
      
      {/* 输入框（带语音消息） */}
      <VoiceMessageInput
        chat={chatInstance}
        conversationID="C2Cuser123"
        enableVoiceMessage={true}
        maxDuration={600}    // 最长10分钟
        minDuration={1}      // 最短1秒
        onSendSuccess={(msg) => console.log('发送成功', msg)}
        onSendError={(err) => console.error('发送失败', err)}
      />
    </Chat>
  );
}
```

## 📖 文档

### 快速入门
- 🚀 [5分钟快速开始](./VOICE_QUICK_START.md) - 最快上手语音消息
- 🔑 [UserSig 获取指南](./GET_USERSIG.md) - 如何配置登录凭证

### 深度集成
- 📖 [完整集成指南](./VOICE_MESSAGE_INTEGRATION.md) - 语音消息完整功能
- 🆚 [与 Sendbird 对比](./SENDBIRD_COMPARISON.md) - 设计理念和实现对比

### 官方文档
- 🎨 [官方 Demo 运行指南](./demo/RUN_DEMO.md)
- 📚 [腾讯云 IM 文档](https://cloud.tencent.com/document/product/269)

## 🎨 UI 展示

### 录音界面

```
┌─────────────────────────────┐
│                             │
│    🔴 录音中...             │
│       00:05                 │
│    ▓▓▓▓▓░░░░░░░░░  (进度)  │
│                             │
│    [  ⏹ 停止录音  ]        │
│                             │
└─────────────────────────────┘
```

### 播放界面

```
┌──────────────────────────┐
│  👤 小明  2分钟前        │
│  ┌────────────────────┐  │
│  │ ▶️ 🌊🌊🌊  00:05  ⋮│  │
│  │ ━━━●━━━━━━━ 进度条 │  │
│  └────────────────────┘  │
└──────────────────────────┘
```

## 🔧 组件 API

### VoiceMessageInput

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `chat` | object | 必填 | Chat 实例 |
| `conversationID` | string | 必填 | 会话ID |
| `enableVoiceMessage` | boolean | true | 是否启用 |
| `maxDuration` | number | 600 | 最长时长（秒） |
| `minDuration` | number | 1 | 最短时长（秒） |
| `onSendSuccess` | function | - | 发送成功回调 |
| `onSendError` | function | - | 发送失败回调 |

### VoiceMessageItem

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `message` | Message | 必填 | 消息对象 |
| `isOwn` | boolean | 必填 | 是否自己发送 |
| `chat` | object | 必填 | Chat 实例 |
| `onRecall` | function | - | 撤回回调 |
| `onTranslate` | function | - | 翻译回调 |

## 🆚 对比

### vs Sendbird

| 功能 | Sendbird | 本项目 |
|------|----------|--------|
| 💰 成本 | 商业付费 | **完全免费** |
| 🎨 UI设计 | 优秀 | **同样优秀** |
| 🎤 语音消息 | 基础功能 | **基础+增强** |
| 🗑️ 消息撤回 | ❌ | ✅ |
| 🌐 语音转文字 | ❌ | ✅（预留） |
| 🎨 波形动画 | ❌ | ✅ |
| 🛠️ 可定制性 | 受限 | **完全可控** |

## 🌟 设计理念

### 参考 Sendbird 的优秀设计

我们研究了 Sendbird UIKit 的设计理念：
- ✅ **简单配置** - `enableVoiceMessage={true}` 一行启用
- ✅ **开箱即用** - 无需复杂配置
- ✅ **优雅 UI** - 现代化的界面设计

### 结合腾讯云 IM 的强大能力

- ✅ **原生支持** - 使用 SDK 原生 API
- ✅ **完全免费** - 无需额外付费
- ✅ **国内优化** - 更好的网络性能

### 增强功能

- ✅ **波形动画** - 更生动的播放效果
- ✅ **消息撤回** - 2分钟内可撤回
- ✅ **语音转文字** - 预留 ASR 接口
- ✅ **自定义样式** - 完全可控的源码

## 🔐 安全提示

⚠️ **重要**: `config.ts` 包含敏感信息，已加入 `.gitignore`

**生产环境**:
- ❌ 不要在前端生成 UserSig
- ✅ 应该从你的服务器获取
- ✅ 参考官方文档的安全实践

**开发测试**:
- ✅ 可以在控制台生成测试 UserSig
- ⏰ 注意有效期（默认180天）

## 🛠️ 技术栈

### Web 端
- React 18
- TypeScript
- @tencentcloud/chat-uikit-react
- Rsbuild

### 移动端
- React Native 0.75
- TypeScript
- @tencentcloud/chat-uikit-react-native

## 📝 开发路线图

- [x] ✅ 基础聊天功能
- [x] ✅ 语音消息录制
- [x] ✅ 语音消息播放
- [x] ✅ 波形动画
- [x] ✅ 消息撤回
- [ ] ⏳ 语音转文字（ASR 集成）
- [ ] ⏳ 消息翻译
- [ ] ⏳ 群组管理
- [ ] ⏳ 更多增强功能...

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🔗 相关链接

- [腾讯云 IM 官网](https://cloud.tencent.com/product/im)
- [Sendbird 文档](https://sendbird.com/docs/chat/uikit/v3/react/features/voice-message)
- [React 官方文档](https://react.dev/)
- [React Native 官方文档](https://reactnative.dev/)

---

## 💡 获取帮助

遇到问题？

1. 📖 查看[快速开始指南](./VOICE_QUICK_START.md)
2. 📚 阅读[完整集成指南](./VOICE_MESSAGE_INTEGRATION.md)
3. 🔍 搜索已有 Issues
4. 💬 提交新的 Issue

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**

Made with ❤️ by [Your Name]
