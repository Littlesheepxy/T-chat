# 🔑 获取 UserSig 指南

## 📝 配置步骤（3 步完成）

### 第 1 步：访问控制台

打开浏览器，访问：
```
https://console.cloud.tencent.com/im
```

### 第 2 步：生成 UserSig

1. 点击左侧菜单"开发工具"
2. 选择"UserSig生成&校验"
3. 在"UserID"输入框填入：`administrator`
4. 点击"生成 UserSig"按钮
5. 复制生成的 UserSig（很长的字符串）

### 第 3 步：填入配置文件

编辑 `config.ts` 文件：

```typescript
export const IM_CONFIG = {
  SDKAppID: 1600112924,
  userID: 'administrator',
  userSig: '这里粘贴刚才复制的 UserSig', // ← 粘贴到这里
};
```

## ✅ 验证配置

保存文件后，运行：

```bash
cd web
npm run dev
```

如果配置正确，浏览器会自动登录成功！

## ⏰ UserSig 有效期

- **有效期**：180 天（6 个月）
- **到期提示**：登录时会提示"UserSig 过期"
- **解决方法**：重新生成 UserSig 并更新配置文件

## 🔄 切换账号

想测试其他账号？

### 1. 创建新账号

控制台 → 账号管理 → 创建账号
- 例如：test_1, test_2

### 2. 生成对应的 UserSig

开发工具 → UserSig生成&校验
- 输入新的 userID
- 生成新的 UserSig

### 3. 更新配置文件

```typescript
export const IM_CONFIG = {
  SDKAppID: 1600112924,
  userID: 'test_1',      // ← 改成新账号
  userSig: '新的UserSig', // ← 填入新生成的
};
```

## 🆘 常见问题

### Q1: UserSig 在哪里？

**A**: 控制台 → 开发工具 → UserSig生成&校验

### Q2: 登录失败提示"UserSig 校验失败"？

**可能原因**：
- ❌ userID 和 userSig 不匹配
- ❌ UserSig 已过期
- ❌ SDKAppID 不正确

**解决方法**：
1. 确认 userID 正确
2. 重新生成 UserSig
3. 确认 SDKAppID 正确

### Q3: 为什么不能自动生成？

**原因**：浏览器环境限制，加密库无法直接运行。

**解决方案**：
- ✅ 开发环境：手动从控制台生成（当前方式）
- ✅ 生产环境：服务端生成（推荐）

## 🚀 快速开始

**已经配置好？直接运行：**

```bash
# Web 端
cd web
npm run dev

# 移动端
cd mobile
npm run android  # 或 npm run ios
```

## 📚 相关文档

- [配置指南](./CONFIG_GUIDE.md)
- [快速启动](./QUICKSTART.md)
- [完整文档](./README.md)

---

**总结**：只需 3 步 → 控制台生成 → 复制粘贴 → 运行项目！🎉

