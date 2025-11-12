/**
 * 腾讯云 IM 配置文件示例
 * 
 * 使用步骤：
 * 1. 复制此文件为 config.ts
 * 2. 填入你的 SDKAppID 和 userID
 * 3. 去控制台生成 userSig 并填写
 * 
 * 📝 获取 userSig：
 * https://console.cloud.tencent.com/im → 开发工具 → UserSig生成&校验
 */

export const IM_CONFIG = {
  // 你的 SDKAppID
  SDKAppID: 0,  // ← 替换为你的 SDKAppID
  
  // 测试账号
  userID: 'administrator',  // ← 替换为你的测试账号
  
  // UserSig（从控制台生成）
  // 💡 获取方式：控制台 → 开发工具 → UserSig生成&校验
  // ⏰ 有效期：180 天
  userSig: '', // ← 从控制台生成并填写到这里
};

/**
 * 获取配置方式：
 * 
 * 1. SDKAppID: https://console.cloud.tencent.com/im → 创建应用
 * 2. userID: 控制台 → 账号管理 → 创建账号
 * 3. userSig: 控制台 → 开发工具 → UserSig生成&校验
 * 
 * ⚠️ 重要提示：
 * - 此配置仅适用于开发测试
 * - UserSig 有效期 180 天，到期后重新生成
 * - 生产环境必须在服务端生成 UserSig
 * 
 * 参考：https://cloud.tencent.com/document/product/269/32688
 */

export default IM_CONFIG;
