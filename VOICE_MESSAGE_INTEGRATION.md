# 🎤 语音消息完整集成方案

## 📊 现状分析

### 腾讯云 IM 支持情况

根据官方 Demo 的 CHANGELOG (v1.0.0):
```
✅ feat: Support voice message playback (支持语音消息播放)
```

**腾讯云 IM 已内置语音消息支持！** 但需要正确使用。

### Sendbird vs 腾讯云 IM

| 功能 | Sendbird | 腾讯云 IM | 本项目 |
|------|----------|-----------|--------|
| 语音录制 | ✅ 内置 | ✅ SDK 支持 | ✅ 已实现 |
| 语音播放 | ✅ 内置 | ✅ 内置 | ✅ 已实现 |
| 波形动画 | ✅ 内置 | ❌ 需自定义 | ✅ 已实现 |
| 消息撤回 | ✅ 支持 | ✅ SDK 支持 | ✅ 已实现 |
| 语音转文字 | ❌ 需第三方 | ❌ 需第三方 | ⏳ 待集成 |

## 🎯 集成方案

### 方案 1: 使用腾讯云 IM SDK 原生支持（推荐）

腾讯云 IM SDK 已支持语音消息，我们只需要正确调用即可。

#### 1.1 发送语音消息

```typescript
import TencentCloudChat from '@tencentcloud/chat';

// 创建语音消息
const createVoiceMessage = async (audioBlob: Blob, duration: number) => {
  const file = new File([audioBlob], 'voice.webm', { type: 'audio/webm' });
  
  const message = chat.createAudioMessage({
    to: conversationID,
    conversationType: TencentCloudChat.TYPES.CONV_C2C,
    payload: {
      file: file,
    },
  });
  
  return message;
};

// 发送语音消息
const sendVoiceMessage = async (message) => {
  try {
    const imResponse = await chat.sendMessage(message);
    console.log('语音消息发送成功', imResponse);
  } catch (error) {
    console.error('语音消息发送失败', error);
  }
};
```

#### 1.2 接收和播放语音消息

```typescript
// 监听消息
chat.on(TencentCloudChat.EVENT.MESSAGE_RECEIVED, (event) => {
  event.data.forEach((message) => {
    if (message.type === TencentCloudChat.TYPES.MSG_AUDIO) {
      console.log('收到语音消息:', message);
      
      // 获取语音信息
      const { url, second } = message.payload;
      
      // 播放语音
      const audio = new Audio(url);
      audio.play();
    }
  });
});
```

#### 1.3 撤回消息

```typescript
// 撤回消息
const recallMessage = async (message) => {
  try {
    const imResponse = await chat.revokeMessage(message);
    console.log('消息撤回成功', imResponse);
  } catch (error) {
    console.error('消息撤回失败', error);
  }
};
```

### 方案 2: 使用自定义组件 + SDK（已实现）

我已经为你创建了完整的自定义组件，结合了：
- ✅ Sendbird 的 UI/UX 设计理念
- ✅ 腾讯云 IM SDK 的实际实现
- ✅ 额外功能：波形动画、进度条、翻译等

## 📦 已创建的组件

### 1. VoiceRecorder（语音录制器）

**位置**: `web/src/components/VoiceMessage/VoiceRecorder.tsx`

**功能**:
- ✅ 录音（支持最长/最短时长限制）
- ✅ 实时录音时长显示
- ✅ 进度条动画
- ✅ 播放预览
- ✅ 暂停/继续
- ✅ 发送/取消

**使用示例**:

```typescript
import { VoiceRecorder } from './components/VoiceMessage';

<VoiceRecorder
  maxDuration={60}  // 最长60秒
  minDuration={1}   // 最短1秒
  onSend={(audioBlob, duration) => {
    // 发送语音消息
    sendVoiceMessage(audioBlob, duration);
  }}
  onCancel={() => {
    // 取消录音
    setShowRecorder(false);
  }}
/>
```

### 2. VoiceMessageItem（语音消息展示）

**位置**: `web/src/components/VoiceMessage/VoiceMessageItem.tsx`

**功能**:
- ✅ 播放/暂停语音
- ✅ 波形动画（播放时）
- ✅ 进度条显示
- ✅ 时长显示
- ✅ 撤回消息
- ✅ 语音转文字（预留接口）

**使用示例**:

```typescript
import { VoiceMessageItem } from './components/VoiceMessage';

<VoiceMessageItem
  message={voiceMessage}
  isOwn={message.from === currentUserID}
  chat={chatInstance}
  onRecall={(msg) => {
    // 撤回消息
    chat.revokeMessage(msg);
  }}
  onTranslate={(msg) => {
    // 调用语音转文字API
    translateVoice(msg);
  }}
/>
```

## 🔧 如何集成到你的项目

### 步骤 1: 在 MessageInput 中添加语音录制按钮

编辑 `web/src/App.tsx`:

```typescript
import { useState } from 'react';
import { VoiceRecorder } from './components/VoiceMessage';

function ChatApp() {
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);

  return (
    <Chat>
      <ChatHeader />
      <MessageList />
      
      {/* 消息输入区域 */}
      {!showVoiceRecorder ? (
        <div className="message-input-container">
          <button onClick={() => setShowVoiceRecorder(true)}>
            🎤 语音
          </button>
          <MessageInput />
        </div>
      ) : (
        <VoiceRecorder
          onSend={handleSendVoice}
          onCancel={() => setShowVoiceRecorder(false)}
        />
      )}
    </Chat>
  );
}
```

### 步骤 2: 实现发送语音消息

```typescript
const handleSendVoice = async (audioBlob: Blob, duration: number) => {
  try {
    // 1. 转换为文件对象
    const file = new File([audioBlob], 'voice.webm', { 
      type: 'audio/webm' 
    });
    
    // 2. 创建语音消息
    const message = chat.createAudioMessage({
      to: currentConversationID,
      conversationType: TencentCloudChat.TYPES.CONV_C2C,
      payload: { file },
    });
    
    // 3. 发送消息
    const imResponse = await chat.sendMessage(message);
    console.log('语音发送成功', imResponse);
    
    // 4. 关闭录音器
    setShowVoiceRecorder(false);
    
  } catch (error) {
    console.error('语音发送失败', error);
    alert('发送失败，请重试');
  }
};
```

### 步骤 3: 在 MessageList 中显示语音消息

```typescript
import { VoiceMessageItem } from './components/VoiceMessage';

// 在 MessageList 中
{messages.map((message) => {
  // 如果是语音消息
  if (message.type === TencentCloudChat.TYPES.MSG_AUDIO) {
    return (
      <VoiceMessageItem
        key={message.ID}
        message={message}
        isOwn={message.from === currentUserID}
        chat={chat}
      />
    );
  }
  
  // 其他类型消息...
  return <MessageItem key={message.ID} message={message} />;
})}
```

## 🌐 语音转文字集成

### 推荐的 ASR（语音识别）服务

#### 1. 腾讯云 ASR

```typescript
// 安装 SDK
npm install tencentcloud-sdk-nodejs --save

// 使用示例
import * as tencentcloud from "tencentcloud-sdk-nodejs";

const AsrClient = tencentcloud.asr.v20190614.Client;

const client = new AsrClient({
  credential: {
    secretId: "your-secret-id",
    secretKey: "your-secret-key",
  },
  region: "ap-guangzhou",
});

// 语音识别
const recognizeAudio = async (audioUrl: string) => {
  const params = {
    EngineType: "16k_zh",
    ChannelNum: 1,
    ResTextFormat: 0,
    SourceType: 0,
    Url: audioUrl,
  };
  
  const result = await client.SentenceRecognition(params);
  return result.Result; // 识别的文字
};
```

#### 2. 浏览器 Web Speech API（免费）

```typescript
// 使用浏览器内置的语音识别
const recognizeSpeech = (audioBlob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'zh-CN';
    recognition.continuous = false;
    
    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      resolve(text);
    };
    
    recognition.onerror = (event: any) => {
      reject(event.error);
    };
    
    // 播放音频并识别
    const audio = new Audio(URL.createObjectURL(audioBlob));
    audio.play();
    recognition.start();
  });
};
```

## 📱 完整示例代码

创建一个完整的集成示例：

```typescript
// VoiceChatExample.tsx
import React, { useState } from 'react';
import TencentCloudChat from '@tencentcloud/chat';
import { VoiceRecorder, VoiceMessageItem } from './components/VoiceMessage';

export const VoiceChatExample = () => {
  const [showRecorder, setShowRecorder] = useState(false);
  const [messages, setMessages] = useState([]);
  
  // 发送语音
  const handleSendVoice = async (audioBlob, duration) => {
    const file = new File([audioBlob], 'voice.webm', { type: 'audio/webm' });
    
    const message = chat.createAudioMessage({
      to: 'user2',
      conversationType: TencentCloudChat.TYPES.CONV_C2C,
      payload: { file },
    });
    
    await chat.sendMessage(message);
    setShowRecorder(false);
  };
  
  // 撤回消息
  const handleRecall = async (message) => {
    await chat.revokeMessage(message);
    // 更新消息列表
  };
  
  // 语音转文字
  const handleTranslate = async (message) => {
    const text = await recognizeAudio(message.payload.url);
    alert(`识别结果: ${text}`);
  };
  
  return (
    <div className="voice-chat">
      {/* 消息列表 */}
      <div className="message-list">
        {messages.map(msg => (
          <VoiceMessageItem
            key={msg.ID}
            message={msg}
            isOwn={msg.from === currentUserID}
            chat={chat}
            onRecall={handleRecall}
            onTranslate={handleTranslate}
          />
        ))}
      </div>
      
      {/* 输入区域 */}
      <div className="message-input">
        {!showRecorder ? (
          <button onClick={() => setShowRecorder(true)}>
            🎤 录音
          </button>
        ) : (
          <VoiceRecorder
            onSend={handleSendVoice}
            onCancel={() => setShowRecorder(false)}
          />
        )}
      </div>
    </div>
  );
};
```

## 🎨 UI 对比

### Sendbird 风格（参考）
- 简洁的录音界面
- 录音时显示动画
- 可预览播放
- 发送前可取消

### 我们的实现（已完成）
- ✅ 录音按钮 + 动画
- ✅ 实时时长显示
- ✅ 播放预览
- ✅ 波形动画
- ✅ 进度条
- ✅ 发送/取消
- ✅ 消息撤回
- ✅ 语音转文字（预留）

## 📖 下一步

1. ✅ **组件已创建** - VoiceRecorder 和 VoiceMessageItem
2. ⬜ **集成到 Chat** - 将组件集成到主聊天界面
3. ⬜ **测试语音消息** - 发送和接收测试
4. ⬜ **接入 ASR** - 实现语音转文字
5. ⬜ **优化 UI** - 根据实际使用调整

## 🔗 参考文档

- [腾讯云 IM SDK - 语音消息](https://cloud.tencent.com/document/product/269/75333)
- [Sendbird 语音消息](https://sendbird.com/docs/chat/uikit/v3/react/features/voice-message)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

---

**总结**: 腾讯云 IM SDK 本身就支持语音消息！我们的自定义组件提供了更好的 UI/UX，结合 SDK 的能力，可以实现完整的语音消息功能。🎤

