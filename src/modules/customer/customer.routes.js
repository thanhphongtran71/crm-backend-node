import express from "express";
import {
    getCustomers,
    searchCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    deactivateCustomer,
    activateCustomer
} from "./customer.controller.js";

const router = express.Router();

// /search PHẢI ĐẶT TRƯỚC /:id
// → nếu không Express sẽ hiểu search là id
/**
 * SEARCH
 */
router.get("/search", searchCustomers);

// ===== QUERY =====
router.get("/", getCustomers);
router.get("/:id", getCustomerById);

// ===== COMMAND =====
router.post("/", createCustomer);
router.put("/:id", updateCustomer);

// ===== STATUS =====
router.patch("/:id/deactivate", deactivateCustomer);
router.patch("/:id/activate", activateCustomer);

// ===== DELETE =====
router.delete("/:id", deleteCustomer);

export default router;
