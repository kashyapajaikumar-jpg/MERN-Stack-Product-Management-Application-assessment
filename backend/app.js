const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");


dotenv.config();
connectDB();

const app = express();
app.disable("x-powered-by");

app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173"

}));
app.use("/", productRoutes);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});