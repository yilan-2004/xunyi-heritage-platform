// =========================================================
// 表单校验工具
// =========================================================

// 中国大陆手机号: 1[3-9] 开头的 11 位数字
export function isPhone(value) {
  if (typeof value !== 'string') return false
  return /^1[3-9]\d{9}$/.test(value.trim())
}

// 非空(去除首尾空格)
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0
}

// 数字校验
export function isPositiveInt(value) {
  const n = Number(value)
  return Number.isInteger(n) && n > 0
}

// 校验报名表单
export function validateSignup(form) {
  const errors = {}

  if (!isNotEmpty(form.name)) errors.name = '请填写姓名'
  else if (form.name.trim().length > 20) errors.name = '姓名长度请控制在 20 字以内'

  if (!isNotEmpty(form.phone)) errors.phone = '请填写联系电话'
  else if (!isPhone(form.phone)) errors.phone = '手机号格式不正确'

  if (!isPositiveInt(form.people)) errors.people = '参与人数需为正整数'
  else if (Number(form.people) > 20) errors.people = '单次报名人数最多 20 人'

  if (!isNotEmpty(form.session)) errors.session = '请选择活动场次'

  if (form.remark && form.remark.length > 200) errors.remark = '备注请控制在 200 字以内'

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}