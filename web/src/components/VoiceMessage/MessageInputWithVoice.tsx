/**
 * 集成语音消息的输入组件
 * 类似微信：语音按钮在输入框左边，点击后切换到录音模式
 */

import React, { useState, useRef } from 'react';
import { MessageInput } from '@tencentcloud/chat-uikit-react';
import TencentCloudChat from '@tencentcloud/chat';
import './MessageInputWithVoice.css';

export interface MessageInputWithVoiceProps {
  chat: any;
  conversationID: string;
  enableVoiceMessage?: boolean;
  maxDuration?: number;
  minDuration?: number;
  onSendSuccess?: (message: any) => void;
  onSendError?: (error: any) => void;
}

export const MessageInputWithVoice: React.FC<MessageInputWithVoiceProps> = ({
  chat,
  conversationID,
  enableVoiceMessage = true,
  maxDuration = 600,
  minDuration = 1,
  onSendSuccess,
  onSendError,
}) => {
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioDuration, setAudioDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // 切换到语音模式
  const toggleVoiceMode = () => {
    setIsVoiceMode(!isVoiceMode);
    if (!isVoiceMode) {
      // 切换到语音模式，重置状态
      resetRecording();
    }
  };

  // 重置录音状态
  const resetRecording = () => {
    setIsRecording(false);
    setRecordingTime(0);
    setAudioBlob(null);
    setAudioDuration(0);
    setIsPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  // 开始/停止录音
  const toggleRecording = async () => {
    if (isRecording) {
      // 停止录音
      stopRecording();
    } else {
      // 开始录音
      await startRecording();
    }
  };

  // 开始录音
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioDuration(recordingTime);
        
        // 停止音频轨道
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // 计时器
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          const newTime = prev + 0.1;
          if (newTime >= maxDuration) {
            stopRecording();
          }
          return newTime;
        });
      }, 100);

    } catch (err) {
      console.error('录音失败:', err);
      alert('无法访问麦克风，请检查权限设置');
    }
  };

  // 停止录音
  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  // 播放/暂停预览
  const togglePlayback = () => {
    if (!audioBlob) return;

    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      if (!audioRef.current) {
        const audio = new Audio(URL.createObjectURL(audioBlob));
        audioRef.current = audio;
        audio.onended = () => setIsPlaying(false);
      }
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // 发送语音消息
  const handleSend = async () => {
    if (!audioBlob || audioDuration < minDuration) {
      alert(`录音时长至少 ${minDuration} 秒`);
      return;
    }

    setIsSending(true);

    try {
      const file = new File([audioBlob], `voice_${Date.now()}.webm`, {
        type: 'audio/webm',
      });

      const message = chat.createAudioMessage({
        to: conversationID.replace('C2C', '').replace('GROUP', ''),
        conversationType: conversationID.startsWith('C2C')
          ? TencentCloudChat.TYPES.CONV_C2C
          : TencentCloudChat.TYPES.CONV_GROUP,
        payload: { file },
      });

      const imResponse = await chat.sendMessage(message);
      console.log('语音消息发送成功:', imResponse);

      if (onSendSuccess) {
        onSendSuccess(imResponse.data.message);
      }

      // 重置并返回文本模式
      resetRecording();
      setIsVoiceMode(false);

    } catch (error) {
      console.error('语音消息发送失败:', error);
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
  const handleCancel = () => {
    resetRecording();
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="message-input-with-voice">
      <div className="input-container">
        {/* 左侧：语音/键盘切换按钮 */}
        {enableVoiceMessage && (
          <button
            className={`mode-toggle-btn ${isVoiceMode ? 'active' : ''}`}
            onClick={toggleVoiceMode}
            title={isVoiceMode ? '切换到键盘' : '切换到语音'}
          >
            {isVoiceMode ? '⌨️' : '🎤'}
          </button>
        )}

        {/* 中间：输入区域 */}
        <div className="input-area">
          {!isVoiceMode ? (
            // 文本输入模式 - 简单的文本输入框
            <div className="text-input-wrapper">
              <input
                type="text"
                className="text-input"
                placeholder="输入消息..."
              />
              <button className="send-text-btn">发送</button>
            </div>
          ) : (
            // 语音录制模式
            <div className="voice-input-area">
              {!audioBlob ? (
                // 录音中或准备录音
                <div className="recording-container">
                  <button
                    className={`record-btn ${isRecording ? 'recording' : ''}`}
                    onClick={toggleRecording}
                    disabled={isSending}
                  >
                    {isRecording ? (
                      <>
                        <span className="recording-dot"></span>
                        <span>录音中... {formatTime(recordingTime)}</span>
                      </>
                    ) : (
                      <>
                        <span className="mic-icon">🎤</span>
                        <span>按住开始录音</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                // 录音完成，显示预览和操作按钮
                <div className="voice-preview">
                  <div className="preview-info">
                    <button
                      className="play-btn"
                      onClick={togglePlayback}
                    >
                      {isPlaying ? '⏸' : '▶️'}
                    </button>
                    <span className="duration">{formatTime(audioDuration)}</span>
                  </div>

                  <div className="preview-actions">
                    <button
                      className="cancel-btn"
                      onClick={handleCancel}
                      disabled={isSending}
                    >
                      ❌ 取消
                    </button>
                    <button
                      className="send-btn"
                      onClick={handleSend}
                      disabled={isSending}
                    >
                      {isSending ? '发送中...' : '📤 发送'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageInputWithVoice;

