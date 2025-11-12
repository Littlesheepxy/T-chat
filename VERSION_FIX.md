# ✅ 版本号修复说明

## 问题描述

初始项目使用的包版本号不存在，导致 `npm install` 失败。

## 修复内容

### Web 端 (`web/package.json`)

**修复前（错误）:**
```json
"@tencentcloud/chat-uikit-react": "^2.7.0"  ❌
```

**修复后（正确）:**
```json
"@tencentcloud/chat-uikit-react": "^3.4.4"  ✅
```

### 移动端 (`mobile/package.json`)

**修复前（错误）:**
```json
"@tencentcloud/chat-uikit-react-native": "^2.3.0",  ❌
"@tencentcloud/tui-core": "^2.3.0",                  ❌
"@tencentcloud/chat-uikit-engine": "^2.3.0",        ❌
```

**修复后（正确）:**
```json
"@tencentcloud/chat-uikit-react-native": "^1.1.0",  ✅
"@tencentcloud/tui-core": "^1.1.0",                  ✅
"@tencentcloud/chat-uikit-engine": "^1.1.0",        ✅
```

## 验证

Web 端已成功安装并启动：

```bash
cd web
npm install  # ✅ 成功
npm run dev  # ✅ 服务器已启动
```

## 当前使用的版本（2025-11-10）

| 包名 | 版本 | 平台 |
|------|------|------|
| @tencentcloud/chat-uikit-react | 3.4.4 | Web |
| @tencentcloud/chat-uikit-react-native | 1.1.0 | Mobile |
| @tencentcloud/tui-core | 1.1.0 | Mobile |
| @tencentcloud/chat-uikit-engine | 1.1.0 | Mobile |
| @tencentcloud/chat | 3.2.4 | Mobile |

## 如何查找最新版本

如果将来版本有更新，可以使用以下命令查找：

```bash
# 查看 Web 端最新版本
npm info @tencentcloud/chat-uikit-react version

# 查看移动端最新版本
npm info @tencentcloud/chat-uikit-react-native version
```

## 下一步

现在可以继续进行项目配置和开发了：

1. ✅ Web 端依赖已安装
2. ⬜ 配置 SDKAppID、userID 和 userSig
3. ⬜ 移动端依赖安装（如需使用）
4. ⬜ 启动并测试应用

详见 [QUICKSTART.md](./QUICKSTART.md)

