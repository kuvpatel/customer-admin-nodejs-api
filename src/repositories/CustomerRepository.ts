import * as sql from "mssql";
import { getConnection } from "../config/database";

import { Customer } from "../models/Customer";
import { CreateCustomerRequest } from "../dtos/createCustomerRequest";
import { UpdateCustomerRequest } from "../dtos/updateCustomerRequest";

import { ICustomerRepository } from "./ICustomerRepository";

export class CustomerRepository implements ICustomerRepository {

    async getAll(): Promise<Customer[]> {

        const pool = await getConnection();

        const result = await pool.request().query(`
            SELECT
                Id,
                FirstName,
                LastName,
                Email,
                CreatedDate,
                ModifiedDate,
                IsActive
            FROM Customers
            ORDER BY LastName, FirstName
        `);

        return result.recordset.map(row => ({
            id: row.Id,
            firstName: row.FirstName,
            lastName: row.LastName,
            email: row.Email,
            createdDate: row.CreatedDate,
            modifiedDate: row.ModifiedDate,
            isActive: row.IsActive
        }));
    }

    async getById(id: number): Promise<Customer | null> {

        const pool = await getConnection();

        const result = await pool
            .request()
            .input("Id", sql.Int, id)
            .query(`
                SELECT
                    Id,
                    FirstName,
                    LastName,
                    Email,
                    CreatedDate,
                    ModifiedDate,
                    IsActive
                FROM Customers
                WHERE Id = @Id
            `);

        if (result.recordset.length === 0) {
            return null;
        }

        const row = result.recordset[0];

        return {
            id: row.Id,
            firstName: row.FirstName,
            lastName: row.LastName,
            email: row.Email,
            createdDate: row.CreatedDate,
            modifiedDate: row.ModifiedDate,
            isActive: row.IsActive
        };
    }

    async create(customer: CreateCustomerRequest): Promise<number> {

        const pool = await getConnection();

        const result = await pool
            .request()
            .input("FirstName", sql.NVarChar(50), customer.firstName)
            .input("LastName", sql.NVarChar(50), customer.lastName)
            .input("Email", sql.NVarChar(255), customer.email)
            .query(`
                INSERT INTO Customers
                (
                    FirstName,
                    LastName,
                    Email
                )
                VALUES
                (
                    @FirstName,
                    @LastName,
                    @Email
                );

                SELECT CAST(SCOPE_IDENTITY() AS INT) AS Id;
            `);

        return result.recordset[0].Id;
    }

    async update(id: number, customer: UpdateCustomerRequest): Promise<boolean> {

        const pool = await getConnection();

        const result = await pool
            .request()
            .input("Id", sql.Int, id)
            .input("FirstName", sql.NVarChar(50), customer.firstName)
            .input("LastName", sql.NVarChar(50), customer.lastName)
            .input("Email", sql.NVarChar(255), customer.email)
            .input("IsActive", sql.Bit, customer.isActive)
            .query(`
                UPDATE Customers
                SET
                    FirstName = @FirstName,
                    LastName = @LastName,
                    Email = @Email,
                    IsActive = @IsActive,
                    ModifiedDate = GETDATE()
                WHERE Id = @Id
            `);

        return result.rowsAffected[0] > 0;
    }

    async delete(id: number): Promise<boolean> {

        const pool = await getConnection();

        const result = await pool
            .request()
            .input("Id", sql.Int, id)
            .query(`
                DELETE
                FROM Customers
                WHERE Id = @Id
            `);

        return result.rowsAffected[0] > 0;
    }

}