// ========================================
// API 請求函式
// ========================================

const axios = require('axios');
const { API_PATH, BASE_URL, ADMIN_TOKEN } = require('./config');

/**
 * @typedef {import('./types').CartData} CartData
 * */


const urls = {
  customer: {
    products: () => `${BASE_URL}/api/livejs/v1/customer/${API_PATH}/products`,
    carts: () => `${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts`,
    cartsById: (id) => `${BASE_URL}/api/livejs/v1/customer/${API_PATH}/carts/${id}`,
    orders: () => `${BASE_URL}/api/livejs/v1/customer/${API_PATH}/orders`
  },
  admin: {
    orders: () => `${BASE_URL}/api/livejs/v1/admin/${API_PATH}/orders`,
    ordersById: (id) => `${BASE_URL}/api/livejs/v1/admin/${API_PATH}/orders/${id}`,
  }
}

const authHeader = { headers: { authorization: ADMIN_TOKEN } }

// ========== 客戶端 API ==========

/**
 * 取得產品列表
 * @returns {Promise<Array>}
 */
async function fetchProducts() {
  // 請實作此函式
  // 回傳 response.data.products
  const res = await axios.get(urls.customer.products())
  return res.data.products
}

/**
 * 取得購物車
 * @returns {Promise<CartData>} - 回傳 { carts: [...], total: 數字, finalTotal: 數字 }
 */
async function fetchCart() {
  // 請實作此函式
  const res = await axios.get(urls.customer.carts())
  const { status, ...rest } = res.data;
  return rest
}

/**
 * 加入購物車
 * @param {string} productId - 產品 ID
 * @param {number} quantity - 數量
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function addToCart(productId, quantity) {
  // 請實作此函式
  const res = await axios.post(urls.customer.carts(), { data: { productId, quantity } })
  return res.data
}

/**
 * 更新購物車商品數量
 * @param {string} cartId - 購物車項目 ID
 * @param {number} quantity - 新數量
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function updateCartItem(cartId, quantity) {
  // 請實作此函式
  const res = await axios.patch(urls.customer.carts(), { data: { id: cartId, quantity } })
  return res.data
}

/**
 * 刪除購物車商品
 * @param {string} cartId - 購物車項目 ID
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function deleteCartItem(cartId) {
  // 請實作此函式
  const res = await axios.delete(urls.customer.cartsById(cartId))
  return res.data.carts
}

/**
 * 清空購物車
 * @returns {Promise<Object>} - 回傳購物車資料
 */
async function clearCart() {
  // 請實作此函式
  const res = await axios.delete(urls.customer.carts())
  return res.data
}

/**
 * 建立訂單
 * @param {Object} userInfo - 使用者資料
 * @returns {Promise<Object>}
 */
async function createOrder(userInfo) {
  // 請實作此函式
  const res = await axios.post(urls.customer.orders(), { data: { user: userInfo } })
  return res.data
}

// ========== 管理員 API ==========

/**
 * 管理員 API 需加上認證
 * 提示：
    headers: {
      authorization: ADMIN_TOKEN
    }
 */

/**
 * 取得訂單列表
 * @returns {Promise<Array>}
 */
async function fetchOrders() {
  // 請實作此函式
  const res = await axios.get(urls.admin.orders(), authHeader)
  return res.data.orders
}

/**
 * 更新訂單狀態
 * @param {string} orderId - 訂單 ID
 * @param {boolean} isPaid - 是否已付款
 * @returns {Promise<Object>}
 */
async function updateOrderStatus(orderId, isPaid) {
  // 請實作此函式
  const res = await axios.put(urls.admin.orders(), { data: { id: orderId, paid: isPaid } }, authHeader)
  return res.data
}

/**
 * 刪除訂單
 * @param {string} orderId - 訂單 ID
 * @returns {Promise<Object>}
 */
async function deleteOrder(orderId) {
  // 請實作此函式
  const res = await axios.delete(urls.admin.ordersById(orderId), authHeader)
  return res.data
}

module.exports = {
  fetchProducts,
  fetchCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart,
  createOrder,
  fetchOrders,
  updateOrderStatus,
  deleteOrder
};
