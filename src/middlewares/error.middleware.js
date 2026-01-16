import AppError from "../utils/AppError.js";

/**
 * Error handling middleware (GLOBAL)
 * ------------------------------------
 * - Bắt tất cả error trong app
 * - Chuẩn hóa response cho FE
 * - Không leak thông tin nhạy cảm ở PROD
 */
export function errorMiddleware(err, req, res, next) {
    /**
     * =====================================
     * 1️⃣ Chuẩn hóa error object
     * =====================================
     */
    let error = err;

    // Nếu không phải AppError → wrap lại
    if (!(err instanceof AppError)) {
        error = new AppError(
            err.message || "Internal Server Error",
            err.statusCode || 500
        );
    }

    const statusCode = error.statusCode || 500;
    const message = error.message || "Internal Server Error";

    /**
     * =====================================
     * 2️⃣ Log error (production-grade)
     * =====================================
     */
    if (process.env.NODE_ENV !== "test") {
        console.error("🔥 ERROR:", {
            method: req.method,
            url: req.originalUrl,
            statusCode,
            message,
            details: error.details || null,
            stack: err.stack
        });
    }

    /**
     * =====================================
     * 3️⃣ Response cho CLIENT
     * =====================================
     */

    // ===== PRODUCTION =====
    if (process.env.NODE_ENV === "production") {
        return res.status(statusCode).json({
            status: error.status,          // fail | error
            code: error.code || "UNKNOWN_ERROR",
            message
        });
    }

    // ===== DEV / LOCAL =====
    return res.status(statusCode).json({
        status: error.status,
        code: error.code || "UNKNOWN_ERROR",
        message,
        details: error.details || null,
        stack: err.stack
    });
}
