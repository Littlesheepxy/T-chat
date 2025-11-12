/**
 * 语音录制组件
 * 支持录音、播放预览、发送
 */

import React, { useState, useRef, useEffect } from 'react';
import './VoiceRecorder.css';

export interface VoiceRecorderProps {
  onSend: (audioBlob: Blob, duration: number) => void;
  onCancel: () => void;
  maxDuration?: number; // 最大录音时长（秒），默认60秒
  minDuration?: number; // 最小录音时长（秒），默认1秒
}

type RecordingState = 'IDLE' | 'RECORDING' | 'RECORDED' | 'PLAYING';

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  onSend,
  onCancel,
  maxDuration = 60,
  minDuration = 1,
}) => {
  const [state, setState] = useState<RecordingState>('IDLE');
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string>('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 清理资源
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  // 开始录音
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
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
        setState('RECORDED');
        
        // 停止所有音频轨道
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setState('RECORDING');
      setDuration(0);
      setError('');

      // 计时器
      timerRef.current = setInterval(() => {
        setDuration(prev => {
          const newDuration = prev + 0.1;
          if (newDuration >= maxDuration) {
            stopRecording();
          }
          return newDuration;
        });
      }, 100);

    } catch (err) {
      console.error('录音失败:', err);
      setError('无法访问麦克风，请检查权限设置');
    }
  };

  // 停止录音
  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  // 播放录音
  const playAudio = () => {
    if (!audioBlob) return;

    const audio = new Audio(URL.createObjectURL(audioBlob));
    audioRef.current = audio;

    audio.onplay = () => setState('PLAYING');
    audio.onpause = () => setState('RECORDED');
    audio.onended = () => {
      setState('RECORDED');
      setCurrentTime(0);
    };

    audio.ontimeupdate = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.play();
  };

  // 暂停播放
  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  // 发送录音
  const handleSend = () => {
    if (!audioBlob) return;
    
    if (duration < minDuration) {
      setError(`录音时长至少 ${minDuration} 秒`);
      return;
    }

    onSend(audioBlob, duration);
  };

  // 取消录音
  const handleCancel = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      stopRecording();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    onCancel();
  };

  // 格式化时间
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="voice-recorder">
      {error && (
        <div className="voice-recorder-error">
          ⚠️ {error}
        </div>
      )}

      {/* 录音状态 */}
      {state === 'IDLE' && (
        <div className="voice-recorder-idle">
          <button 
            className="voice-recorder-btn record-btn"
            onClick={startRecording}
          >
            🎤 开始录音
          </button>
          <button 
            className="voice-recorder-btn cancel-btn"
            onClick={handleCancel}
          >
            取消
          </button>
        </div>
      )}

      {/* 录音中 */}
      {state === 'RECORDING' && (
        <div className="voice-recorder-recording">
          <div className="recording-indicator">
            <span className="recording-dot"></span>
            <span>录音中...</span>
          </div>
          <div className="recording-time">{formatTime(duration)}</div>
          <div className="recording-progress">
            <div 
              className="recording-progress-bar"
              style={{ width: `${(duration / maxDuration) * 100}%` }}
            ></div>
          </div>
          <button 
            className="voice-recorder-btn stop-btn"
            onClick={stopRecording}
          >
            ⏹ 停止
          </button>
        </div>
      )}

      {/* 录音完成 */}
      {(state === 'RECORDED' || state === 'PLAYING') && (
        <div className="voice-recorder-recorded">
          <div className="recorded-info">
            <span>录音时长: {formatTime(duration)}</span>
          </div>
          
          <div className="recorded-playback">
            <button 
              className="voice-recorder-btn play-btn"
              onClick={state === 'PLAYING' ? pauseAudio : playAudio}
            >
              {state === 'PLAYING' ? '⏸ 暂停' : '▶️ 播放'}
            </button>
            <div className="playback-progress">
              <div 
                className="playback-progress-bar"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
            <span className="playback-time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="recorded-actions">
            <button 
              className="voice-recorder-btn send-btn"
              onClick={handleSend}
            >
              📤 发送
            </button>
            <button 
              className="voice-recorder-btn cancel-btn"
              onClick={handleCancel}
            >
              ❌ 取消
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;

