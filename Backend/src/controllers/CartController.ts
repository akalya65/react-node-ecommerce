import { Request, Response } from 'express';
import Cart from '../models/Carts';

export const addToCart = async (req: Request, res: Response) => {
  const { name, price,image } = req.body;
   
  try {
    let item:any = await Cart.findOne({ name });

    if (item) {
      item.quantity += 1;
      await item.save();
    } else {
      item = new Cart({ name, price,image, quantity: 1 });
      await item.save();
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Add to cart failed' });
  }
      };

          export const getCart = async (req: Request, res: Response) => {
            const items = await Cart.find();
              res.json(items);
    };

          export const updateQuantity = async (req: Request, res: Response) => {
            const { name, type } = req.body;
            const item:any = await Cart.findOne({ name });
    if (!item) return res.status(404).json({ message: "Item not found" });
    item.quantity += type === "inc" ? 1 : -1;
    if (item.quantity <= 0) await item.deleteOne();
       else await item.save();
     res.json(item);
};
       export const removeFromCart = async (req: Request, res: Response) => {
        const { name } = req.body;
        try {
         const item = await Cart.findOne({ name });
             if (!item) return res.status(404).json({ message: "Item not found" });
              await item.deleteOne();
    res.json({ message: "Item removed from cart" });
  } catch (err) {
    console.error("Remove from cart error:", err);
    res.status(500).json({ error: "Failed to remove item" });
  }
};