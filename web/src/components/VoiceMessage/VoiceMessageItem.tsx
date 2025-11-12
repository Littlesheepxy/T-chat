/**
 * 语音消息展示组件
 * 支持播放、暂停、进度条、撤回、翻译
 */

import React, { useState, useRef, useEffect } from 'react';
import TencentCloudChat, { Message } from '@tencentcloud/chat';
import './VoiceMessageItem.css';

export interface VoiceMessageItemProps {
  message: Message;
  isOwn: boolean;
  chat: any; // TencentCloudChat instance
  onRecall?: (message: Message) => void;
  onTranslate?: (message: Message) => void;
}

export const VoiceMessageItem: React.FC<VoiceMessageItemProps> = ({
  message,
  isOwn,
  chat,
  onRecall,
  onTranslate,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [translation, setTranslation] = useState<string>('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 获取音频信息
  useEffect(() => {
    if (message.type === TencentCloudChat.TYPES.MSG_AUDIO) {
      const payload = message.payload;
      setDuration(payload.second || 0);
    }
  }, [message]);

  // 播放音频
  const handlePlay = async () => {
    try {
      if (!audioRef.current) {
        const payload = message.payload;
        const audio = new Audio(payload.url);
        audioRef.current = audio;

        audio.onplay = () => setIsPlaying(true);
        audio.onpause = () => setIsPlaying(false);
        audio.onended = () => {
          setIsPlaying(false);
          setCurrentTime(0);
        };
        audio.ontimeupdate = () => {
          setCurrentTime(audio.currentTime);
        };
      }

      if (isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
    } catch (error) {
      console.error('播放失败:', error);
    }
  };

  // 撤回消息
  const handleRecall = async () => {
    if (onRecall) {
      onRecall(message);
    } else {
      try {
        await chat.revokeMessage(message);
        setShowMenu(false);
      } catch (error) {
        console.error('撤回失败:', error);
      }
    }
  };

  // 翻译（模拟实现 - 实际需要接入翻译API）
  const handleTranslate = async () => {
    if (translation) {
      setTranslation('');
      return;
    }

    setIsTranslating(true);
    setShowMenu(false);

    try {
      if (onTranslate) {
        onTranslate(message);
      } else {
        // 模拟翻译 - 实际应该调用真实的语音识别和翻译API
        await new Promise(resolve => setTimeout(resolve, 2000));
        setTranslation('[语音转文字] 这是一条语音消息的翻译文本示例');
      }
    } catch (error) {
      console.error('翻译失败:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // 格式化日期
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}小时前`;

    return date.toLocaleDateString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`voice-message-item ${isOwn ? 'own' : 'other'}`}>
      <div className="voice-message-avatar">
        {isOwn ? '我' : message.from}
      </div>

      <div className="voice-message-content-wrapper">
        <div className="voice-message-sender">
          <span>{isOwn ? '我' : message.from}</span>
          <span className="voice-message-time">
            {formatDate(message.time)}
          </span>
        </div>

        <div className="voice-message-bubble">
          {/* 播放按钮 */}
          <button 
            className="voice-play-btn"
            onClick={handlePlay}
          >
            {isPlaying ? '⏸' : '▶️'}
          </button>

          {/* 波形动画 */}
          <div className="voice-waveform">
            {isPlaying && (
              <div className="voice-waveform-animated">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
            {!isPlaying && (
              <div className="voice-waveform-static">
                <div className="voice-icon">🎤</div>
              </div>
            )}
          </div>

          {/* 时长 */}
          <div className="voice-duration">
            {isPlaying ? formatTime(currentTime) : formatTime(duration)}
          </div>

          {/* 进度条 */}
          {isPlaying && (
            <div className="voice-progress">
              <div 
                className="voice-progress-bar"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
          )}

          {/* 更多操作按钮 */}
          <button 
            className="voice-menu-btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            ⋮
          </button>

          {/* 操作菜单 */}
          {showMenu && (
            <div className="voice-menu">
              {isOwn && (
                <button onClick={handleRecall}>
                  🗑️ 撤回
                </button>
              )}
              <button onClick={handleTranslate}>
                🌐 {translation ? '隐藏翻译' : '翻译'}
              </button>
              <button onClick={() => setShowMenu(false)}>
                ❌ 取消
              </button>
            </div>
          )}
        </div>

        {/* 翻译结果 */}
        {isTranslating && (
          <div className="voice-translation loading">
            正在识别语音...
          </div>
        )}
        {translation && (
          <div className="voice-translation">
            <div className="translation-icon">📝</div>
            <div className="translation-text">{translation}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceMessageItem;

