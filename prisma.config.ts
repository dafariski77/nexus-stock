import { defineConfig } from "@prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // If we had migrations we would configure connection url here, but for db push/dev we use standard env vars or constructor
});
