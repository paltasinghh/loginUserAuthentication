// server.js
import express from 'express';
// import dotenv from 'dotenv';
import sequelize from './config/db.js';
import app from './app.js'
// dotenv.config();

// const app = express();
// app.use(express.json());

const PORT = process.env.PORT || 5001;

(async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected successfully");

        await sequelize.sync({alter:true});

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("❌ Database connection error:", err.message);
    }
})();
