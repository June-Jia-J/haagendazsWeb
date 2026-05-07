/** 中国大陆手机号：1 开头，第二位 3-9，共 11 位 */
const mobileReg = /^1[3-9]\d{9}$/
/** 固话：区号 3-4 位 + 号码 7-8 位，可有 - 分隔 */
const telReg = /^0\d{2,3}-?\d{7,8}$/

/**
 * 校验电话（手机或固话）
 * @returns true 通过；否则返回错误文案（中文）
 */
export function validatePhone(value: string): true | string {
  if (!value || typeof value !== 'string') {
    return '请输入联系电话'
  }
  const v = value.trim()
  if (!v) return '请输入联系电话'
  if (mobileReg.test(v) || telReg.test(v)) return true
  return '请输入正确的手机号或固话（如 13800138000 或 010-12345678）'
}
