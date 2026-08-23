require("dotenv").config();

const app = require("./src/app");

const {
  loadBloomFilter,
} = require("./src/services/link.service");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await loadBloomFilter();

    app.listen(PORT, () => {
      console.log(
        `Server running on port ${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Server startup failed:",
      error
    );

    process.exit(1);
  }
};

startServer();