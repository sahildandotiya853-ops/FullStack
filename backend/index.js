import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import {connectDB} from './db/db.js';
import bodyParser from 'body-parser';


dotenv.config();



const app = express();



const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port http://localhost:${PORT}`);
    });
    console.log("Database connected, starting server...");
}).catch((error) => {
    console.error("Database connection failed:", error);
    process.exit(1);
});


import {router as AuthRouter} from './Routes/AuthRouter.js';
import {router as ProductRouter} from './Routes/ProductRouter.js';
import { router as HelpRouter } from './Routes/HelpRouter.js';
import { router as CartRouter } from './Routes/CartRouter.js';
import { router as WishListRouter} from './Routes/WishListRouter.js'

app.use(express.json());
app.use(cors());
app.use(bodyParser.json());
app.use('/auth', AuthRouter);
app.use('/product',ProductRouter)
app.use('/helpcenter',HelpRouter);
app.use('/cart',CartRouter)
app.use('/wishlist', WishListRouter)






