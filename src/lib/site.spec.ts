import { isIndexableEnvironment } from "@/lib/site";

describe("isIndexableEnvironment", () => {
  it("should be able to index production and builds without a deploy environment", () => {
    expect(isIndexableEnvironment("production")).toBe(true);
    expect(isIndexableEnvironment(undefined)).toBe(true);
  });

  it("should not be able to index development and staging", () => {
    expect(isIndexableEnvironment("development")).toBe(false);
    expect(isIndexableEnvironment("staging")).toBe(false);
  });

  it("should not be able to index production while indexing is switched off", () => {
    expect(isIndexableEnvironment("production", "false")).toBe(false);
    expect(isIndexableEnvironment("production", "true")).toBe(true);
  });
});
