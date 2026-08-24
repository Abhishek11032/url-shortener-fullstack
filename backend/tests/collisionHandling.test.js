const { generateShortCode } = require("../src/services/link.service");

describe("Collision Handling", () => {
  test("should generate mostly unique codes", () => {
    const generated = new Set();

    for (let i = 0; i < 1000; i++) {
      generated.add(generateShortCode());
    }

    expect(generated.size).toBeGreaterThan(950);
  });
});