import { localizedUrl, robotsContent } from "@/components/shared/seo";
import { routes } from "@/content/routes";

describe("localizedUrl", () => {
  it("should be able to build URLs without a prefix for the default locale", () => {
    expect(localizedUrl("pt", "/")).toBe("http://localhost:3000");
    expect(localizedUrl("pt", routes.schedule)).toBe(
      "http://localhost:3000/horarios",
    );
  });

  it("should be able to prefix other locales", () => {
    expect(localizedUrl("en", "/")).toBe("http://localhost:3000/en");
    expect(localizedUrl("es", routes.saintAnthony)).toBe(
      "http://localhost:3000/es/santo-antonio",
    );
  });
});

describe("robotsContent", () => {
  it("should be able to index regular pages in an indexable environment", () => {
    expect(robotsContent(false, true)).toBe(
      "index, follow, max-image-preview:large",
    );
    expect(robotsContent(true, true)).toBe("noindex, follow");
  });

  it("should not be able to index any page outside production", () => {
    expect(robotsContent(false, false)).toBe("noindex, nofollow");
    expect(robotsContent(true, false)).toBe("noindex, nofollow");
  });
});
