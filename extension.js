const vscode = require('vscode');

const MAX_TABS_DEFAULT = 10;

/**
 * Returns true if a tab is a Copilot/Chat tab that should never be closed.
 */
function isCopilotTab(tab) {
    const label = (tab.label || '').toLowerCase();
    return label.includes('copilot') || label.includes('chat');
}

/**
 * Get configured max tab limit from settings.
 */
function getMaxTabs() {
    return vscode.workspace.getConfiguration('tabNuke').get('maxOpenTabs', MAX_TABS_DEFAULT);
}

/**
 * Collects all non-Copilot tabs across all groups, in order (oldest first).
 */
function getNonCopilotTabs() {
    const tabs = [];
    for (const group of vscode.window.tabGroups.all) {
        for (const tab of group.tabs) {
            if (!isCopilotTab(tab)) {
                tabs.push(tab);
            }
        }
    }
    return tabs;
}

/**
 * Enforces the tab limit by closing the oldest non-Copilot tabs.
 */
async function enforceTabLimit() {
    const maxTabs = getMaxTabs();
    const nonCopilotTabs = getNonCopilotTabs();

    if (nonCopilotTabs.length <= maxTabs) {
        return; // Within limit, nothing to do.
    }

    // Close the oldest tabs (those at the start of the array) to get back to the limit.
    const excessCount = nonCopilotTabs.length - maxTabs;
    const tabsToClose = nonCopilotTabs.slice(0, excessCount);

    // Save dirty files before closing.
    await vscode.workspace.saveAll(false);
    await vscode.window.tabGroups.close(tabsToClose);
}

async function activate(context) {
    console.log('[Tab Nuke] Extension activated');

    // --- Automatic tab limit enforcement ---
    // Fires whenever tabs are opened or changed.
    const tabChangeListener = vscode.window.tabGroups.onDidChangeTabs(async (event) => {
        if (event.opened.length > 0) {
            await enforceTabLimit();
        }
    });
    context.subscriptions.push(tabChangeListener);

    // --- Manual nuke command (still available) ---
    const cmd = vscode.commands.registerCommand('tab-nuke.execute', async () => {
        // Force save all dirty files instantly.
        await vscode.workspace.saveAll(false);

        // Gather non-Copilot tabs.
        const tabsToClose = getNonCopilotTabs();

        if (tabsToClose.length > 0) {
            await vscode.window.tabGroups.close(tabsToClose);
            vscode.window.showInformationMessage(`[Tab Nuke] Saved and closed ${tabsToClose.length} tabs. Focus up.`);
        } else {
            vscode.window.showInformationMessage(`[Tab Nuke] Workspace is already clean.`);
        }
    });

    context.subscriptions.push(cmd);

    // Enforce limit on activation in case tabs are already over the limit.
    await enforceTabLimit();
}

function deactivate() {}

module.exports = { activate, deactivate };