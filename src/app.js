import express from "express";
import cors from "cors";
import customerRoutes from "./modules/customer/customer.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

// ===== MIDDLEWARE =====
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

// ===== HEALTH CHECK =====
app.get("/health", async (req, res) => {
    res.json({ status: "UP" });
});

// ===== ROUTES =====
//console.log("🔥 app.js loading customerRoutes", customerRoutes);
app.use("/api/customers", customerRoutes);

// ===== ERROR HANDLER (LUÔN CUỐI) =====
app.use(errorMiddleware);

export default app;
