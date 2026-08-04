import { Router } from "express";
import { auth } from "../src/middleware/auth.js";

const router = Router();

router.get("/", auth, (req, res) => {
    res.json({
        message: "Billing information"
    });
});

export default router;