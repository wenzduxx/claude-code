import { describe, expect, it } from "bun:test";
import { safeJoinLines, EndTruncatingAccumulator } from "./stringUtils";

describe("stringUtils", () => {
  describe("safeJoinLines", () => {
    it("joins strings normally when under maxSize", () => {
      expect(safeJoinLines(["a", "b", "c"], ",")).toBe("a,b,c");
      expect(safeJoinLines(["hello", "world"], " ")).toBe("hello world");
      expect(safeJoinLines([], ",")).toBe("");
    });

    it("truncates with the marker when exceeding maxSize", () => {
      const lines = ["hello", "world", "this", "is", "a", "test"];

      // "hello,world" is 11 chars. Limit is 14.
      // "this" makes it 16 chars. So we truncate at the end of "world" and add marker.
      expect(safeJoinLines(["hello", "world", "this"], ",", 14)).toBe("hello,world...[truncated]");

      // For size = 25
      // "hello,world,this,is,a" is 21 chars.
      // "test" adds ",test" (5 chars), making it 26 chars > 25.
      expect(safeJoinLines(lines, ",", 25)).toBe("hello,world,this,is,a...[truncated]");

      // For size = 26, it should exactly fit "hello,world,this,is,a,test"
      expect(safeJoinLines(lines, ",", 26)).toBe("hello,world,this,is,a,test");
    });
  });

  describe("EndTruncatingAccumulator", () => {
    it("accumulates strings within limit", () => {
      const acc = new EndTruncatingAccumulator(20);
      acc.append("hello");
      acc.append(" ");
      acc.append("world");

      expect(acc.toString()).toBe("hello world");
      expect(acc.length).toBe(11);
      expect(acc.totalBytes).toBe(11);
      expect(acc.truncated).toBe(false);
    });

    it("accumulates Buffers within limit", () => {
      const acc = new EndTruncatingAccumulator(20);
      acc.append(Buffer.from("hello"));
      expect(acc.toString()).toBe("hello");
      expect(acc.length).toBe(5);
    });

    it("truncates correctly when exceeding maxSize", () => {
      const acc = new EndTruncatingAccumulator(10);
      acc.append("hello");
      acc.append(" world");
      acc.append(" extra");

      expect(acc.toString()).toBe("hello worl\n... [output truncated - 0KB removed]");
      expect(acc.length).toBe(10);
      expect(acc.totalBytes).toBe(17);
      expect(acc.truncated).toBe(true);
    });

    it("clears its state", () => {
      const acc = new EndTruncatingAccumulator(10);
      acc.append("hello");
      acc.clear();

      expect(acc.toString()).toBe("");
      expect(acc.length).toBe(0);
      expect(acc.totalBytes).toBe(0);
      expect(acc.truncated).toBe(false);
    });
  });
});
