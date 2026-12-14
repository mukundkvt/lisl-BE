import assert from "node:assert/strict";
import test from "node:test";
import {
  getAadhaarLast4,
  getUserAadhaarLast4,
  maskAadhaarNumber,
} from "../utils/aadhaar.js";

test("extracts last four digits from a 12-digit number with whitespace", () => {
  assert.equal(getAadhaarLast4("1234 5678 9012"), "9012");
});

test("extracts last four digits from a masked Aadhaar value", () => {
  assert.equal(getAadhaarLast4("XXXXXXXX9012"), "9012");
});

test("does not treat blank or malformed values as Aadhaar", () => {
  assert.equal(getAadhaarLast4("   "), "");
  assert.equal(getAadhaarLast4("12345678901"), "");
  assert.equal(maskAadhaarNumber("1234 5678 901"), null);
});

test("uses address proof as fallback only when its type is Aadhaar", () => {
  assert.equal(
    getUserAadhaarLast4({
      aadhaar_number: " ",
      addressProof: { type: " Aadhaar ", number: "XXXXXXXX9012" },
    }),
    "9012",
  );
  assert.equal(
    getUserAadhaarLast4({
      aadhaar_number: " ",
      addressProof: { type: "passport", number: "XXXXXXXX9012" },
    }),
    "",
  );
});

test("masks valid Aadhaar input and rejects invalid input", () => {
  assert.equal(maskAadhaarNumber("1234 5678 9012"), "XXXXXXXX9012");
  assert.equal(maskAadhaarNumber("12345678901"), null);
});
