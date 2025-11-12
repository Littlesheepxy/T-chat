/**
 * 应用页面组件
 * 包含会话列表、聊天页面、聊天设置页面
 */

import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { ConversationList, Chat, ChatSetting } from '@tencentcloud/chat-uikit-react-native';

/**
 * 会话列表页面
 */
export const ConversationListScreen = () => {
  const navigation = useNavigation<any>();

  // 点击会话时跳转到聊天页面
  const onPressConversation = () => {
    navigation.navigate('Chat');
  };

  return (
    <ConversationList onPressConversation={onPressConversation} />
  );
};

/**
 * 聊天页面
 */
export const ChatScreen = () => {
  const navigation = useNavigation<any>();

  // 返回到会话列表
  const navigateBack = () => {
    navigation.goBack();
  };

  // 跳转到聊天设置页面
  const navigateToChatSetting = () => {
    navigation.navigate('ChatSetting');
  };

  return (
    <Chat
      navigateBack={navigateBack}
      navigateToChatSetting={navigateToChatSetting}
    />
  );
};

/**
 * 聊天设置页面
 */
export const ChatSettingScreen = () => {
  const navigation = useNavigation<any>();

  // 点击头部返回按钮时返回聊天页面
  const navigateBack = () => {
    navigation.goBack();
  };

  // 点击发送消息按钮时返回聊天页面
  const navigateToChat = () => {
    navigation.goBack();
  };

  // 解散群组或退出群组时返回会话列表
  const navigateToConversationList = () => {
    navigation.navigate('ConversationList');
  };

  return (
    <ChatSetting
      navigateBack={navigateBack}
      navigateToChat={navigateToChat}
      navigateToConversationList={navigateToConversationList}
    />
  );
};

