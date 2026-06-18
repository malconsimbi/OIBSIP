import crypto from 'crypto';
import Order from '../models/Order.js';
import { updateInventory } from '../utils/inventoryUtils.js';

export const verifyRazorpayWebhook = async (req, res) => {
    try{
        const signature = req.headers['x-razorpay-signature'];
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

        if(!signature) {
            return res.status(400).json({
                success: false,
                message: 'Missing Razoppay signature'
            });
        }

        // raw stringified body for HMAC calculation needed by razorpay
        const bodyString = JSON.stringify(req.body);

        const expectedSignature = crypto.createHmac('sha256', webhookSecret)
            .update(bodyString)
            .digest('hex');

        // timingSafeEqual used to prevent timing attacks
        const isAuthentic = crypto.timingSafeEqual(
            Buffer.from(expectedSignature), 
            Buffer.from(signature));

        if(!isAuthentic) {
            console.warn('CRITICAL: invalid webhook signature detected');
            return res.status(400).json({
                success: false,
                message: 'Invalid signature'
            });
        }

        //webhook verified securly
        const event = req.body;

        if(event === 'payment.captured' || event === 'order.paid') {
            const paymentEntity = req.body.payload.payment.entity;
            const orderId = paymentEntity.order_id;

            // updating order status securely
            const order = await Order.findOneAndUpdate(
                { razorpayOrderId: orderId },
                { status: 'Order Received', paymentStatus: 'Paid' },
                { new: true }
            );

            if(order){
                //Trigger inventory depletion logic
                await updateInventory(order.items);
                console.log(`Order ${order._id} updated to 'Order Received' and inventory updated.`);
                await updateInventory(order.items); // Ensure this function is defined in your utils 

            }
        }

        return res.status(200).json({
            success: true,
            message: 'Webhook processed successfully'
        });
        
    } catch (error) {
        console.error('Error processing Razorpay webhook:', error);
        return res.status(500).json({
            success: false,
            message: 'Webhook processing failed due to server error'
        });
    }
};