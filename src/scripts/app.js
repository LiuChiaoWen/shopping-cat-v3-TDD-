import "@fortawesome/fontawesome-free/css/all.css"

import Alpine from 'alpinejs'
import { ProductList } from "./product_list.js"
import { ItemList } from "./item_list.js"
import { Mall } from "../stores/mall.js"

window.Alpine = Alpine

Alpine.store("mall", Mall)
Alpine.data("item_list", ItemList)
Alpine.data("product_list", ProductList)

Alpine.start()
