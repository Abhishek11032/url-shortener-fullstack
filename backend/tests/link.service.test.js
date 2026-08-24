const {
  generateShortCode,
} = require("../src/services/link.service");

describe("Short Code Generation", () => {
  test("should generate 4 character code", () => {
    const code = generateShortCode();

    expect(code.length).toBe(4);
  });

  test("should generate string", () => {
    const code = generateShortCode();

    expect(typeof code).toBe("string");
  });
});