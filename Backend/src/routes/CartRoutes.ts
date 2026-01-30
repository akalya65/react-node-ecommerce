import express from 'express';
import { addToCart, getCart, updateQuantity,removeFromCart } from '../controllers/CartController';

const router= express. Router();
    router.post('/add', addToCart);
    router.get('/', getCart);
    router.post('/update', updateQuantity);
    router.post('/remove', removeFromCart);

export default router;