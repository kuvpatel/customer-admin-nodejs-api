import swaggerJsdoc from "swagger-jsdoc";
import { customerSchemas } from "./schemas";
import { OpenAPIV3 } from "openapi-types";

const options: swaggerJsdoc.Options = {

    definition: {

        openapi: "3.0.0",

        info: {
            title: "Customer Admin API",
            version: "1.0.0",
            description: "REST API for managing customers"
        },

        servers: [
            {
                url: "http://localhost:3000"
            }
        ],

        components: {
            schemas: customerSchemas
        }
    },

    apis: [
        "./src/routes/*.ts"
    ]
};


export const swaggerSpec =
    swaggerJsdoc(options) as OpenAPIV3.Document;