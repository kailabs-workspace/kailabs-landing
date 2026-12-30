import { describe, expect, it } from "vitest";
import { en } from "./translations/en";
import { es } from "./translations/es";

function collectKeyPaths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => {
      if (item !== null && typeof item === "object") {
        return collectKeyPaths(item, `${prefix}[${index}]`);
      }
      return [];
    });
  }

  if (value !== null && typeof value === "object") {
    const keys = Object.keys(value).sort();
    return keys.flatMap((key) => {
      const path = prefix ? `${prefix}.${key}` : key;
      const child = (value as Record<string, unknown>)[key];
      if (child !== null && typeof child === "object") {
        return [path, ...collectKeyPaths(child, path)];
      }
      return [path];
    });
  }

  return prefix ? [prefix] : [];
}

describe("i18n translation parity", () => {
  it("en.ts and es.ts have the exact same key structure", () => {
    const enPaths = collectKeyPaths(en);
    const esPaths = collectKeyPaths(es);

    expect(esPaths).toEqual(enPaths);
  });

  it("detects a missing key when one language omits an entry", () => {
    const { meta: _omitted, ...incompleteEs } = es;
    expect(collectKeyPaths(incompleteEs)).not.toEqual(collectKeyPaths(en));
  });
});
