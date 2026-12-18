export const getAadhaarLast4 = (value) => {
  const normalized = String(value ?? "").replace(/\s/g, "");
  if (/^\d{12}$/.test(normalized)) return normalized.slice(-4);

  const maskedMatch = normalized.match(/^X{8}(\d{4})$/i);
  return maskedMatch?.[1] || "";
};

export const getUserAadhaarLast4 = (user) => {
  const aadhaarLast4 = getAadhaarLast4(user?.aadhaar_number);
  if (aadhaarLast4) return aadhaarLast4;

  if (String(user?.addressProof?.type || "").trim().toLowerCase() !== "aadhaar") {
    return "";
  }

  return getAadhaarLast4(user.addressProof.number);
};

export const maskAadhaarNumber = (value) => {
  const normalized = String(value ?? "").replace(/\s/g, "");
  if (!/^\d{12}$/.test(normalized)) return null;
  return `XXXXXXXX${normalized.slice(-4)}`;
};
