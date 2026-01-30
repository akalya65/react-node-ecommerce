import { Request, Response } from 'express';
import Order from '../models/Order';

export const placeOrder = async (req: Request, res: Response) => {
  const { name, address, payment, items, total } = req.body;

  try {
    const newOrder = new Order({
      name,
      address,
      payment,
      items,  
      total,
    });

    await newOrder.save();
    res.json({ message: "Order placed successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to place order" });
  }
};