import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

// Allow the current computer's private IPv4 hostnames for Next dev assets/HMR.
// This keeps LAN review working when DHCP changes the laptop's address.
const privateLanOrigins = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter(
    (address) =>
      address.family === "IPv4" &&
      !address.internal &&
      /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(address.address),
  )
  .map((address) => address.address);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  allowedDevOrigins: privateLanOrigins,
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
