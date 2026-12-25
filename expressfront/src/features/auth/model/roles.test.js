import { normalizeRole, roleHomePath } from "./roles";

describe("role normalization", () => {
  test.each([
    ["admin", "admin"],
    ["ADMIN", "admin"],
    ["ROLE_ADMIN", "admin"],
    ["role_admin", "admin"],
    ["ROLE_SUPERVISEUR", "superviseur"],
    ["ROLE_AGENT", "agent"],
    ["ROLE_PATIENT", "patient"],
  ])("normalizes %s to %s", (role, expected) => {
    expect(normalizeRole(role)).toBe(expected);
  });

  test("maps Spring-style admin roles to the admin dashboard", () => {
    expect(roleHomePath("ROLE_ADMIN")).toBe("/admin");
  });

  test("does not map unknown roles to a dashboard", () => {
    expect(normalizeRole("ROLE_UNKNOWN")).toBeNull();
    expect(roleHomePath("ROLE_UNKNOWN")).toBe("/");
  });
});
