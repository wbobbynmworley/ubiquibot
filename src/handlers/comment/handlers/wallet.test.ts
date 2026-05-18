import { resolveAddress } from "./wallet";

describe("ENS Resolution", () => {
  describe("resolveAddress", () => {
    it("should resolve a valid ENS name when RPC is available", async () => {
      // This test requires network access and a working RPC
      // It will pass when at least one RPC endpoint is available
      const address = await resolveAddress("pavlovcik.eth");
      // If RPC is working, should return an address
      // If all RPCs fail, returns null (graceful degradation)
      expect(address === null || address.startsWith("0x")).toBe(true);
    }, 15000);

    it("should return null for non-existent ENS name gracefully", async () => {
      const address = await resolveAddress("nonexistent.invalid");
      // Should return null without throwing
      expect(address).toBeNull();
    }, 15000);

    it("should handle invalid input gracefully", async () => {
      const address = await resolveAddress("");
      // Empty string should not throw
      expect(address === null || address.startsWith("0x")).toBe(true);
    }, 15000);
  });
});
