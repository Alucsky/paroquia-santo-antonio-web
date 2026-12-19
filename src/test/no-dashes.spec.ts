import fs from "node:fs";
import path from "node:path";

// The site copy never uses the em dash or the en dash. Use a comma, a period,
// a colon or a word instead ("8:00 às 11:45", "1949-1999").
const DASHES = /[—–]/;

const root = path.resolve(__dirname, "../..");

function listFiles(directory: string, extensions: string[]): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listFiles(fullPath, extensions);
    return extensions.some((extension) => entry.name.endsWith(extension))
      ? [fullPath]
      : [];
  });
}

function linesWithDashes(file: string): string[] {
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .flatMap((line, index) =>
      DASHES.test(line)
        ? [`${path.relative(root, file)}:${index + 1}: ${line.trim()}`]
        : [],
    );
}

describe("site copy", () => {
  it("should not be able to use an em dash or en dash in the translations", () => {
    const files = listFiles(path.join(root, "public/locales"), [".json"]);

    expect(files.length).toBeGreaterThan(0);
    expect(files.flatMap(linesWithDashes)).toEqual([]);
  });

  it("should not be able to use an em dash or en dash in the content and components", () => {
    const files = listFiles(path.join(root, "src"), [".ts", ".tsx"]).filter(
      (file) => !/\.spec\.tsx?$/.test(file),
    );

    expect(files.length).toBeGreaterThan(0);
    expect(files.flatMap(linesWithDashes)).toEqual([]);
  });
});
