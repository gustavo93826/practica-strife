import Stripe from 'stripe';
import { STRIPE_PRIVATE_KEY } from '../config.js';

const stripe = new Stripe(STRIPE_PRIVATE_KEY);

export const CreateCheckoutSession = async (req, res) => {
    // Aquí puedes implementar la lógica para crear una sesión de pago con Stripe
    const session = await stripe.checkout.sessions.create({
        line_items: [
            {
            price_data: {
                product_data: {
                    name: 'T-shirt',
                    description: 'Comfortable cotton t-shirt',
                }, currency: 'usd',
                unit_amount: 2000,
        },
        quantity: 1,
    },
    {
        price_data:{
            product_data: {
                name:"Jeans",
                description: 'Stylish denim jeans',
            }, currency: 'usd',
            unit_amount: 2000,
        },
        quantity: 1,
    }
    ],
    mode: 'payment',
    success_url: 'http://localhost:3000/success',
    cancel_url: 'http://localhost:3000/cancel',
})
return res.json(session);
}