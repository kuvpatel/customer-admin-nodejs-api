import app from "./app";
import { getConnection } from "./config/database";

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await getConnection();

    console.log("Connected to SQL Server");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start application");
    console.error(err);
    process.exit(1);
  }
}

start();