const { generateShortCode } = require("./services/link.service");
const fs = require("fs");

const results = [];

const runStressTest = (count) => {
  const generatedCodes = new Set();

  let collisions = 0;

  for (let i = 0; i < count; i++) {
    const code = generateShortCode();

    if (generatedCodes.has(code)) {
      collisions++;
    } else {
      generatedCodes.add(code);
    }
  }

  const result = {
    generatedCodes: count,
    uniqueCodes: generatedCodes.size,
    collisions,
    collisionRate: `${(
      (collisions / count) *
      100
    ).toFixed(4)}%`,
  };

  results.push(result);

  console.log("================================");
  console.log(`Generated Codes : ${count}`);
  console.log(`Unique Codes    : ${generatedCodes.size}`);
  console.log(`Collisions      : ${collisions}`);
  console.log(`Collision Rate  : ${result.collisionRate}`);
  console.log("================================");
};

runStressTest(1000);
runStressTest(5000);
runStressTest(10000);
runStressTest(50000);

fs.writeFileSync(
  "stress-test-results.json",
  JSON.stringify(results, null, 2)
);

console.log(
  "Stress test results saved to stress-test-results.json"
);