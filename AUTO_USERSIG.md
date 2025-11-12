# 🎉 自动生成 UserSig 配置完成

## ✅ 已完成配置

你的项目现在已经配置为**自动生成 UserSig**，无需每次去控制台手动生成！

### 当前配置

```typescript
// config.ts
SDKAppID: 1600112924
userID: administrator
secretKey: c54d8465fe1b11986cbd54e94be3a622b1b51089ed512c87efd529bef470b493
```

**UserSig 会自动生成**，有效期 7 天，到期后自动刷新！

## 📁 新增的文件

```
T-chat/
├── config.ts                      # ⭐ 配置文件（已自动生成 UserSig）
├── generate-test-usersig.ts       # UserSig 生成逻辑
├── lib-generate-test-usersig.js   # 官方生成库
├── config.example.ts              # 配置示例（给团队成员）
├── SECURITY.md                    # 🔒 安全说明（重要！）
└── AUTO_USERSIG.md               # 本文档
```

## 🚀 使用方式

### 方法 1: 使用默认配置（推荐）

直接运行，无需修改：

```bash
cd web
npm run dev
```

浏览器打开后会**自动登录** `administrator` 账号！

### 方法 2: 切换其他账号

编辑 `config.ts`：

```typescript
const DEV_CONFIG = {
  SDKAppID: 1600112924,
  secretKey: 'c54d8465fe1b11986cbd54e94be3a622b1b51089ed512c87efd529bef470b493',
  userID: 'test_1',  // ← 改成其他账号
};
```

保存后刷新页面即可！

### 方法 3: 为团队成员配置

1. 复制 `config.example.ts` 为 `config.ts`
2. 填入 SDKAppID 和 secretKey
3. 修改 userID 为自己的测试账号

## 🎯 优势

### ✅ 开发体验提升

| 之前 | 现在 |
|------|------|
| ❌ 去控制台生成 UserSig | ✅ 自动生成 |
| ❌ 手动复制粘贴 | ✅ 保存即生效 |
| ❌ 7天后过期需重新生成 | ✅ 自动刷新 |
| ❌ 切换账号很麻烦 | ✅ 改个值就行 |

### 🔧 技术实现

参考腾讯云官方实现：
- [GitHub 源码](https://github.com/TencentCloud/chat-uikit-vue/blob/main/Vue3/TUIKit/debug/GenerateTestUserSig.js)
- 使用 HMAC-SHA256 加密算法
- 基于 SDKAppID、UserID、SecretKey 生成

## ⚠️ 安全提示

### 重要警告

当前配置**仅适用于开发测试**！

**风险**：
- ❌ SecretKey 暴露在客户端代码中
- ❌ 任何获取代码的人都能冒充你的应用
- ❌ 可能导致流量被盗用

### 生产环境必须改为服务端生成

详见 [SECURITY.md](./SECURITY.md) 了解：
- 为什么必须改
- 如何改为服务端生成
- 安全最佳实践

## 📝 文件说明

### config.ts
- **用途**：应用配置文件
- **内容**：SDKAppID、secretKey、userID
- **自动生成**：UserSig（调用 genTestUserSig）
- **安全**：已添加到 .gitignore

### generate-test-usersig.ts
- **用途**：UserSig 生成逻辑
- **导出**：genTestUserSig 函数
- **参数**：SDKAppID、secretKey、userID
- **返回**：{ SDKAppID, userSig }

### lib-generate-test-usersig.js
- **用途**：官方加密库
- **来源**：腾讯云官方仓库
- **算法**：HMAC-SHA256
- **压缩**：已压缩（不需要理解内容）

## 🧪 测试验证

### 1. 启动 Web 端

```bash
cd web
npm run dev
```

### 2. 查看浏览器

应该看到：
- ✅ 自动登录成功
- ✅ 显示会话列表
- ✅ 无需输入任何配置

### 3. 验证 UserSig

在浏览器控制台输入：

```javascript
import { IM_CONFIG } from '../config';
console.log('UserSig:', IM_CONFIG.userSig);
```

应该输出一串很长的字符串（UserSig）。

## 🔄 切换账号测试

### 创建多个测试账号

1. 访问 [IM 控制台](https://console.cloud.tencent.com/im)
2. 进入"账号管理"
3. 创建：test_1, test_2, test_3

### 快速切换

只需修改 `config.ts` 一行：

```typescript
userID: 'test_1',  // 改成 test_2, test_3 等
```

保存后刷新页面，自动切换账号！

## 📚 相关文档

- [配置指南](./CONFIG_GUIDE.md) - 详细配置说明
- [安全说明](./SECURITY.md) - ⚠️ 必读！
- [快速启动](./QUICKSTART.md) - 项目启动指南
- [完整文档](./README.md) - 项目总览

## 💡 小贴士

### 1. UserSig 有效期

- 默认：7 天（604800 秒）
- 到期后自动重新生成
- 无需手动管理

### 2. 多设备测试

想在多个设备同时测试？

```typescript
// 设备 1: config.ts
userID: 'test_1',

// 设备 2: 复制为 config.local.ts
userID: 'test_2',
```

### 3. 批量生成

需要为多个用户生成 UserSig？

```typescript
import { genTestUserSigBatch } from './generate-test-usersig';

const userSigs = genTestUserSigBatch({
  SDKAppID: 1600112924,
  secretKey: 'xxx',
  userIDs: ['test_1', 'test_2', 'test_3']
});

console.log(userSigs);
// { test_1: 'xxx', test_2: 'yyy', test_3: 'zzz' }
```

---

**现在开始愉快地开发吧！** 🎉

记得查看 [SECURITY.md](./SECURITY.md) 了解生产环境的安全部署！

