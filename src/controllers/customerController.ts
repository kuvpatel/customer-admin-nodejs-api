import { Request, Response, NextFunction } from "express";

import { ICustomerService } from "../services/ICustomerService";

import { CreateCustomerRequest } from "../dtos/createCustomerRequest";
import { UpdateCustomerRequest } from "../dtos/updateCustomerRequest";

export class CustomerController {

    constructor(
        private readonly customerService: ICustomerService
    ) {}

    async getAll(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const customers =
                await this.customerService.getAll();

            res.json(customers);

        }
        catch(error) {
            next(error);
        }
    }

    async getById(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const id = Number(req.params.id);

            const customer =
                await this.customerService.getById(id);

            res.json(customer);

        }
        catch(error) {
            next(error);
        }
    }

    async create(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const request =
                req.body as CreateCustomerRequest;


            const customer =
                await this.customerService.create(request);


            res
                .status(201)
                .json(customer);

        }
        catch(error) {
            next(error);
        }
    }

    async update(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const id =
                Number(req.params.id);


            const request =
                req.body as UpdateCustomerRequest;


            const customer =
                await this.customerService.update(
                    id,
                    request
                );


            res.json(customer);

        }
        catch(error) {
            next(error);
        }
    }

    async delete(
        req: Request,
        res: Response,
        next: NextFunction
    ) {

        try {

            const id =
                Number(req.params.id);


            await this.customerService.delete(id);


            res.status(204).send();

        }
        catch(error) {
            next(error);
        }
    }
}