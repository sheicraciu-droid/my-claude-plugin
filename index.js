// My Claude Code Plugin
// This is a basic plugin skeleton

/**
 * Plugin entry point
 * This function is called when the plugin is loaded by Claude Code
 */
function activate(context) {
  console.log('My Claude Code plugin is now active!');

  // Register a custom command
  context.subscriptions.push({
    command: 'my-plugin.hello',
    callback: async () => {
      console.log('Hello from my Claude Code plugin!');
      return 'Hello from my Claude Code plugin!';
    }
  });

  // Register a custom status bar item
  const statusBarItem = {
    type: 'custom',
    text: 'MyPlugin',
    tooltip: 'Click to see plugin info',
    // This would be rendered in the Claude Code UI
  };

  context.subscriptions.push(statusBarItem);

  console.log('Plugin activation complete');
}

/**
 * Deactivate the plugin
 * Called when Claude Code shuts down or the plugin is disabled
 */
function deactivate() {
  console.log('My Claude Code plugin is deactivating');
}

module.exports = {
  activate,
  deactivate
}