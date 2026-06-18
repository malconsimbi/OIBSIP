import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    customPizza:{
        base:{ type: String, required: true },
        sauce:{ type: String, required: true },
        cheese:{ type: String, required: true },
        veggie:[{ type: String }],
        meat: [{ type: String }]
    },

    totalAmount: { type: Number, required: true },
    razorpayOrderId: { type: String},
    paymentStatus: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' },
    status: { 
        type: String,
        enum: ['Order Received', 'In the kitchen', 'Out for Delivery', 'Delivered'],
         default: 'Order Received' 
    }
},{ timestamps: true });

//indexes to speed up dashboard queries
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ status: 1});

export default mongoose.model('Order', orderSchema);