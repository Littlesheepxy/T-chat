import React from 'react';
import {
  Chat,
  ChatHeader,
  MessageList,
  MessageInput,
  ConversationList,
  useLoginState,
  LoginStatus,
} from '@tencentcloud/chat-uikit-react';
import { IM_CONFIG } from '../config';
import './App.css';

// ✨ 启用语音消息功能（类似 Sendbird 的配置方式）
const uikitOptions = {
  chat: {
    enableVoiceMessage: true, // 🎤 启用语音消息
  },
};

export function App() {
  const { status } = useLoginState({
    SDKAppID: IM_CONFIG.SDKAppID,
    userID: IM_CONFIG.userID,
    userSig: IM_CONFIG.userSig,
  });

  if (status === LoginStatus.LOADING) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div className="loading-text">登录中...</div>
      </div>
    );
  }

  if (status === LoginStatus.ERROR) {
    return (
      <div className="error-container">
        <div className="error-icon">⚠️</div>
        <div className="error-text">
          登录失败，请检查配置
          <br />
          <small>查看控制台获取详细错误信息</small>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* 会话列表 */}
      <div className="conversation-list-container">
        <ConversationList />
      </div>

      {/* 聊天窗口 */}
      <div className="chat-container">
        <Chat>
          <ChatHeader />
          <MessageList />
          
          {/* 🎤 支持语音消息的输入框 */}
          <MessageInput 
            enableVoiceMessage={uikitOptions.chat.enableVoiceMessage}
          />
        </Chat>
      </div>
    </div>
  );
}

export default App;
