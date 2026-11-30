// Load environment variables from the .env file
require("dotenv").config();

const { connectDatabase, disconnectDatabase } = require("../config/database");
const conditions = require("../data/conditions");
const Condition = require("../models/condition.model");
const { validateConditionCatalog } = require("../utils/catalog");
// Seed condition data into the MongoDB database
async function seedConditions() {
  // Validate the condition catalog before processing
  validateConditionCatalog(conditions);
    // Connect to the MongoDB database
  await connectDatabase(process.env.MONGODB_URI);
// Prepare database operations for all conditions
  const operations = conditions.map((condition) => ({
    updateOne: {
      filter: { slug: condition.slug },
      update: { $set: condition },
      upsert: true,
    },
  }));

  const result = await Condition.bulkWrite(operations);
  // Execute all operations in a single bulk database request
  console.log(
    `Condition catalog ready: ${result.upsertedCount} added, ${result.modifiedCount} updated.`,
  );
}

seedConditions()
  .catch((error) => {
    console.error(`Condition seed failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(disconnectDatabase);
