# Coral Ember

A warm dark theme for VS Code. The background is near-black with a faint red-orange undertone instead of a cold blue-black. Coral marks everything active, and the syntax colors are calm and easy to tell apart.

## Palette

| Role                | Color     | Used for                                                          |
| ------------------- | --------- | ----------------------------------------------------------------- |
| Background          | `#1C1917` | Editor, active tab                                                |
| Primary accent      | `#DA7756` | Cursor, active tab stripe, badges, buttons, focus borders, keywords |
| Secondary accent    | `#C97C3F` | Functions and methods, HTML attributes, debugging status bar      |
| Strings             | `#7FB97A` | Strings, inline code, added lines                                 |
| Types & classes     | `#7DB8D4` | Types, classes, interfaces, JSON keys, CSS properties             |
| Numbers & constants | `#D4A853` | Numbers, booleans, `null`/`None`, enum members, CSS values        |
| Foreground          | `#E8E4DE` | Text, variables, properties                                       |
| Comments            | `#6B6560` | Comments (italic)                                                 |

Supporting colors, from the same warm family:

| Role       | Color     | Used for                                                     |
| ---------- | --------- | ------------------------------------------------------------ |
| Error red  | `#D9665B` | Errors, deleted lines, failed tests, breakpoints             |
| Mauve      | `#B98EB5` | Decorators, Rust macros and lifetimes, CSS variables, ANSI magenta |
| Teal       | `#86C1B9` | Namespaces/modules, regex, CSS pseudo-classes, ANSI cyan     |
| Sidebar    | `#181513` | Sidebar, panel, terminal, title and status bars              |
| Raised     | `#24201D` | Inputs, menus, hover and suggest widgets                     |

Buttons and badges use dark text on coral. White text on coral only reaches about 3:1 contrast, while dark text reaches 5.6:1.

## Coverage

- **Workbench:** about 560 UI colors, covering tabs, lists, inputs, menus, notifications, settings, notebooks, chat and the Welcome page.
- **Syntax:** JavaScript/TypeScript (including JSX/TSX), Python, Rust, HTML, CSS/SCSS, JSON/YAML/TOML, Markdown and shell scripts.
- **Semantic highlighting:** turned on, with rules for the TypeScript server, Pylance and rust-analyzer. That includes `self`/`cls`, lifetimes, macros, type parameters and enum members.
- **Git:** gutter, diff editor, merge editor, inline merge conflicts, explorer decorations and the source control graph.
- **Terminal:** all 16 ANSI colors, plus the cursor, selection, find matches and command decorations.
- **Debugger:** toolbar icons, breakpoints, stack frame highlights, debug console and variable view.
- **Testing:** pass/fail/queued icons, error peek and coverage highlighting.

## Install

1. Download `coral-ember-theme-1.0.0.vsix` from this repository, or clone the repository.
2. In VS Code, open the Extensions view, click the `...` menu, choose **Install from VSIX...** and pick the file. Or run this in the folder that contains it:

   ```
   code --install-extension coral-ember-theme-1.0.0.vsix
   ```

3. Run *Preferences: Color Theme* and pick **Coral Ember**.

After changing the theme, rebuild the `.vsix` with `npm run package` (needs Node.js).

To try it without installing, open this folder in VS Code and press `F5` (Run Extension). The theme becomes available in the new window.

## Tweaking

Everything lives in `themes/coral-ember-color-theme.json`. After editing, run:

```powershell
npm run validate
```

The validator checks that every color value is well formed. It also checks every workbench key against the color IDs registered by your installed VS Code, which catches typos VS Code would otherwise silently ignore. It also reports the contrast of each syntax color against the background.

The `samples/` folder has a file for each supported language, plus a merge conflict and a diff, for checking changes.

## Publishing

`publisher` in `package.json` is a placeholder. Before publishing to the Marketplace, set it to your own publisher ID, add a `repository` field and a 128×128 `icon`.
