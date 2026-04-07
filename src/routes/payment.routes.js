import { Router } from "express";
import { CreateCheckoutSession } from "../controllers/payment.controllers.js";


const router = Router();

router.post('/create-checkout-session', CreateCheckoutSession);
router.get('/success', (req, res) => {
    res.redirect('/success.html');
});
router.get('/cancel', (req, res) => {
    res.redirect('/');
});

export default router;