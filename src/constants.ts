/** Column label used when an entry has no value for the groupBy property. */
export const NO_VALUE_COLUMN = "(No value)";

/** Frontmatter property that controls card ordering within a column. */
export const ORDER_PROPERTY = "kanban_order";

/** Key used by BasesViewConfig.set/get to persist column order in the .base file. */
export const CONFIG_KEY_COLUMNS = "boardColumns";

/** Key used by BasesViewConfig.set/get to persist collapsed column state. */
export const CONFIG_KEY_COLLAPSED_COLUMNS = "collapsedColumns";

/** Key used by BasesViewConfig.set/get to persist custom tag colors in the .base file. */
export const CONFIG_KEY_TAG_COLORS = "tagColors";

/** Key used by BasesViewConfig.set/get to persist card click behavior in the .base file. */
export const CONFIG_KEY_OPEN_BEHAVIOR = "cardOpenBehavior";

/** Key used by BasesViewConfig.set/get to persist column colors in the .base file. */
export const CONFIG_KEY_COLUMN_COLORS = "columnColors";

/** Key used by BasesViewConfig.set/get to persist per-column WIP limits. */
export const CONFIG_KEY_WIP_LIMITS = "wipLimits";

/** Key used by BasesViewConfig.set/get to persist card cover property key in the .base file. */
export const CONFIG_KEY_COVER_PROPERTY = "cardCoverProperty";

/** Key used by BasesViewConfig.set/get to persist if new cards should be added to the top in the .base file. */
export const CONFIG_KEY_ADD_TO_TOP = "newCardsToTop";

/** Frontmatter property set to true when a formula-grouped card moves to Done. */
export const CONFIG_KEY_FORMULA_DONE_PROPERTY = "formulaDoneProperty";

/**
 * Regex matching characters that are invalid in file/folder names.
 * Used when sanitizing user input before creating vault items.
 */
export const UNSAFE_FILENAME_CHARS = /[\\/:*?"<>|]/g;

/**
 * Sanitize a string for use as a file or folder name by stripping
 * characters that are not allowed on common operating systems.
 */
export function sanitizeFilename(name: string): string {
  return name.replace(UNSAFE_FILENAME_CHARS, "");
}

export function normalizeFormulaDoneProperty(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const property = value.trim();
  const normalized = property.startsWith("note.")
    ? property.slice(5)
    : property;
  if (normalized === "__proto__" || normalized === "constructor") return null;
  return normalized;
}

/** Match the filename created for a title, including Obsidian's numeric suffix. */
export function matchesCreatedCardBasename(
  basename: string,
  expected: string,
): boolean {
  if (!expected) return false;
  if (basename === expected) return true;
  if (!basename.startsWith(`${expected} `)) return false;
  return /^\d+$/.test(basename.slice(expected.length + 1));
}

/** Replace the first H1, or append one when the note has none. */
export function withFirstH1(content: string, title: string): string {
  return /^#\s.*$/m.test(content)
    ? content.replace(/^#\s.*$/m, () => `# ${title}`)
    : `${content.replace(/\s+$/, "")}\n\n# ${title}\n`;
}
