# 📝 统一配置指南

## ✨ 配置文件结构

项目使用**统一配置文件**，Web 端和移动端共享同一个配置：

```
T-chat/
├── config.ts          # ⭐ 统一配置文件（所有平台共享）
├── web/               # Web 端项目
│   └── src/
│       └── App.tsx    # 引用 config.ts
└── mobile/            # 移动端项目
    └── App.tsx        # 引用 config.ts
```

## 🔧 配置步骤

### 1. 编辑统一配置文件

**文件位置**：`/Users/littleyang/Desktop/T-chat/config.ts`

```typescript
export const IM_CONFIG = {
  // TODO: 替换为你的 SDKAppID
  SDKAppID: 1400123456,  // ← 改成你的实际值

  // TODO: 替换为你的测试账号
  userID: 'test_1',      // ← 改成你创建的账号

  // TODO: 替换为生成的 userSig
  userSig: 'eJyrVarUy8vPS...',  // ← 改成生成的签名
};
```

### 2. 保存后自动生效

修改 `config.ts` 后，Web 端和移动端都会自动使用新配置！

**无需分别修改两个文件** ✅

## 🔑 获取配置信息

### 步骤 1: 获取 SDKAppID

1. 访问 [腾讯云 IM 控制台](https://console.cloud.tencent.com/im)
2. 点击"创建新应用"
3. 复制生成的 **SDKAppID**（例如：1400123456）

### 步骤 2: 创建测试账号

1. 在控制台切换到"账号管理"
2. 创建测试账号（例如：test_1, test_2）
3. 记录 **userID**

### 步骤 3: 生成 UserSig

1. 在控制台切换到"开发工具" → "UserSig生成&校验"
2. 输入 userID（如 test_1）
3. 点击"生成 UserSig"
4. 复制生成的 **userSig**（很长的字符串）

## 📋 完整配置示例

```typescript
export const IM_CONFIG = {
  SDKAppID: 1400789012,
  userID: 'test_1',
  userSig: 'eJyrVgrxCdYrSy1SslIy0jNQ0gHzM1NS80oy0zLBwqVFOZm5QJFYABbpDDU',
};
```

## 🔒 安全说明

### ⚠️ 重要提示

1. **config.ts 已添加到 .gitignore**，不会被提交到 Git
2. **不要**将包含真实 userSig 的配置分享给他人
3. **生产环境**必须在服务端生成 userSig

### 开发环境 vs 生产环境

| 环境 | UserSig 生成方式 | 说明 |
|------|----------------|------|
| 开发/测试 | 控制台生成 | ✅ 仅用于本地开发 |
| 生产环境 | 服务端生成 | ✅ 必须使用此方式 |

## ✅ 验证配置

### Web 端

```bash
cd web
npm run dev
# 访问 http://localhost:3000
# 如果自动登录成功，说明配置正确
```

### 移动端

```bash
cd mobile
npm run android  # 或 npm run ios
# 点击登录按钮
# 如果进入会话列表，说明配置正确
```

## 🆘 常见问题

### 1. 登录失败怎么办？

**检查清单**：
- ✅ SDKAppID 是否正确（纯数字）
- ✅ userID 是否在控制台创建过
- ✅ userSig 是否对应该 userID
- ✅ userSig 是否过期（有效期 180 天）

### 2. 提示 SDKAppID 为 0？

说明没有修改 `config.ts`，请按照上面的步骤填写配置。

### 3. 如何给团队成员使用？

**方式 1**：复制 `config.ts` 模板
```bash
cp config.ts config.local.ts
# 修改 config.local.ts，团队成员各自配置
```

**方式 2**：使用环境变量
- 将配置改为从环境变量读取
- 创建 `.env.local` 文件

## 📚 更多帮助

- [完整文档](./README.md)
- [快速启动](./QUICKSTART.md)
- [官方文档](https://cloud.tencent.com/document/product/269/83749)

---

**配置一次，全平台通用！** 🎉

