import { Router } from "express";
import { Auth } from "../middlewares/Authmiddleware.js";
const router = Router();

const products = [
    { id: 1, name: 'Product A',image: 'https://images.pexels.com/photos/33109/fall-autumn-red-season.jpg?auto=compress&cs=tinysrgb&dpr=1&w=500',price: 2000,quantity:20},
    { id: 2, name: 'Product B' ,image: 'https://cdn.pixabay.com/photo/2017/10/10/07/48/hills-2836301_1280.jpg',price: 999,quantity:50},
    { id: 3, name: 'Product C' ,image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiT0Ad-C9TgItGwis3e-cTvhzZAwSAVu-5MA&s',price: 1499,quantity:5},
    { id: 4, name: 'Product D' ,image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnRnJsNRB2E8gIQuqbT1VBAfq-gFUGuzHH7g&s',price: 1900,quantity:3},
    { id: 5, name: 'Product E' ,image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSaz-63711ORUk0LG8n4gA2TUuz0DeH1r6dA&s',price: 4999,quantity:10},  
    
];

router.get('/', Auth, (req, res) => {
    res.status(200).json({products,success: true})

});

export { router }; 