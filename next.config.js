/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    npm_package_name: "Nour-AI",
    npm_package_version: process.env.npm_package_version,
  }
};

module.exports = nextConfig;
