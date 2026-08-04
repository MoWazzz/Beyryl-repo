import express from "express";

import healthRoutes from "./routes/health.js";
import userRoutes from "./routes/user.js";
import billingRoutes from "./routes/billing.js";

const app = express();

app.use(express.json());

app.use("/health", healthRoutes);
app.use("/users", userRoutes);
app.use("/billing", billingRoutes);

app.use((req, res) => {
    res.status(404).json({
        error: "Not Found"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});