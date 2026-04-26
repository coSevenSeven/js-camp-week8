// ========================================
// 工具函式
// ========================================

/**
 * @typedef {import('./types').Product} Product
 * @typedef {import('./types').User} User
 * */

const dayjs = require('dayjs');

/**
 * 計算產品折扣率
 * @param {Product} product - 產品物件
 * @returns {string} - 例如 '8折'
 */
function getDiscountRate({ origin_price, price }) {
  // 請實作此函式
  const count = Math.round((price / origin_price) * 10)
  return `${count}折`
}

/**
 * 取得所有產品分類（不重複）
 * @param {Product[]} products - 產品陣列
 * @returns {Array} - 分類陣列
 */
function getAllCategories(products) {
  // 請實作此函式
  return [...new Set(products.map((i) => i.category))]
}

/**
 * 格式化日期
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - 格式 'YYYY/MM/DD HH:mm'，例如 '2024/01/01 08:00'
 */
function formatDate(timestamp, format = 'YYYY/MM/DD HH:mm') {
  // 請實作此函式
  // 提示：dayjs.unix...
  return dayjs.unix(timestamp).format(format)
}

/**
 * 計算距今天數
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - 例如 '3 天前'
 */
function getDaysAgo(timestamp) {
  // 請實作此函式
  // 提示：
  // 1. 用 dayjs() 取得今天
  // 2. 用 dayjs.unix(timestamp) 取得日期
  // 3. 用 .diff() 計算天數差異
  const diff = dayjs().diff(dayjs.unix(timestamp), 'days');
  if (diff === 0) return '今天'
  return `${diff} 天前`
}

const isInvalidStr = (value) => {
  return typeof value !== 'string' || value.trim().length === 0
}

/**
 * 驗證訂單使用者資料
 * @param {User} data - 使用者資料
 * @returns {Object} - { isValid: boolean, errors: string[] }
 * 
 * 驗證規則：
 * - name: 不可為空
 * - tel: 必須是 09 開頭的 10 位數字
 * - email: 必須包含 @ 符號
 * - address: 不可為空
 * - payment: 必須是 'ATM', 'Credit Card', 'Apple Pay' 其中之一
 */
function validateOrderUser({ name, tel, email, address, payment }) {
  // 請實作此函式
  const errors = [
    [isInvalidStr(name), 'name: 不可為空'],
    [!/^09\d{8}$/.test(tel), '必須是 09 開頭的 10 位數字'],
    [!email.includes('@'), '必須是 09 開頭的 10 位數字'],
    [isInvalidStr(address), 'address: 不可為空'],
    [!['ATM', 'Credit Card', 'Apple Pay'].includes(payment), "payment: 必須是 'ATM', 'Credit Card', 'Apple Pay' 其中之一"]
  ].reduce((acc, [isInvalid, msg]) => isInvalid ? [...acc, msg] : acc, [])

  return { isValid: errors.length === 0, errors }
}

/**
 * 驗證購物車數量
 * @param {number} quantity - 數量
 * @returns {Object} - { isValid: boolean, error?: string }
 * 
 * 驗證規則：
 * - 必須是正整數
 * - 不可小於 1
 * - 不可大於 99
 */
function validateCartQuantity(quantity) {
  // 請實作此函式
  if (typeof quantity !== 'number' || !Number.isInteger(quantity)) return { isValid: false, error: '必須是正整數' }
  if (quantity < 1) return { isValid: false, error: '不可小於 1' }
  if (quantity > 99) return { isValid: false, error: '不可大於 99' }
  return { isValid: true }
}

/**
 * 格式化金額
 * @param {number} amount - 金額
 * @returns {string} - 格式化後的金額
 * 
 * 格式化規則：
 * - 加上 "NT$ " 前綴
 * - 數字需要千分位逗號分隔（例如：1000 → 1,000）
 * - 使用台灣格式（zh-TW）
 * 
 * 範例：
 * formatCurrency(1000) → "NT$ 1,000"
 * formatCurrency(1234567) → "NT$ 1,234,567"
 * 
 */
function formatCurrency(amount) {
  // 請實作此函式
  return `NT$ ${amount.toLocaleString()}`
}

module.exports = {
  getDiscountRate,
  getAllCategories,
  formatDate,
  getDaysAgo,
  validateOrderUser,
  validateCartQuantity,
  formatCurrency
};
