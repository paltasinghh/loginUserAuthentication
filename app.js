import express from "express";
import dotenv from "dotenv";
import UserRoutes from "./Routes/userRoutes.js";  
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api", UserRoutes);

app.use(errorHandler);

export default app;
