// lib/Cart.js
class CartItem {
  constructor(product, quantity = 1) {
    this.product = product
    this.quantity = quantity
  }

  get totalPrice() {
    return this.quantity * this.product.price
  }

}


class Cart {
  #items

  constructor() {
    this.#items = []
  }

  get totalPrice() {
    return this.#items.reduce((total, item) => {
      return total + item.totalPrice
    }, 0)
  }
  updateItem(product, quantity = 1 ) {
    if (product && quantity >= 1) {
      const foundItem = this.#items.find((item) => {
        return item.product.title === product.title
      })
      if (foundItem) {
        foundItem.quantity = quantity
      }
    }
  }

  removeItem(product) {
    if (product) {
      const foundIndex = this.#items.findIndex((item) => {
        return item.product.title === product.title
      })
      if (foundIndex >= 0 ) {                   //如果找不到的話，Index = -1
        this.#items.splice(foundIndex, 1)
      }
   }
  }

  clearAll() {
    this.#items = []
  }

  addItem(product, quantity = 1) {

    const foundItem = this.#items.find((item) => {
      return item.product.title === product.title
    })

    //update or insert = upsert

    if (foundItem) {
      foundItem.quantity += quantity
    } else {
      const item = new CartItem(product, quantity)
      this.#items.push(item)
    }
  }

  get items() {
    return this.#items
  }
}


//module.exports = Cart        // CommonJS（Node / Jest 預設）
// 或
export { Cart, CartItem }       // ESM（如果用 Vite / 瀏覽器環境）