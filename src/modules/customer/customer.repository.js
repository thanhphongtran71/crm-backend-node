/**
 * Customer Repository
 * Làm việc trực tiếp với SQL Server
 */

import { poolPromise } from "../../config/db.js";

export const findCustomersWithFilter = async ({
    page,
    size,
    status,
    sortBy,
    sortDir
}) => {
    const pool = await poolPromise;
    const offset = page * size;

    // ===== Dynamic WHERE =====
    let whereClause = "WHERE deleted_at IS NULL";
    if (status === "active") whereClause += " AND active = 1";
    if (status === "inactive") whereClause += " AND active = 0";

    // ===== Safe ORDER BY =====
    const allowedSortBy = {
        created_at: "created_at",
        name: "name"
    };
    const orderBy = allowedSortBy[sortBy] || "id";
    const direction = sortDir === "asc" ? "ASC" : "DESC";

    const dataResult = await pool.request()
        .input("offset", offset)
        .input("size", size)
        .query(`
            SELECT id, name, email, phone, active, created_at
            FROM customers
            ${whereClause}
            ORDER BY ${orderBy} ${direction}
            OFFSET @offset ROWS
            FETCH NEXT @size ROWS ONLY
        `);

    const countResult = await pool.request()
        .query(`
            SELECT COUNT(*) AS total
            FROM customers
            ${whereClause}
        `);

    return {
        customers: dataResult.recordset,
        total: countResult.recordset[0].total
    };
};


/**
 * Find customers with pagination
 */
export const findCustomers = async ({ page, size }) => {
    const pool = await poolPromise;
    const offset = page * size;

    const dataResult = await pool.request()
        .input("offset", offset)
        .input("size", size)
        .query(`
            SELECT id, name, email, phone, active, created_at
            FROM customers
            ORDER BY id
            OFFSET @offset ROWS
            FETCH NEXT @size ROWS ONLY
        `);

    const countResult = await pool.request()
        .query(`SELECT COUNT(*) AS total FROM customers`);

    return {
        customers: dataResult.recordset,
        total: countResult.recordset[0].total
    };
};

/**
 * Find customer by id
 */
export const findCustomerById = async (id) => {
    const pool = await poolPromise;

    const result = await pool.request()
        .input("id", id)
        .query(`
            SELECT id, name, email, phone, active, created_at
            FROM customers
            WHERE id = @id AND deleted_at IS NULL
        `);

    return result.recordset[0] || null;
};

/**
 * Find customer by email
 */
export const findCustomerByEmail = async (email) => {
    const pool = await poolPromise;

    const result = await pool.request()
        .input("email", email)
        .query(`
            SELECT id
            FROM customers
            WHERE email = @email
        `);

    return result.recordset[0] || null;
};

/**
 * Create customer
 */
export const createCustomer = async ({ name, email, phone }) => {
    const pool = await poolPromise;

    const result = await pool.request()
        .input("name", name)
        .input("email", email)
        .input("phone", phone)
        .query(`
            INSERT INTO customers (name, email, phone, active)
            OUTPUT INSERTED.*
            VALUES (@name, @email, @phone, 1)
        `);

    return result.recordset[0];
};

/**
 * Update customer
 * Tự động set updated_at = SYSDATETIME()
 */
export const updateCustomer = async (id, { name, phone, active }) => {
    const pool = await poolPromise;

    const result = await pool.request()
        .input("id", id)
        .input("name", name ?? null)
        .input("phone", phone ?? null)
        .input("active", active ?? null)
        .query(`
            UPDATE customers
            SET
                name = COALESCE(@name, name),
                phone = COALESCE(@phone, phone),
                active = COALESCE(@active, active),
                updated_at = SYSDATETIME()
            WHERE id = @id;

            SELECT *
            FROM customers
            WHERE id = @id;
        `);

    return result.recordset[0] || null;
};


/**
 * Delete customer (hard delete)
 */
export const deleteCustomer = async (id) => {
    const pool = await poolPromise;

    await pool.request()
        .input("id", id)
        .query(`
            DELETE FROM customers
            WHERE id = @id
        `);
};

/**
 * @returns {boolean} true nếu update thành công
 */
export const updateActiveStatus = async (id, active) => {
    const pool = await poolPromise;

    const result = await pool.request()
        .input("id", id)
        .input("active", active)
        .query(`
            UPDATE customers
            SET
                active = @active,
                updated_at = SYSDATETIME()
            WHERE id = @id
              AND deleted_at IS NULL;

            SELECT @@ROWCOUNT AS affectedRows;
        `);

    return result.recordset[0].affectedRows > 0;
};

/**
 * Search customers
 */
export const searchCustomers = async ({
    keyword,
    status,
    offset,
    limit,
}) => {
    const pool = await poolPromise;

    let whereClause = `
        (name LIKE @keyword
        OR email LIKE @keyword
        OR phone LIKE @keyword)
    `;

    if (status === "active") {
        whereClause += " AND active = 1";
    }

    if (status === "inactive") {
        whereClause += " AND active = 0";
    }

    const dataResult = await pool.request()
        .input("keyword", `%${keyword}%`)
        .input("offset", Number(offset))
        .input("limit", Number(limit))
        .query(`
            SELECT *
            FROM customers
            WHERE ${whereClause}
            ORDER BY id DESC
            OFFSET @offset ROWS
            FETCH NEXT @limit ROWS ONLY
        `);

    const countResult = await pool.request()
        .input("keyword", `%${keyword}%`)
        .query(`
            SELECT COUNT(*) AS total
            FROM customers
            WHERE ${whereClause}
        `);

    return {
        customers: dataResult.recordset,
        total: countResult.recordset[0].total,
    };
};

