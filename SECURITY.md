# 🔒 安全说明

## ⚠️ 重要警告

本项目包含**自动生成 UserSig** 的功能，**仅适用于开发测试环境**。

## 📋 当前配置

### 开发环境（当前使用）

```typescript
// config.ts
const DEV_CONFIG = {
  SDKAppID: 1600112924,
  secretKey: 'c54d8465...', // ⚠️ 密钥暴露在客户端
  userID: 'administrator',
};

// UserSig 自动生成
const { userSig } = genTestUserSig({ ... });
```

**优点**：
- ✅ 开发方便，无需手动生成 UserSig
- ✅ UserSig 自动刷新，有效期 7 天

**风险**：
- ❌ **SecretKey 暴露在客户端代码中**
- ❌ 任何人获取到代码就能冒充你的应用
- ❌ 可能导致流量盗用

## 🚨 生产环境必须更改

### 正确的生产环境配置

**服务端生成 UserSig**：

```
客户端 ──请求──> 你的服务器 ──计算──> 返回 UserSig
                    ↓
                SecretKey
              （安全保存在服务端）
```

### 实现步骤

#### 1. 服务端实现（Node.js 示例）

```javascript
// server.js
const express = require('express');
const { genTestUserSig } = require('./generate-test-usersig');

const app = express();

// ⚠️ SecretKey 保存在服务端环境变量中
const SECRET_KEY = process.env.IM_SECRET_KEY;
const SDK_APP_ID = process.env.IM_SDK_APP_ID;

app.post('/api/getUserSig', (req, res) => {
  const { userID } = req.body;
  
  // 验证用户身份（重要！）
  if (!isValidUser(userID)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  // 生成 UserSig
  const { userSig } = genTestUserSig({
    SDKAppID: SDK_APP_ID,
    secretKey: SECRET_KEY,
    userID: userID,
  });
  
  res.json({ userSig });
});

app.listen(3001);
```

#### 2. 客户端调用

```typescript
// config.ts (生产环境)
export async function getIMConfig(userID: string) {
  // 从服务器获取 UserSig
  const response = await fetch('/api/getUserSig', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userID }),
  });
  
  const { userSig } = await response.json();
  
  return {
    SDKAppID: 1600112924,
    userID,
    userSig, // ✅ 从服务器获取，客户端不知道 SecretKey
  };
}
```

## 🔐 安全检查清单

### 开发环境 ✅

- [x] config.ts 已添加到 .gitignore
- [x] SecretKey 不会提交到 Git
- [x] 仅本地开发使用

### 生产环境发布前 ⚠️

- [ ] 将 UserSig 生成逻辑移到服务端
- [ ] SecretKey 保存在服务端环境变量
- [ ] 客户端从 API 获取 UserSig
- [ ] 实现用户身份验证
- [ ] 删除客户端的 secretKey

## 📚 参考文档

- [服务端生成 UserSig](https://cloud.tencent.com/document/product/269/32688)
- [UserSig 安全说明](https://cloud.tencent.com/document/product/647/17275)

## 🆘 如果 SecretKey 泄露

1. **立即前往控制台重置密钥**
   - 访问：https://console.cloud.tencent.com/im
   - 进入应用详情 → 基本配置 → 重置密钥

2. **更新所有使用旧密钥的地方**
   - 更新服务端配置
   - 重新生成 UserSig

3. **检查流量使用情况**
   - 控制台 → 统计分析
   - 查看是否有异常流量

## 📝 最佳实践

### ✅ 推荐做法

1. **开发环境**：使用本地生成（当前方式）
2. **测试环境**：服务端生成
3. **生产环境**：服务端生成 + 身份验证

### ❌ 禁止做法

1. 不要将 config.ts 提交到 Git
2. 不要在生产环境暴露 SecretKey
3. 不要在公开渠道分享配置
4. 不要使用同一个 SecretKey 用于多个环境

---

**记住**：当前配置仅适合本地开发！生产环境务必改为服务端生成 UserSig！🔒

