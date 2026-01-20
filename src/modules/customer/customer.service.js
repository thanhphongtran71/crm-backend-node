import AppError from "../../utils/AppError.js";
import { ERROR_CODES } from "../../utils/errorCodes.js";

/**
 * Customer Service
 * Chứa toàn bộ business logic
 */

import * as customerRepository from "./customer.repository.js";

/**
 * Get customers (pagination)
 */
export const getCustomers = async ({
    page,
    size,
    status,
    sortBy,
    sortDir
}) => {
    const { customers, total } =
        await customerRepository.findCustomersWithFilter({
            page,
            size,
            status,
            sortBy,
            sortDir
        });

    return {
        data: customers,
        page,
        size,
        totalElements: total,
        totalPages: Math.ceil(total / size)
    };
};


/**
 * Get customer by id
 */
export const getCustomerById = async (id) => {
    return customerRepository.findCustomerById(id);
};

/**
 * Create new customer
 */
export const createCustomer = async ({ name, email, phone }) => {
    // Business rule: email phải unique
    const existing = await customerRepository.findCustomerByEmail(email);
    if (existing) {
        const e = ERROR_CODES.CUSTOMER_EMAIL_EXISTS;
        throw new AppError(e.message, e.statusCode, e.code);
    }

    return customerRepository.createCustomer({
        name,
        email,
        phone
    });
};

/**
 * Update customer
 */
export const updateCustomer = async (id, updateData) => {
    const customer = await customerRepository.findCustomerById(id);
    if (!customer) {
        return null;
    }

    return customerRepository.updateCustomer(id, updateData);
};

/**
 * Delete customer
 * (hard delete – có thể đổi sang soft delete sau)
 */
export const deleteCustomer = async (id) => {
    const customer = await customerRepository.findCustomerById(id);
    if (!customer) {
        return false;
    }

    await customerRepository.deleteCustomer(id);
    return true;
};

export const deactivateCustomer = async (id) => {
    const customer = await customerRepository.findCustomerById(id);

    if (!customer) {
        return false;
    }

    if (!customer.active) {
        // đã inactive rồi → idempotent
        return true;
    }

    return customerRepository.updateActiveStatus(id, false);
};

export const activateCustomer = async (id) => {
    const customer = await customerRepository.findCustomerById(id);

    if (!customer) {
        return false;
    }

    if (customer.active) {
        return true;
    }

    return customerRepository.updateActiveStatus(id, true);
};

/**
 * Search customers by keyword (name / email / phone)
 */
/**
 * Search customers by keyword (name / email / phone)
 */
export const searchCustomers = async ({
    keyword,
    status,
    page,
    size,
}) => {
    const offset = page * size;
    const limit = size;

    const { customers, total } =
        await customerRepository.searchCustomers({
            keyword,
            status,
            offset,
            limit,
        });

    return {
        data: customers,
        page,
        size,
        totalElements: total,
        totalPages: Math.ceil(total / size),
    };
};
