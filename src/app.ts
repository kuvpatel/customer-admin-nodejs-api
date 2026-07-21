import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import swaggerUi from "swagger-ui-express";

import { swaggerSpec } from "./swagger/swagger";

import customerRoutes from "./routes/customerRoutes";

dotenv.config();

const app = express();

app.use(cors());

app.use(helmet());

app.use(express.json());

console.log("Registering Swagger...");

console.log(JSON.stringify(swaggerSpec, null, 2));

console.log(
    JSON.stringify((swaggerSpec as any).components, null, 2)
);

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

app.get("/", (_, res) => {

    res.json({
        message: "Customer Admin API"
    });

});

app.use(
    "/api/customers",
    customerRoutes
);

export default app;