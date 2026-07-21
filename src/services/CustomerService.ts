import  { Customer } from "../models/Customer";

import { CreateCustomerRequest } from "../dtos/createCustomerRequest";
import { UpdateCustomerRequest } from "../dtos/updateCustomerRequest";

import { ICustomerService } from "./ICustomerService";
import { ICustomerRepository } from "../repositories/ICustomerRepository";
import { AppError } from "../middleware/appError";


export class CustomerService implements ICustomerService {

    constructor(
        private readonly customerRepository: ICustomerRepository
    ) {}


    async getAll(): Promise<Customer[]> {

        return await this.customerRepository.getAll();

    }

    async getById(id: number): Promise<Customer> {

        const customer =
            await this.customerRepository.getById(id);

        if (!customer) {

            throw new AppError(
                "Customer not found",
                404
            );

        }

        return customer;
    }

    async create(
        request: CreateCustomerRequest
    ): Promise<Customer> {


        const id =
            await this.customerRepository.create(request);


        const customer =
            await this.customerRepository.getById(id);


        if (!customer) {

            throw new AppError(
                "Customer could not be created",
                500
            );

        }

        return customer;

    }

    async update(
        id: number,
        request: UpdateCustomerRequest
    ): Promise<Customer> {

        const exists =
            await this.customerRepository.getById(id);

        if (!exists) {
            throw new AppError(
                "Customer not found",
                404
            );
        }

        await this.customerRepository.update(
            id,
            request
        );

        const updatedCustomer =
            await this.customerRepository.getById(id);

        if (!updatedCustomer) {
            throw new AppError(
                "Customer could not be retrieved after update",
                500
            );
        }

        return updatedCustomer;
    }

    async delete(id: number): Promise<void> {

        const deleted =
            await this.customerRepository.delete(id);


        if (!deleted) {

            throw new AppError(
                "Customer not found",
                404
            );

        }
    }

}