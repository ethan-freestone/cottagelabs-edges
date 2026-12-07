export const browsers = [
  "chromium",
  ...(process.env.CI || process.env.TEST_FIREFOX === "true"
    ? ["firefox"]
    : []),
  ...(process.env.CI || process.env.TEST_WEBKIT === "true"
    ? ["webkit"]
    : [])
];