import { expect, test } from "vitest";
import { formatDate } from "./formatDate";

test("a missing or broken time shows nothing instead of Invalid Date", () => {
  expect(formatDate()).toBe("");
  expect(formatDate("")).toBe("");
  expect(formatDate("not a date")).toBe("");
});

test("a stored time is shown with its day", () => {
  expect(formatDate("2024-03-05T12:00:00.000Z")).toContain("Mar 5, 2024");
});
