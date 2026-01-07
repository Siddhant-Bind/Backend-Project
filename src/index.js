import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
dotenv.config(
    {
        path:"../.env"
    }
);

const PORT = process.env.PORT || 3000;

const app = express();
app.use(cors());
app.use(express.json());


app.use("/auth",authRoutes)



app.get("/",(req ,res )=>{
     res.send("The Server is running........")
})
app.listen (PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})