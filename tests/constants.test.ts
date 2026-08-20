import { describe, expect, it } from "vitest";
import {
  matchesCreatedCardBasename,
  normalizeFormulaDoneProperty,
  withFirstH1,
} from "../src/constants";

describe("normalizeFormulaDoneProperty", () => {
  it("requires one explicit property value", () => {
    expect(normalizeFormulaDoneProperty(undefined)).toBeNull();
    expect(normalizeFormulaDoneProperty(false)).toBeNull();
    expect(normalizeFormulaDoneProperty(" ")).toBeNull();
  });

  it("normalizes note properties and rejects dangerous keys", () => {
    expect(normalizeFormulaDoneProperty("done")).toBe("done");
    expect(normalizeFormulaDoneProperty("note.done")).toBe("done");
    expect(normalizeFormulaDoneProperty("__proto__")).toBeNull();
    expect(normalizeFormulaDoneProperty("note.constructor")).toBeNull();
  });
});

describe("matchesCreatedCardBasename", () => {
  it("matches the exact filename and Obsidian's numeric deduplication", () => {
    expect(matchesCreatedCardBasename("New card", "New card")).toBe(true);
    expect(matchesCreatedCardBasename("New card 1", "New card")).toBe(true);
    expect(matchesCreatedCardBasename("New card 23", "New card")).toBe(true);
  });

  it("matches punctuation preserved by createFileForView", () => {
    expect(matchesCreatedCardBasename("Client?invoice", "Client?invoice")).toBe(
      true,
    );
    expect(
      matchesCreatedCardBasename("Client?invoice 1", "Client?invoice"),
    ).toBe(true);
  });

  it("rejects unrelated files that merely share the title prefix", () => {
    expect(matchesCreatedCardBasename("New card notes", "New card")).toBe(
      false,
    );
    expect(matchesCreatedCardBasename("New card 1 draft", "New card")).toBe(
      false,
    );
    expect(matchesCreatedCardBasename("anything", "")).toBe(false);
  });
});

describe("withFirstH1", () => {
  it("replaces only the first H1", () => {
    expect(withFirstH1("# Old\n\n## Detail\n\n# Later\n", "New")).toBe(
      "# New\n\n## Detail\n\n# Later\n",
    );
  });

  it("treats replacement-pattern characters as literal title text", () => {
    expect(withFirstH1("# Old\n", "$& $` $'")).toBe("# $& $` $'\n");
  });

  it("appends an H1 when none exists", () => {
    expect(withFirstH1("---\ndone: false\n---\n", "New")).toBe(
      "---\ndone: false\n---\n\n# New\n",
    );
  });
});
