export const customerSchemas = {

    Customer: {
        type: "object",
        properties: {

            id: {
                type: "integer",
                example: 1
            },

            firstName: {
                type: "string",
                example: "John"
            },

            lastName: {
                type: "string",
                example: "Smith"
            },

            email: {
                type: "string",
                example: "john.smith@test.com"
            },

            createdDate: {
                type: "string",
                format: "date-time"
            },

            modifiedDate: {
                type: "string",
                format: "date-time",
                nullable: true
            },

            isActive: {
                type: "boolean",
                example: true
            }
        }
    },


    CreateCustomerRequest: {

        type: "object",

        required: [
            "firstName",
            "lastName",
            "email"
        ],

        properties: {

            firstName: {
                type: "string",
                example: "John"
            },

            lastName: {
                type: "string",
                example: "Smith"
            },

            email: {
                type: "string",
                example: "john.smith@test.com"
            }
        }
    },


    UpdateCustomerRequest: {

        type: "object",

        required: [
            "firstName",
            "lastName",
            "email",
            "isActive"
        ],

        properties: {

            firstName: {
                type: "string",
                example: "John"
            },

            lastName: {
                type: "string",
                example: "Smith"
            },

            email: {
                type: "string",
                example: "john.smith@test.com"
            },

            isActive: {
                type: "boolean",
                example: true
            }
        }
    }
};