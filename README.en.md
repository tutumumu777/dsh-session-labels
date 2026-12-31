<div align="center">

# dsh-session-labels

**English** · [中文](README.md)

</div>

A plugin for colourful session labels in DeepSeek Harness (DSH). Tag names, colours and session links are stored locally in a SQLite database on the Host; sessions themselves are never modified. No npm dependencies, no external network access, no telemetry.

## Features

- **Tagging**: click the tag button that appears when hovering a session row, or right-click a session → **Labels** for a native submenu. Picking labels or clearing them keeps the submenu open, so you can toggle several in a row; **New tag** opens the creation dialog.
- **Filtering**: View options → **Filter by label** (all, untagged, any of, all of). Works together with workspace, search and archived filters.
- **Title display**: choose **Title colour** or **Tag symbols** in settings.
- **Label management**: Settings → **Session labels** to create, rename, recolour, reorder or delete labels, and clean up a label's links on deleted or archived sessions (sessions are not deleted).
- **Default tag for new sessions**: tag new ordinary sessions automatically. A fresh install includes P0–P5 and uses P3 by default. Existing databases are never backfilled or overwritten.
- **Single or multiple tags**: single-tag mode is the default (picking a new tag replaces the old one). Turn on **Allow multiple tags** in settings to keep several tags on one session.
- **Restore initial defaults**: the button at the bottom of the settings page asks for two confirmations, then clears this plugin's labels, session links and all settings and returns to the fresh-install state. Sessions are not deleted and this cannot be undone.
- **UI language**: settings, menus, dialogs and notices follow DSH's language setting. Chinese and English are available; other languages fall back to English. This README is also available in [Chinese](README.md); use the switch at the top.

### Screenshots

**1 / 3 · Settings page**

![Settings page](docs/settings.png)

**2 / 3 · Hover button and tag menu**

![Hover button and tag menu](docs/hover-action.png)

**3 / 3 · Native right-click submenu**

![Native right-click submenu](docs/context-menu.png)

## Installation

Requires DSH **0.2.2-rc.1** or newer and Node.js **24.9+** (for built-in `node:sqlite`).

In DSH, open **Plugins → Add plugin** and enter:

```text
@tutumumu777/dsh-session-labels
```

Or use the command line (replace `desktop` with `web` for the Web profile):

```sh
dsh plugin --profile desktop add @tutumumu777/dsh-session-labels
```

Restart DSH after installing. If an older unscoped `dsh-session-labels` or local link is installed, uninstall it first and do not run both at once. The existing label database is reused automatically.

Git install (tracks `main`):

```text
git+https://github.com/tutumumu777/dsh-session-labels.git#main
```

### Updating and backups

- npm installs can check for and install updates from the plugin details page.
- Label data is stored in `$DSH_HOME/session-labels/labels.sqlite` (Windows: `%USERPROFILE%\.dsh\session-labels\labels.sqlite`). Back it up with DSH closed before upgrading.
- To get the new preset labels (P0–P5, default P3, title colours), back up and remove the old database, then restart DSH; existing databases are not backfilled.
- Deleting a label removes the label and its links only; it never deletes sessions.

## Compatibility

- The plugin uses DSH's sidebar, context-menu and settings extension points. Repeated submenu operations rely on the current DSH menu structure and have been verified on Linux desktop (DSH 0.3.0-rc.3).
- **Filter by label** in View options is added by recognising the native archived-filter menu. If a DSH update changes that menu, this entry may disappear, while right-click tagging and settings management keep working.
- Cross-platform unit tests are in place; Windows desktop has not been verified on a real machine.

## Development and testing

```sh
node --test
```

Install a local checkout as a link:

```sh
dsh plugin --profile desktop add "link:$PWD"
```

## Licence and origin

MIT; see [LICENSE](LICENSE).

This plugin originated from `dsh-session-labels` in [fujingzhai/youxia-dsh-plugins](https://github.com/fujingzhai/youxia-dsh-plugins) by 游夏 / youxia. This repository is maintained independently, and new features are not guaranteed to match upstream.
