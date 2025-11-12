/**
 * 语音消息组件导出
 * 参考 Sendbird UIKit 设计，适配腾讯云 IM SDK
 */

// 录音器组件
export { VoiceRecorder } from './VoiceRecorder';
export type { VoiceRecorderProps } from './VoiceRecorder';

// 消息展示组件
export { VoiceMessageItem } from './VoiceMessageItem';
export type { VoiceMessageItemProps } from './VoiceMessageItem';

// 输入组件（类似 Sendbird 的 VoiceMessageInput）
export { VoiceMessageInput } from './VoiceMessageInput';
export type { VoiceMessageInputProps } from './VoiceMessageInput';

// 集成输入组件（推荐使用 - 类似微信交互）
export { MessageInputWithVoice } from './MessageInputWithVoice';
export type { MessageInputWithVoiceProps } from './MessageInputWithVoice';

