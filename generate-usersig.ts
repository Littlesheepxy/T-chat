/**
 * 简化版：直接使用控制台生成的 UserSig
 * 
 * ⚠️ 说明：
 * 由于浏览器环境限制，我们直接使用从控制台生成的 UserSig
 * 
 * 生成方式：
 * 1. 访问：https://console.cloud.tencent.com/im
 * 2. 进入"开发工具" → "UserSig生成&校验"
 * 3. 输入 userID，点击"生成 UserSig"
 * 4. 复制生成的 UserSig 到配置文件
 * 
 * 生产环境：必须在服务端生成 UserSig
 * 参考：https://cloud.tencent.com/document/product/269/32688
 */

export interface UserSigConfig {
  SDKAppID: number;
  userID: string;
  userSig: string;
}

/**
 * 验证配置是否完整
 */
export function validateConfig(config: UserSigConfig): boolean {
  if (!config.SDKAppID || config.SDKAppID === 0) {
    console.error('❌ 请配置 SDKAppID');
    return false;
  }
  
  if (!config.userID) {
    console.error('❌ 请配置 userID');
    return false;
  }
  
  if (!config.userSig) {
    console.error('❌ 请配置 userSig');
    console.log('💡 获取方式：https://console.cloud.tencent.com/im → 开发工具 → UserSig生成&校验');
    return false;
  }
  
  return true;
}

/**
 * 辅助函数：生成配置说明
 */
export function getConfigInstructions(): string {
  return `
📝 如何配置 UserSig：

1. 访问腾讯云 IM 控制台
   https://console.cloud.tencent.com/im

2. 进入"开发工具" → "UserSig生成&校验"

3. 输入 userID（如：administrator）

4. 点击"生成 UserSig"

5. 复制生成的 UserSig 到 config.ts

⚠️ UserSig 有效期：180 天
💡 到期后重新生成即可
  `;
}

