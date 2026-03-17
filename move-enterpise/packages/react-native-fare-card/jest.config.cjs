module.exports = {
  roots: ["<rootDir>/src"],
  testMatch: ["**/__tests__/**/*.test.tsx"],
  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: "<rootDir>/tsconfig.json"
      }
    ]
  },
  moduleNameMapper: {
    "^react-native$": "<rootDir>/test/react-native-mock.js"
  },
  moduleFileExtensions: ["ts", "tsx", "js"],
  testEnvironment: "node"
};
