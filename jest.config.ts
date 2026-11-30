import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/", "<rootDir>/e2e/"],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/app/**/layout.tsx",
    "!src/app/**/page.tsx",
    "!src/app/**/loading.tsx",
    "!src/app/**/error.tsx",
    "!src/app/**/not-found.tsx",
    "!src/app/api/**",
    "!src/**/*.stories.tsx",
    // Pure type declarations and barrel re-exports have no executable
    // logic of their own to cover.
    "!src/types/**",
    "!src/**/index.ts",
    "!src/mocks/**",
  ],
  coverageThreshold: {
    global: {
      statements: 80,
      branches: 70,
      functions: 80,
      lines: 80,
    },
  },
};

const nextJestConfig = createJestConfig(config);

// next/jest's own transformIgnorePatterns excludes everything under
// node_modules (except a couple of Next-specific exceptions), which merges
// with (rather than overrides) anything we add here. msw and its dependency
// chain ship ESM-only, so they need to actually go through the SWC
// transform — replace the resolved patterns outright instead of appending.
async function resolveConfig() {
  const resolved = await nextJestConfig();
  resolved.transformIgnorePatterns = [
    "/node_modules/(?!(msw|@mswjs|@open-draft|@inquirer|@msw|until-async|outvariant|is-node-process|headers-polyfill|strict-event-emitter|type-fest|rettime|cookie|tough-cookie)/)",
    "^.+\\.module\\.(css|sass|scss)$",
  ];
  return resolved;
}

export default resolveConfig;
