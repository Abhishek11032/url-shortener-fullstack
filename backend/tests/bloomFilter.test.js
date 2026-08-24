const BloomFilter = require("../src/utils/bloomFilter");

describe("Bloom Filter", () => {
  test("should return true for added value", () => {
    const filter = new BloomFilter();

    filter.add("abcd");

    expect(filter.contains("abcd")).toBe(true);
  });

  test("should return false for non-added value", () => {
    const filter = new BloomFilter();

    expect(filter.contains("xyz1")).toBe(false);
  });
});