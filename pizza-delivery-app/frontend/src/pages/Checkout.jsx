import { application } from "express"

const handlePayment = async () => {
    try{

        // creating order on backend
        const { data: order } = await api.post('/orders', { customPizza: selection });

        // open razorpay options
        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: "INR",
            name: "Pizza Delivery App",
            description: "Custom Pizza Order",
            order_id: order.razorpayOrderId,
            handler: function (response){

                //razorpay successfully captured payment 
                //the secure webhook wi;; verify this on the backend
                alert("Payment Successful! Tracking your order...");
                window.location.href = '/dashboard';
            },
            theme: { color: "#F97316"}
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    } catch (error) {
        console.error("Payment failed:", error);
        alert("Payment failed. Please try again.");
    }
};