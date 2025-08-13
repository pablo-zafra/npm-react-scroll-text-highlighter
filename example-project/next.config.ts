import type { NextConfig } from "next";
import path from "path";

/** @type {import('next').NextConfig} */

const nextConfig: NextConfig = {
  /* config options here */
  outputFileTracingRoot: path.join(__dirname, "../"),
};

module.exports = nextConfig;
