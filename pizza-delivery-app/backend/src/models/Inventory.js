import mongoose from 'express';
import { type } from 'node:os';

const invertorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    category: {
        type: String,
        enum: ['base', 'sauce', 'cheese', 'veggie', 'meat'],
        required: true
    },
    stock: { type: Number, required: true, default: 0},
    threshold: { type: Number, required: true, default: 20 },
    // emailing triggering when stock is low
    price: { type: Number, required: true}
}, { timestamps: true });

// performance improvement through indexing
invertorySchema.index({ category: 1 });
invertorySchema.index({ stock: 1 }); //speeping up queries to check for low stock
//speeping up queries to check for low stock

export default mongoose.model('Inventory', invertorySchema);