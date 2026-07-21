import { Customer } from "../models/Customer";

import { CreateCustomerRequest } from "../dtos/createCustomerRequest";
import { UpdateCustomerRequest } from "../dtos/updateCustomerRequest";

export interface ICustomerRepository {

    getAll(): Promise<Customer[]>;

    getById(id: number): Promise<Customer | null>;

    create(customer: CreateCustomerRequest): Promise<number>;

    update(id: number, customer: UpdateCustomerRequest): Promise<boolean>;

    delete(id: number): Promise<boolean>;
}