// ========================================
// 購物車服務
// ========================================

const { fetchCart, addToCart, updateCartItem, deleteCartItem, clearCart } = require('../api');
const { validateCartQuantity, formatCurrency: fc } = require('../utils');

/**
 * @typedef {import('../types').CartData} CartData
 * */

/**
 * 取得購物車
 * @returns {Promise<CartData>}
 */
async function getCart() {
  // 請實作此函式
  // 提示：呼叫 fetchCart() 取得購物車資料並回傳
  return await fetchCart()
}

/**
 * 加入商品到購物車
 * @param {string} productId - 產品 ID
 * @param {number} quantity - 數量
 * @returns {Promise<Object>}
 */
async function addProductToCart(productId, quantity) {
  // 請實作此函式
  // 提示：先用 utils validateCartQuantity() 驗證數量，驗證失敗時回傳 { success: false, error: ... }
  // 驗證通過後，呼叫 addToCart() 加入購物車
  // 回傳格式：{ success: true, data: ... } / { success: false, error: ... }
  try {
    const check = validateCartQuantity(quantity);
    if (!check.isValid) return { success: false, error: check.error }

    const data = await addToCart(productId, quantity)
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

/**
 * 更新購物車商品數量
 * @param {string} cartId - 購物車項目 ID
 * @param {number} quantity - 新數量
 * @returns {Promise<Object>}
 */
async function updateProduct(cartId, quantity) {
  // 請實作此函式
  // 提示：先用 utils validateCartQuantity() 驗證數量，驗證失敗時回傳 { success: false, error: ... }
  // 驗證通過後，呼叫 updateCartItem() 更新數量
  // 回傳格式：{ success: true, data: ... } / { success: false, error: ... }

  try {
    const check = validateCartQuantity(quantity);
    if (!check.isValid) return { success: false, error: check.error }

    const data = await updateCartItem(cartId, quantity)
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

/**
 * 移除購物車商品
 * @param {string} cartId - 購物車項目 ID
 * @returns {Promise<Object>}
 */
async function removeProduct(cartId) {
  // 請實作此函式
  // 提示：呼叫 deleteCartItem()
  // 回傳格式：{ success: true, data: ... } / { success: false, error: ... }

  try {
    const data = await deleteCartItem(cartId)
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

/**
 * 清空購物車
 * @returns {Promise<Object>}
 */
async function emptyCart() {
  // 請實作此函式
  // 提示：呼叫 clearCart()
  // 回傳格式：{ success: true, data: ... } 

  try {
    const data = await clearCart()
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

/**
 * 計算購物車總金額
 * @returns {Promise<Object>}
 */
async function getCartTotal() {
  // 請實作此函式
  // 提示：呼叫 fetchCart() 取得購物車資料
  // 回傳格式：{ total: 原始金額, finalTotal: 折扣後金額, itemCount: 商品筆數 }

  const { carts, total, finalTotal } = await getCart()
  return { total, finalTotal, itemCount: carts.length }
}

/**
 * 顯示購物車內容
 * @param {CartData} cart - 購物車資料
 */
function displayCart(cart) {
  // 請實作此函式
  // 提示：先判斷購物車是否為空（cart.carts 不存在或長度為 0），若空則輸出「購物車是空的」
  // 會使用到 utils formatCurrency() 來格式化金額
  //
  // 預期輸出格式：
  // 購物車內容：
  // ----------------------------------------
  // 1. 產品名稱
  //    數量：2
  //    單價：NT$ 800
  //    小計：NT$ 1,600
  // ----------------------------------------
  // 商品總計：NT$ 1,600
  // 折扣後金額：NT$ 1,600
  if (cart.carts.length === 0) {
    console.log('購物車是空的')
    return
  }


  console.log('----------------------------------------\r')

  const { total, discount } = cart.carts.reduce((acc, cart, idx) => {
    const { quantity, product: { title, price, origin_price } } = cart;

    [
      `${idx + 1} ${title}`,
      `   數量：${quantity}`,
      `   單價：${fc(origin_price)}`,
      `   小計：${fc(origin_price * quantity)}}`,
      '----------------------------------------'
    ].forEach((i) => console.log(`${i}\r`))

    acc.total += origin_price * quantity
    acc.discount += price * quantity
    return acc
  }, { total: 0, discount: 0 })

  console.log(`商品總計：${fc(total)}\r`)
  console.log(`折扣後金額${fc(discount)}`)
}

module.exports = {
  getCart,
  addProductToCart,
  updateProduct,
  removeProduct,
  emptyCart,
  getCartTotal,
  displayCart
};
