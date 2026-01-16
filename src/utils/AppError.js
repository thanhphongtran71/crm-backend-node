/**
 * AppError
 * ------------------------------------
 * Custom Error dùng cho toàn bộ nghiệp vụ
 * - Service throw AppError
 * - Middleware bắt và trả response
 */
class AppError extends Error {
    constructor(message, statusCode = 500, code = "INTERNAL_ERROR", details = null) {
        super(message);

        this.statusCode = statusCode;
        this.code = code;                 // ⭐ RẤT QUAN TRỌNG
        this.status = `${statusCode}`.startsWith("4") ? "fail" : "error";
        this.isOperational = true;

        if (details) {
            this.details = details;
        }

        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;

