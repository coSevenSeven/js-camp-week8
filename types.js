'use strict'

/**
 * @typedef {Object} PriceInfo
 * @property {number} price - 原價
 * @property {number} origin_price - 原始售價
 */

/**
 * @typedef {Object} SimpleProduct
 * @property {string} category - 分類名稱
 */

/**
 * @typedef {Object} User
 * @property {string} name - 姓名
 * @property {string} tel - 電話
 * @property {string} email - 電子郵件
 * @property {string} address - 地址
 * @property {string} payment - 付款方式
 */

/**
 * @typedef {Object} Product
 * @property {string} id - 商品 ID
 * @property {string} title - 商品標題
 * @property {string} category - 商品分類
 * @property {number} price - 特價
 * @property {number} origin_price - 原價
 */

/**
 * @typedef {Object} Order
 * @property {string} id - 訂單 ID
 * @property {number} total - 總金額
 * @property {boolean} paid - 是否已付款
 * @property {number} quantity - 產品數量
 * @property {number} createdAt - 建立時間戳記
 * @property {User} [user] - 訂購人資訊
 * @property {Object} [products] - 訂單商品列表
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id - 購物車項目 ID
 * @property {Product} product - 關連的商品資訊
 * @property {number} qty - 數量
 * @property {number} total - 小計
 * @property {number} final_total - 最終小計
 */

/**
 * @typedef {Object} CartData
 * @property {CartItem[]} carts - 購物車列表
 * @property {number} total - 總金額
 * @property {number} finalTotal - 最終折價後總金額
 */

module.exports = {}