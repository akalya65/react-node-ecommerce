import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
name: String,
price: Number,
quantity: Number,
image: String
});
export default mongoose.model("Carts",cartItemSchema);