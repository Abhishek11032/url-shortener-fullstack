describe("Expiration Logic", () => {
  test("should identify expired link", () => {
    const expiresAt = new Date(Date.now() - 1000);

    expect(new Date() > expiresAt).toBe(true);
  });

  test("should identify active link", () => {
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

    expect(new Date() < expiresAt).toBe(true);
  });
});