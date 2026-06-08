import axios from "axios"
import { Product } from "../../lib/product.js"

const API_ENDPOINT = "http://localhost:3002/cats"
//終端機輸入 npx json-server src/data/cats.json --port 3002 就可以啟動假資料的API服務

const ProductList = () => ({
  products: [],

  init() {
    this.getProducts()
  },

  async getProducts() {
    const resp = await axios.get(API_ENDPOINT)
    const products = resp.data.map((p) => {
      const product = new Product({
        id: p.id,
        image: p.picture,
        title: p.name,
        price: p.price,
      })
      return product
    })
    this.products = products
  },
})

export { ProductList }