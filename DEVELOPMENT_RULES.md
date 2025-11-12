# 开发规范文档 (Development Rules)

## 📋 项目概述

基于 Next.js 14 和 shadcn/ui 构建的腾讯云 IM 聊天应用

---

## 🎨 UI 框架和组件规范

### 核心框架
- **Next.js 14** - App Router
- **React 18+** - 客户端组件为主
- **TypeScript** - 强类型，必须定义接口
- **Tailwind CSS** - 样式优先使用 Tailwind 工具类

### UI 组件库
- **shadcn/ui** - 主要 UI 组件库
  - 优先使用 shadcn/ui 组件
  - 组件路径：`@/components/ui/*`
  - 已安装组件：Avatar, Badge, Button, ScrollArea, Select, Textarea, Tabs

### 图标库
- **Lucide React** - 统一使用
  - 导入方式：`import { IconName } from "lucide-react"`
  - 大小：默认 20px，可根据场景调整

---

## 🏗️ 项目结构

```
nextjs-app/
├── app/                      # Next.js App Router
│   ├── page.tsx             # 主页面
│   ├── layout.tsx           # 根布局
│   └── globals.css          # 全局样式
├── components/              # 自定义组件
│   ├── ui/                  # shadcn/ui 组件（自动生成）
│   ├── Tab.tsx              # 业务组件
│   ├── ConversationList.tsx
│   └── ...
├── hooks/                   # 自定义 Hooks
│   └── useTencentIM.ts     # IM SDK Hook
├── lib/                     # 工具函数和配置
│   ├── utils.ts            # 工具函数（cn 等）
│   └── im-config.ts        # IM 配置
└── types/                   # 类型定义（待创建）
```

---

## 📝 代码规范

### 1. 组件规范

#### 文件命名
- **React 组件**：PascalCase，如 `ConversationList.tsx`
- **Hooks**：camelCase，以 use 开头，如 `useTencentIM.ts`
- **工具函数**：camelCase，如 `utils.ts`
- **类型定义**：PascalCase，如 `types.ts`

#### 组件结构
```typescript
"use client"; // 客户端组件必须声明

import React from 'react';
import { ComponentProps } from '@/components/ui/component';

// 1. 类型定义
interface MyComponentProps {
  title: string;
  onAction: (id: string) => void;
  children?: React.ReactNode;
}

// 2. 组件实现
export const MyComponent: React.FC<MyComponentProps> = ({ 
  title, 
  onAction,
  children 
}) => {
  // 3. 状态和逻辑
  const [state, setState] = useState<string>('');

  // 4. 事件处理
  const handleClick = () => {
    onAction(state);
  };

  // 5. 渲染
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
};

// 6. 默认导出
export default MyComponent;
```

### 2. TypeScript 规范

#### 必须定义类型
```typescript
// ✅ 好的做法
interface Message {
  id: string;
  content: string;
  timestamp: number;
  isOwn: boolean;
}

// ❌ 避免
const message: any = {...}; // 不使用 any
```

#### Props 接口命名
```typescript
// ✅ 组件名 + Props
interface ConversationListProps {
  conversations: Conversation[];
  onSelect: (id: string) => void;
}
```

#### 回调函数类型
```typescript
// ✅ 明确参数和返回值
onSendMessage: (content: string) => void;
onError: (error: Error) => Promise<void>;
```

### 3. 样式规范

#### Tailwind CSS 优先
```tsx
// ✅ 使用 Tailwind 工具类
<div className="flex items-center gap-4 p-4 bg-white rounded-lg">

// ⚠️ 特殊情况才用内联样式
<div style={{ transform: 'translateX(-50%)' }}>
```

#### 条件样式
```tsx
// ✅ 使用模板字符串和三元运算符
<div className={`
  base-class
  ${isActive ? 'bg-blue-50' : 'bg-white'}
  ${isDisabled && 'opacity-50 cursor-not-allowed'}
`}>
```

#### 响应式设计
```tsx
// ✅ 移动优先
<div className="w-full md:w-1/2 lg:w-1/3">
```

### 4. 状态管理规范

#### 本地状态
```typescript
// ✅ useState for 组件内状态
const [activeTab, setActiveTab] = useState<string>('chats');
```

#### 全局状态
```typescript
// ✅ 使用 Context 或自定义 Hook
const { loginStatus, conversationList } = useTencentIM();
```

#### 避免 Prop Drilling
```typescript
// ✅ 超过 3 层使用 Context
// ❌ 不要无限传递 props
```

---

## 🔌 腾讯云 IM SDK 集成规范

### SDK 使用原则
1. **统一 Hook 封装**：所有 IM 操作通过 `useTencentIM` Hook
2. **错误处理**：所有异步操作必须 try-catch
3. **日志输出**：使用 emoji 区分日志类型
   - ✅ 成功：`console.log('✅ 操作成功')`
   - ❌ 错误：`console.error('❌ 操作失败')`
   - 📨 消息：`console.log('📨 收到新消息')`
   - 📋 会话：`console.log('📋 会话列表更新')`

### 消息类型处理

#### 文本消息
```typescript
const message = tim.createTextMessage({
  to: conversationID,
  conversationType: TencentCloudChat.TYPES.CONV_C2C,
  payload: { text: content },
});
```

#### 图片消息
```typescript
const message = tim.createImageMessage({
  to: conversationID,
  conversationType: TencentCloudChat.TYPES.CONV_C2C,
  payload: { file: imageFile },
});
```

#### 文件消息
```typescript
const message = tim.createFileMessage({
  to: conversationID,
  conversationType: TencentCloudChat.TYPES.CONV_C2C,
  payload: { file: fileObject },
});
```

---

## 🎯 功能开发原则

### 1. 渐进式开发
- **先 UI 后功能**：先实现可视化 UI，再集成真实数据
- **模块化开发**：每个功能独立组件，可单独测试
- **向后兼容**：新功能不破坏现有功能

### 2. 双模式支持
```typescript
// ✅ 支持模拟模式和真实 IM 模式
const [useRealIM, setUseRealIM] = useState(false);

if (useRealIM) {
  // 真实 IM 逻辑
  await sendTextMessage(content, conversationID);
} else {
  // 模拟数据逻辑
  setMessages([...messages, mockMessage]);
}
```

### 3. 用户体验优先
- **加载状态**：所有异步操作显示加载状态
- **错误提示**：友好的错误信息，不暴露技术细节
- **即时反馈**：操作后立即更新 UI（乐观更新）

### 4. 性能优化
- **懒加载**：大型组件使用 `dynamic` 导入
- **防抖节流**：频繁操作使用 debounce/throttle
- **虚拟滚动**：长列表使用 ScrollArea
- **图片优化**：使用 Next.js Image 组件

---

## 📦 新功能开发流程

### 第一步：规划设计
1. 确定功能需求和 UI 设计
2. 定义数据结构和接口
3. 评估依赖组件和 API

### 第二步：创建组件
```typescript
// 1. 创建组件文件
components/EmojiPicker.tsx

// 2. 定义类型
interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
}

// 3. 实现 UI（使用 shadcn/ui）
// 4. 添加交互逻辑
```

### 第三步：集成功能
```typescript
// 1. 在 useTencentIM Hook 中添加方法
const sendEmojiMessage = async (emoji: string) => {...}

// 2. 在主页面使用
const { sendEmojiMessage } = useTencentIM();

// 3. 连接组件
<EmojiPicker onSelect={sendEmojiMessage} />
```

### 第四步：测试
1. **模拟模式测试**：验证 UI 和交互
2. **真实 IM 测试**：验证消息收发
3. **边界情况**：网络断开、大文件等

---

## 🎨 表情/图片/文件功能规范

### 表情功能
- **选择器**：使用 Popover 弹出
- **常用表情**：Unicode emoji（😊❤️👍）
- **自定义表情**：支持图片表情包（后续）
- **显示**：直接渲染 Unicode，自定义表情用 Image

### 图片功能
- **上传**：
  - 支持点击上传和拖拽上传
  - 图片预览缩略图
  - 支持 jpg, png, gif, webp
  - 大小限制：10MB
- **显示**：
  - 缩略图展示（最大宽度 200px）
  - 点击查看大图（使用 Dialog）
  - 加载状态和错误处理

### 文件功能
- **上传**：
  - 支持点击选择文件
  - 显示文件名、大小、类型
  - 上传进度条
  - 大小限制：20MB
- **显示**：
  - 文件图标 + 文件名 + 大小
  - 下载按钮
  - 支持常见文件类型

---

## 🔒 安全规范

### 1. 用户输入验证
```typescript
// ✅ 验证消息内容
if (!content || !content.trim()) {
  return; // 不发送空消息
}

// ✅ 文件类型验证
const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
if (!allowedTypes.includes(file.type)) {
  showError('不支持的文件类型');
  return;
}
```

### 2. 敏感信息
```typescript
// ❌ 不要在前端硬编码敏感信息
// ✅ 使用配置文件，标注需要替换
userSig: 'YOUR_USER_SIG_HERE', // ← 请在控制台生成
```

### 3. XSS 防护
```typescript
// ✅ React 自动转义，但注意 dangerouslySetInnerHTML
// ❌ 不直接渲染用户 HTML
```

---

## 📱 响应式设计规范

### 断点
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### 适配策略
```typescript
// ✅ 主容器响应式
<div className="
  w-full           // Mobile: 100%
  md:w-[60%]       // Tablet: 60%
  lg:w-[80%]       // Desktop: 80%
">
```

---

## 🐛 调试和日志规范

### 日志级别
```typescript
// 开发环境：详细日志
console.log('🔧 [Dev]', data);

// 生产环境：关键信息
console.log('✅ 操作成功');
console.error('❌ 错误', error);
```

### 错误处理
```typescript
try {
  await sendMessage();
} catch (error) {
  console.error('❌ 发送失败', error);
  // 用户友好的错误提示
  showToast('消息发送失败，请重试');
}
```

---

## 📚 文档规范

### 组件文档
```typescript
/**
 * 会话列表组件
 * 
 * @param conversations - 会话列表数据
 * @param activeConversationId - 当前激活的会话 ID
 * @param onSelectConversation - 选择会话的回调
 * 
 * @example
 * <ConversationList
 *   conversations={mockConversations}
 *   activeConversationId="1"
 *   onSelectConversation={(id) => console.log(id)}
 * />
 */
```

### 函数文档
```typescript
/**
 * 发送文本消息
 * 
 * @param content - 消息内容
 * @param conversationID - 会话 ID
 * @returns 发送的消息对象
 * @throws 发送失败时抛出错误
 */
const sendTextMessage = async (
  content: string, 
  conversationID: string
): Promise<IMMessage> => {
  // 实现
};
```

---

## ✅ Code Review 检查清单

在提交代码前，确保：

- [ ] TypeScript 无类型错误
- [ ] 无 ESLint 错误和警告
- [ ] 组件有清晰的 Props 接口
- [ ] 异步操作有错误处理
- [ ] 使用 shadcn/ui 组件
- [ ] 样式使用 Tailwind CSS
- [ ] 添加必要的注释
- [ ] 测试模拟模式和真实 IM 模式
- [ ] 响应式设计适配
- [ ] 用户体验友好（加载、错误提示）

---

## 🚀 下一步开发计划

### 优先级 1：表情功能
- [ ] 创建 EmojiPicker 组件
- [ ] 集成到 MessageInput
- [ ] 支持发送 emoji
- [ ] 消息列表渲染 emoji

### 优先级 2：图片功能
- [ ] 创建 ImagePicker 组件
- [ ] 图片上传和预览
- [ ] 发送图片消息
- [ ] 图片消息显示和查看

### 优先级 3：文件功能
- [ ] 创建 FilePicker 组件
- [ ] 文件上传
- [ ] 发送文件消息
- [ ] 文件消息显示和下载

---

**最后更新**: 2025-11-11
**维护者**: Development Team

