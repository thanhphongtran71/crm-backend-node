/**
 * Customer Controller
 * Chịu trách nhiệm:
 * - Nhận request từ Router
 * - Validate input (query / body)
 * - Gọi Service
 * - Trả response
 * - Forward error cho errorMiddleware
 */

import * as customerService from "./customer.service.js";

/**
 * GET /api/customers?page=0&size=10
 * Lấy danh sách khách hàng (có phân trang)
 */
export const getCustomers = async (req, res, next) => {
    try {
        // ===== Parse & validate query =====
        const page = Number.parseInt(req.query.page ?? "0", 10);
        const size = Number.parseInt(req.query.size ?? "10", 10);
        const status = req.query.status;
        const sortBy = req.query.sortBy;
        const sortDir = req.query.sortDir;

        if (page < 0 || size <= 0) {
            return res.status(400).json({
                message: "page must be >= 0 and size must be > 0"
            });
        }

        if (status && !["active", "inactive"].includes(status)) {
            return res.status(400).json({
                message: "status must be active or inactive"
            });
        }

        // ===== Call service =====
        const result = await customerService.getCustomers({
            page,
            size,
            status,
            sortBy,
            sortDir
        });

        // ===== Response =====
        res.status(200).json(result);
    } catch (error) {
        // Forward cho global error handler
        next(error);
    }
};

/**
 * GET /api/customers/:id
 * Lấy chi tiết 1 customer
 */
export const getCustomerById = async (req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (Number.isNaN(id)) {
            return res.status(400).json({
                message: "Invalid customer id"
            });
        }

        const customer = await customerService.getCustomerById(id);

        if (!customer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(customer);
    } catch (error) {
        next(error);
    }
};

/**
 * POST /api/customers
 * Tạo mới customer
 */
export const createCustomer = async (req, res, next) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: "name, email and phone are required"
            });
        }

        const createdCustomer = await customerService.createCustomer({
            name,
            email,
            phone
        });

        res.status(201).json(createdCustomer);
    } catch (error) {
        next(error);
    }
};

/**
 * PUT /api/customers/:id
 * Cập nhật customer
 */
export const updateCustomer = async (req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);
        const { name, phone, active } = req.body;

        if (Number.isNaN(id)) {
            return res.status(400).json({
                message: "Invalid customer id"
            });
        }

        const updatedCustomer = await customerService.updateCustomer(id, {
            name,
            phone,
            active
        });

        if (!updatedCustomer) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json(updatedCustomer);
    } catch (error) {
        next(error);
    }
};

/**
 * DELETE /api/customers/:id
 * Xóa customer (soft delete hoặc hard delete tùy business)
 */
export const deleteCustomer = async (req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (Number.isNaN(id)) {
            return res.status(400).json({
                message: "Invalid customer id"
            });
        }

        const deleted = await customerService.deleteCustomer(id);

        if (!deleted) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

/**
 * PATCH /api/customers/:id/deactivate
 */
export const deactivateCustomer = async (req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (Number.isNaN(id)) {
            return res.status(400).json({ message: "Invalid customer id" });
        }

        const updated = await customerService.deactivateCustomer(id);

        if (!updated) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.status(200).json({ message: "Customer deactivated successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * PATCH /api/customers/:id/activate
 */
export const activateCustomer = async (req, res, next) => {
    try {
        const id = Number.parseInt(req.params.id, 10);

        if (Number.isNaN(id)) {
            return res.status(400).json({ message: "Invalid customer id" });
        }

        const updated = await customerService.activateCustomer(id);

        if (!updated) {
            return res.status(404).json({ message: "Customer not found" });
        }

        res.status(200).json({ message: "Customer activated successfully" });
    } catch (error) {
        next(error);
    }
};

/**
 * GET /api/customers/search?keyword=abc&page=0&size=10
 */
export const searchCustomers = async (req, res, next) => {
    try {
        let keyword = "";

        // ===== Defensive parse keyword =====
        if (typeof req.query.keyword === "string") {
            keyword = req.query.keyword.trim();
        }

        const page = Number.parseInt(req.query.page ?? "0", 10);
        const size = Number.parseInt(req.query.size ?? "10", 10);

        const status = req.query.status;

        if (status && !["active", "inactive"].includes(status)) {
            return res.status(400).json({
                message: "status must be active or inactive"
            });
        }

        if (!keyword) {
            return res.status(400).json({
                message: "keyword is required"
            });
        }

        const result = await customerService.searchCustomers({
            keyword,
            page,
            size,
            status
        });

        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};

