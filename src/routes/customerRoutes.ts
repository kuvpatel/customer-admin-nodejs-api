import { Router } from "express";

import { CustomerController } from "../controllers/customerController";

import { CustomerService } from "../services/CustomerService";

import { CustomerRepository } from "../repositories/CustomerRepository";

import {
    createCustomerValidator,
    updateCustomerValidator
} from "../validators/customerValidator";

import { validationHandler } from "../middleware/ValidationHandler";


const router = Router();

const repository = new CustomerRepository();
   
const service = new CustomerService(repository);
   
const controller = new CustomerController(service);
    

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Customer management operations
 */

/**
 * @swagger
 * /api/customers:
 *   get:
 *     summary: Get all customers
 *     tags:
 *       - Customers
 *     responses:
 *       200:
 *         description: List of customers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Customer'
 */
router.get(
    "/",
    controller.getAll.bind(controller)
);


/**
 * @swagger
 * /api/customers/{id}:
 *   get:
 *     summary: Get customer by id
 *     tags:
 *       - Customers
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer id
 *     responses:
 *       200:
 *         description: Customer found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Customer'
 *
 *       404:
 *         description: Customer not found
 */
router.get(
    "/:id",
    controller.getById.bind(controller)
);


/**
 * @swagger
 * /api/customers:
 *   post:
 *     summary: Create customer
 *     tags:
 *       - Customers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateCustomerRequest'
 *
 *     responses:
 *       201:
 *         description: Customer created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Customer'
 *
 *       400:
 *         description: Validation failed
 */
router.post(
    "/",
    createCustomerValidator,
    validationHandler,
    controller.create.bind(controller)
);


/**
 * @swagger
 * /api/customers/{id}:
 *   put:
 *     summary: Update customer
 *     tags:
 *       - Customers
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer id
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateCustomerRequest'
 *
 *     responses:
 *       200:
 *         description: Customer updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Customer'
 *
 *       400:
 *         description: Validation failed
 *
 *       404:
 *         description: Customer not found
 */
router.put(
    "/:id",
    updateCustomerValidator,
    validationHandler,
    controller.update.bind(controller)
);


/**
 * @swagger
 * /api/customers/{id}:
 *   delete:
 *     summary: Delete customer
 *     tags:
 *       - Customers
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Customer id
 *
 *     responses:
 *       204:
 *         description: Customer deleted successfully
 *
 *       404:
 *         description: Customer not found
 */
router.delete(
    "/:id",
    controller.delete.bind(controller)
);


export default router;