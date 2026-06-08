//購物車
//每個item可以計算費用
//可以新增購物項目
//新增同樣的項目第二次以上就+1
//可手動編輯購物項目數量
//可以刪除指定購物項目
//一鍵清空購物車
//計算總價

//檔案可以.test.js 或是.spec.js

// cart.test.js
//const Cart = require("./src/Cart")   // CommonJS
// 或
import { Cart, CartItem } from "../lib/cart"  // ESM
import { Product } from "../lib/product"  // ESM

describe("購物車", () => {
  let cart, productA, productB

  beforeEach(() => {
    cart = new Cart()
    productA = new Product({product: "A", price:10})
    productB = new Product({product: "B", price:20})
  })

  describe("新增購物車", () => {
    test("可以新增購物項目", () => {
    // 3A 原則
    // Arrange

    // Act
    cart.addItem(productA)
    cart.addItem(productB)

    // Assert
    expect(cart.items.length).toBe(2)
    expect(cart.items[0]).toBeInstanceOf(CartItem)
   })



  test("新增同樣的項目第二次以上就+1", () => {
    // Arrange
    // Act
    cart.addItem(productA)
    cart.addItem(productB)
    cart.addItem(productA, 3)

    const firstItem = cart.items[0]

    // Assert
      expect(cart.items.length).toBe(2)
      expect(firstItem.quantity).toBe(4)
   })
  })


  describe("計算費用", () => {
    test("每個item可以計算費用", () => {
      // Arrange

     // Act
      cart.addItem(productA, 2)
      cart.addItem(productB, 3)

      // Assert
      expect(cart.items[0].totalPrice).toBe(20)
      expect(cart.items[1].totalPrice).toBe(60)
    })

    test("計算總價", () => {
      // Arrange

      // Act
      cart.addItem(productA, 2)
      cart.addItem(productB, 3)

      // Assert
      expect(cart.totalPrice).toBe(80)
    })
  })

  describe("更新 & 刪除購物項目", () => {
    test("可手動編輯購物項目數量", () => {
      cart.addItem(productA, 2)
      cart.addItem(productB, 3)

      cart.updateItem(productB, 5)

      expect(cart.items[1].quantity).toBe(5)
      expect(cart.totalPrice).toBe(120)
  })

  test("可以刪除指定購物項目", () => {
    cart.addItem(productA, 2)
    cart.addItem(productB, 3)

    cart.removeItem(productA)    //刪除就是整個移除，因為如果只是改數量就是更新

    expect(cart.items.length).toBe(1)
    expect(cart.totalPrice).toBe(60)
  })

})
   test("一鍵清空購物車", () => {
     cart.addItem(productA, 2)
     cart.addItem(productB, 3)

     cart.clearAll()
      expect(cart.items.length).toBe(0)
      expect(cart.totalPrice).toBe(0)
    })

})