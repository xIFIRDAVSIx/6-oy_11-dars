import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import productRouter from "./router/product.routes"
import wishlistRouter from "./router/wishlist.routes"
import cartRouter from "./router/cart.routes"
import searchRouter from "./router/search.routes"
import cookieParser from "cookie-parser"
import authRouter from "./router/auth.routes"
import contactRouter from "./router/contact.routes"
import purchaseRouter from "./router/purchase.routes"


dotenv.config()
const PORT = process.env.PORT || 3000

const app = express()

app.use(cors())
app.use(express.json())
app.use(cookieParser())

/// ROUTER
app.use(productRouter)
app.use(wishlistRouter)
app.use(cartRouter)
app.use(searchRouter)
app.use(authRouter)
app.use(contactRouter)
app.use(purchaseRouter)

app.listen(PORT, () => {
    console.log(`Server is running at: ${PORT}`)
})