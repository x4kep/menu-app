export const config = {
  api: {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
    timeout: 10000,
  },
  app: {
    name: "MenuApp",
    version: "0.1.0",
  },
};
