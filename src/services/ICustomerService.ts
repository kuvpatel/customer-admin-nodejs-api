import { Customer } from "../models/Customer";
import { CreateCustomerRequest } from "../dtos/createCustomerRequest";
import { UpdateCustomerRequest } from "../dtos/updateCustomerRequest";

export interface ICustomerService {

    getAll(): Promise<Customer[]>;

    getById(id: number): Promise<Customer>;

    create(request: CreateCustomerRequest): Promise<Customer>;

    update(id: number, request: UpdateCustomerRequest): Promise<Customer>;

    delete(id: number): Promise<void>;
}