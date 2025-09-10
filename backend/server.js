import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongdb.js";
import connectCloudinary from "./config/cloudinary.js";
import UserRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoutes.js";

const app = express();
const port = process.env.port || 4000;
connectDB();
connectCloudinary();
// middleware
app.use(express.json());
app.use(cors());

// api end point
app.use('/api/user',UserRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRoute)
app.use('/api/order',orderRoute)
app.get("/", (req, res) => {
  res.send("app is working");
});

app.listen(port, () => console.log(`server is running on port ${port}`));
