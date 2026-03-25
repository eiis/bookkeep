const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');
const workspaceNodeModules = path.resolve(workspaceRoot, 'node_modules');

const config = {
  // Watching the entire monorepo causes Metro to recurse into generated or
  // missing backend folders (for example packages/backend/dist) and crash.
  // The mobile app only needs its own sources plus the hoisted root
  // node_modules directory.
  watchFolders: [workspaceNodeModules],
  resolver: {
    // In this workspace the app lives under packages/mobile while most
    // dependencies are hoisted to the repo root node_modules directory.
    nodeModulesPaths: [
      path.resolve(projectRoot, 'node_modules'),
      workspaceNodeModules,
    ],
    disableHierarchicalLookup: true,
  },
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
