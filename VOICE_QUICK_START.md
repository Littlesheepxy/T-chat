# 🚀 语音消息功能 - 5分钟快速开始

## 📋 前置条件

- ✅ 已配置好腾讯云 IM（`config.ts` 中的 SDKAppID 和 userSig）
- ✅ Web 项目能正常运行（`cd web && npm run dev`）

## 🎯 三步启用语音消息

### 步骤 1: 导入组件（10秒）

编辑 `web/src/App.tsx`，添加导入：

```tsx
import { VoiceMessageInput } from './components/VoiceMessage';
```

### 步骤 2: 启用语音消息（30秒）

在 App.tsx 中，找到 `<MessageInput />` 并替换：

```tsx
// ❌ 原来的代码
<MessageInput />

// ✅ 新的代码（启用语音消息）
<VoiceMessageInput
  chat={chat}                    // 传入 chat 实例
  conversationID="C2Cuser123"    // 当前会话ID
  enableVoiceMessage={true}      // 🎤 启用语音
/>
```

### 步骤 3: 测试（2分钟）

1. 运行项目：`npm run dev`
2. 打开聊天界面
3. 点击输入框旁的 🎤 图标
4. 开始录音并发送！

## 🎨 完整示例代码

### 基础版（最简单）

```tsx
import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageList,
  useLoginState,
  LoginStatus,
} from '@tencentcloud/chat-uikit-react';
import { VoiceMessageInput } from './components/VoiceMessage';
import { IM_CONFIG } from '../config';

export function App() {
  const { status, chat } = useLoginState({
    SDKAppID: IM_CONFIG.SDKAppID,
    userID: IM_CONFIG.userID,
    userSig: IM_CONFIG.userSig,
  });

  if (status !== LoginStatus.SUCCESS) {
    return <div>登录中...</div>;
  }

  return (
    <Chat>
      <ChatHeader />
      <MessageList />
      
      {/* 🎤 一行代码启用语音消息 */}
      <VoiceMessageInput
        chat={chat}
        conversationID="C2Cadministrator"
        enableVoiceMessage={true}
      />
    </Chat>
  );
}
```

### 进阶版（带回调）

```tsx
<VoiceMessageInput
  chat={chat}
  conversationID="C2Cuser123"
  enableVoiceMessage={true}
  maxDuration={120}          // 最长2分钟
  minDuration={1}            // 最短1秒
  onSendSuccess={(msg) => {
    console.log('发送成功', msg);
  }}
  onSendError={(error) => {
    console.error('发送失败', error);
    alert('发送失败，请重试');
  }}
/>
```

## 🎤 功能特性

### 录音功能
- ✅ 点击麦克风图标开始录音
- ✅ 实时显示录音时长
- ✅ 进度条动画
- ✅ 录音时长限制（可自定义）

### 播放预览
- ✅ 发送前可播放预览
- ✅ 暂停/继续播放
- ✅ 播放进度显示

### 消息管理
- ✅ 发送语音消息
- ✅ 接收语音消息
- ✅ 播放语音消息
- ✅ 撤回消息（可选）
- ✅ 语音转文字（可选）

## 🎨 界面预览

### 录音界面

```
┌─────────────────────────────┐
│  🎤  开始录音               │
│  [   取消   ]               │
└─────────────────────────────┘

点击后 ↓

┌─────────────────────────────┐
│  🔴 录音中...               │
│      00:05                  │
│  ▓▓▓▓▓░░░░░░░░░░░  (进度)  │
│  [  ⏹ 停止  ]              │
└─────────────────────────────┘

录音完成 ↓

┌─────────────────────────────┐
│  录音时长: 00:05            │
│  ▶️ 播放  ━━●━━━━  00:02/00:05│
│  [  📤 发送  ] [  ❌ 取消  ]│
└─────────────────────────────┘
```

### 消息显示

```
┌─────────────────────────────┐
│  👤 小明  2分钟前           │
│  ┌──────────────────────┐  │
│  │ ▶️ 🎤 00:05     ⋮   │  │
│  └──────────────────────┘  │
└─────────────────────────────┘
```

## ⚙️ 配置选项

### VoiceMessageInput 属性

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `chat` | object | 必填 | Chat 实例 |
| `conversationID` | string | 必填 | 会话ID（C2C/GROUP） |
| `enableVoiceMessage` | boolean | true | 是否启用语音 |
| `maxDuration` | number | 600 | 最长录音时长（秒） |
| `minDuration` | number | 1 | 最短录音时长（秒） |
| `onSendSuccess` | function | - | 发送成功回调 |
| `onSendError` | function | - | 发送失败回调 |

### 示例：自定义配置

```tsx
<VoiceMessageInput
  chat={chatInstance}
  conversationID="C2Cuser123"
  enableVoiceMessage={true}
  
  // 🎯 限制录音时长：最短3秒，最长1分钟
  minDuration={3}
  maxDuration={60}
  
  // 📊 监听发送状态
  onSendSuccess={(message) => {
    console.log('语音消息ID:', message.ID);
    // 可以在这里添加统计、通知等
  }}
  
  onSendError={(error) => {
    console.error('错误代码:', error.code);
    // 可以在这里做错误处理
    if (error.code === 10002) {
      alert('没有麦克风权限');
    }
  }}
/>
```

## 🔧 常见问题

### Q1: 点击麦克风没反应？

**检查浏览器权限**：
1. 浏览器会弹出麦克风权限请求
2. 点击"允许"
3. 如果被拒绝，去浏览器设置中手动开启

### Q2: 录音失败？

**可能原因**：
- ❌ 没有麦克风权限
- ❌ 麦克风被其他程序占用
- ❌ 浏览器不支持（需要 Chrome/Edge/Safari）

**解决方法**：
```tsx
onSendError={(error) => {
  if (error.name === 'NotAllowedError') {
    alert('请允许访问麦克风');
  } else if (error.name === 'NotFoundError') {
    alert('未检测到麦克风设备');
  }
}}
```

### Q3: 发送失败？

**检查配置**：
1. ✅ `config.ts` 中的 userSig 是否有效
2. ✅ conversationID 格式是否正确
3. ✅ 网络连接是否正常

### Q4: 如何禁用语音消息？

```tsx
<VoiceMessageInput
  enableVoiceMessage={false}  // 🔇 禁用语音
  // ... 其他配置
/>
```

## 🎯 下一步

### 添加语音转文字

```tsx
import { VoiceMessageItem } from './components/VoiceMessage';

<VoiceMessageItem
  message={voiceMessage}
  isOwn={false}
  chat={chat}
  onTranslate={async (msg) => {
    // 调用语音识别 API
    const text = await recognizeVoice(msg.payload.url);
    alert(`识别结果: ${text}`);
  }}
/>
```

### 添加消息撤回

```tsx
<VoiceMessageItem
  message={voiceMessage}
  isOwn={true}
  chat={chat}
  onRecall={async (msg) => {
    await chat.revokeMessage(msg);
    alert('消息已撤回');
  }}
/>
```

## 📚 更多资源

- 📖 [完整集成指南](./VOICE_MESSAGE_INTEGRATION.md)
- 🆚 [与 Sendbird 对比](./SENDBIRD_COMPARISON.md)
- 📝 [组件 API 文档](./web/src/components/VoiceMessage/)

## 🎉 完成！

恭喜！你已经成功集成了语音消息功能。

**测试清单**：
- [ ] 点击麦克风图标
- [ ] 录制一段语音（至少1秒）
- [ ] 播放预览
- [ ] 发送消息
- [ ] 接收并播放语音

---

💡 **提示**: 参考了 Sendbird 的优秀设计，完全适配腾讯云 IM！

