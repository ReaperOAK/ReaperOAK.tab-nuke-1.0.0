# Tab Nuke

Automatically keeps your workspace clean by enforcing a tab limit. Only the most recent tabs survive — oldest ones are saved and closed as new tabs open. Copilot Chat tabs are always protected.

## Features
- **Auto Tab Limit:** Keeps a maximum of 10 non-Copilot tabs open (configurable). Oldest tabs are auto-closed when new ones open.
- **Auto-Save:** Guarantees zero data loss by forcing a `saveAll` before closing any tab.
- **Smart Filtering:** Detects and protects Copilot Chat tabs so your AI context doesn't get wiped.
- **Manual Nuke:** The original nuke command is still available to close everything at once.

## Configuration

| Setting | Default | Description |
|---|---|---|
| `tabNuke.maxOpenTabs` | `10` | Maximum number of non-Copilot tabs to keep open. |

## Usage
Tabs are managed **automatically** — just open files as usual and Tab Nuke will close the oldest ones when the limit is exceeded.

To manually nuke all tabs, press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac), or run `Tab Nuke: Save & Close All (Keep Copilot)` from the Command Palette.