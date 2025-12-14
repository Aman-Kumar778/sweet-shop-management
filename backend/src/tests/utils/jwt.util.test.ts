import { generateToken, verifyToken } from "../../utils/jwt.util";

describe("JWT Utility", () => {
  it("should generate a valid JWT token", () => {
    const token = generateToken({
      id: 1,
      role: "user",
    });

    expect(typeof token).toBe("string");
  });

  it("should verify a valid token and return payload", () => {
    const payload = { id: 1, role: "admin" };

    const token = generateToken(payload);
    const decoded = verifyToken(token);

    expect(decoded.id).toBe(payload.id);
    expect(decoded.role).toBe(payload.role);
  });

  it("should throw error for invalid token", () => {
    expect(() => verifyToken("invalid.token.here")).toThrow();
  });
});
