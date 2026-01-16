export const ERROR_CODES = {
    // ===== COMMON =====
    INTERNAL_ERROR: {
        code: "INTERNAL_ERROR",
        message: "Internal server error",
        statusCode: 500
    },

    VALIDATION_ERROR: {
        code: "VALIDATION_ERROR",
        message: "Invalid request data",
        statusCode: 400
    },

    // ===== CUSTOMER =====
    CUSTOMER_NOT_FOUND: {
        code: "CUSTOMER_NOT_FOUND",
        message: "Customer not found",
        statusCode: 404
    },

    CUSTOMER_EMAIL_EXISTS: {
        code: "CUSTOMER_EMAIL_EXISTS",
        message: "Email already exists",
        statusCode: 409
    },

    CUSTOMER_CREATE_FAILED: {
        code: "CUSTOMER_CREATE_FAILED",
        message: "Cannot create customer",
        statusCode: 400
    },

    CUSTOMER_UPDATE_FAILED: {
        code: "CUSTOMER_UPDATE_FAILED",
        message: "Cannot update customer",
        statusCode: 400
    },

    CUSTOMER_DELETE_FAILED: {
        code: "CUSTOMER_DELETE_FAILED",
        message: "Cannot delete customer",
        statusCode: 400
    }
};
