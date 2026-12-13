import { expect, test } from "vitest";
import { appliedFilterNodeFromJSON } from "../models/applied-filter-node.js";

// The server stores a scope sent as `filters` ids by id alone.
test("a filter node stored by id alone is read", () => {
  const result = appliedFilterNodeFromJSON(JSON.stringify({ id: "kb-1" }));
  expect(result.ok).toBe(true);
  if (result.ok) expect(result.value).toEqual({ id: "kb-1" });
});
