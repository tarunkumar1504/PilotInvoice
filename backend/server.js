require("dotenv").config();
const express = require("express")
const cors = require("cors")
const path = require("path")
const connectDB = require("./config/db");
const { env } = require("process");

const authRoutes = require('./routes/authRoute')
const invoiceRoutes = require('./routes/invoiceRoute')
const aiRoute = require('./routes/aiRoute')

const app = express()

app.use(
    cors({
        origin:"*",
        methods:["GET","PUT","POST","DELETE"],
        allowedHeaders:["Content-Type","Authorization"]
    })
)

connectDB()

app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/invoices", invoiceRoutes)
app.use("/api/ai", aiRoute)

const PORT = process.env.PORT || 8000
app.listen(PORT,()=> console.log(`Server running on ${PORT}`))