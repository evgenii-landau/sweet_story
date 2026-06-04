import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json exists higher up (~/package-lock.json), so Next
  // mis-infers the workspace root. Pin it to this project.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
