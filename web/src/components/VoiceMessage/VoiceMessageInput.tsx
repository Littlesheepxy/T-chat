/**
 * 语音消息输入组件（类似 Sendbird 的 VoiceMessageInput）
 * 集成到 MessageInput 中，提供语音录制功能
 */

import React, { useState } from 'react';
import { MessageInput } from '@tencentcloud/chat-uikit-react';
import { VoiceRecorder } from './VoiceRecorder';
import TencentCloudChat from '@tencentcloud/chat';
import './VoiceMessageInput.css';

export interface VoiceMessageInputProps {
  // 聊天实例
  chat: any;
  // 当前会话ID
  conversationID: string;
  // 是否启用语音消息（类似 Sendbird 的 enableVoiceMessage）
  enableVoiceMessage?: boolean;
  // 最大录音时长（秒）
  maxDuration?: number;
  // 最小录音时长（秒）
  minDuration?: number;
  // 自定义发送成功回调
  onSendSuccess?: (message: any) => void;
  // 自定义发送失败回调
  onSendError?: (error: any) => void;
}

/**
 * 语音消息输入组件
 * 
 * 使用方式（类似 Sendbird）:
 * ```tsx
 * <VoiceMessageInput
 *   chat={chatInstance}
 *   conversationID="C2Cuser123"
 *   enableVoiceMessage={true}
 * />
 * ```
 */
export const VoiceMessageInput: React.FC<VoiceMessageInputProps> = ({
  chat,
  conversationID,
  enableVoiceMessage = true,
  maxDuration = 600, // 默认10分钟（600秒）
  minDuration = 1,   // 默认1秒
  onSendSuccess,
  onSendError,
}) => {
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // 发送语音消息
  const handleSendVoice = async (audioBlob: Blob, duration: number) => {
    setIsSending(true);

    try {
      // 1. 转换为文件对象
      const file = new File([audioBlob], `voice_${Date.now()}.webm`, {
        type: 'audio/webm',
      });

      // 2. 创建语音消息
      const message = chat.createAudioMessage({
        to: conversationID.replace('C2C', '').replace('GROUP', ''),
        conversationType: conversationID.startsWith('C2C')
          ? TencentCloudChat.TYPES.CONV_C2C
          : TencentCloudChat.TYPES.CONV_GROUP,
        payload: {
          file: file,
        },
      });

      // 3. 发送消息
      const imResponse = await chat.sendMessage(message);
      console.log('语音消息发送成功:', imResponse);

      // 4. 成功回调
      if (onSendSuccess) {
        onSendSuccess(imResponse.data.message);
      }

      // 5. 关闭录音器
      setShowVoiceRecorder(false);
    } catch (error) {
      console.error('语音消息发送失败:', error);

      // 失败回调
      if (onSendError) {
        onSendError(error);
      } else {
        alert('发送失败，请重试');
      }
    } finally {
      setIsSending(false);
    }
  };

  // 取消录音
  const handleCancelVoice = () => {
    setShowVoiceRecorder(false);
  };

  return (
    <div className="voice-message-input">
      {!showVoiceRecorder ? (
        <div className="message-input-container">
          {/* 语音消息按钮（类似 Sendbird 的语音图标） */}
          {enableVoiceMessage && (
            <button
              className="voice-message-btn"
              onClick={() => setShowVoiceRecorder(true)}
              title="发送语音消息"
            >
              🎤
            </button>
          )}

          {/* 原始的文本消息输入框 */}
          <MessageInput />
        </div>
      ) : (
        // 语音录制界面
        <div className="voice-recorder-container">
          {isSending ? (
            <div className="voice-sending">
              <div className="spinner"></div>
              <span>发送中...</span>
            </div>
          ) : (
            <VoiceRecorder
              maxDuration={maxDuration}
              minDuration={minDuration}
              onSend={handleSendVoice}
              onCancel={handleCancelVoice}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default VoiceMessageInput;

