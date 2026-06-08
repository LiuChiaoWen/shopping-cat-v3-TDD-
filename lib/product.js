class Product {
  constructor({ id, image,title, price}) {
    this.id = id
    this.image = image
    this.title = title
    this.price = price
  }
}

export { Product }       // ESM（如果用 Vite / 瀏覽器環境）