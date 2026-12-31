# Coral Ember

**A warm dark theme for VS Code.** The background is near-black with a faint red-orange undertone instead of a cold blue-black. Coral marks everything active, and the syntax colors are calm and easy to tell apart.

**[Get Coral Ember on the VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=haykb.coral-ember-theme)**

![TypeScript code and the terminal in Coral Ember](images/typescript.png)

## Why Coral Ember

- **Warm, not blue.** Every surface, border and shadow comes from the same warm family.
- **One accent for what's active.** The cursor, active tab, buttons, badges and focus borders are all coral, so you can find your place at a glance.
- **Calm syntax colors.** Coral keywords, sage strings, soft blue types and amber numbers. Comments stay quiet in italics.
- **Readable buttons.** Dark text on coral reaches 5.6:1 contrast, where white text would only reach about 3:1.
- **The whole editor is covered.** Diffs, merge conflicts, terminal, debugger, notebooks and tests match too.

## Screenshots

### Python

![Python code in Coral Ember](images/python.png)

### Rust

![Rust code in Coral Ember](images/rust.png)

### Diff editor

![The diff editor in Coral Ember](images/diff.png)

## Install

Install it from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=haykb.coral-ember-theme), or from inside VS Code:

1. Open the Extensions view in VS Code (`Ctrl+Shift+X`, or `Cmd+Shift+X` on macOS).
2. Search for **Coral Ember** and click **Install**.
3. Run *Preferences: Color Theme* and pick **Coral Ember**.

Or press `Ctrl+P` (`Cmd+P` on macOS) and run:

```
ext install haykb.coral-ember-theme
```

## What it covers

- **Workbench:** more than 660 UI colors, covering tabs, lists, inputs, menus, notifications, settings, notebooks, chat and the Welcome page.
- **Syntax:** JavaScript/TypeScript (including JSX/TSX), Python, Rust, HTML, CSS/SCSS, JSON/YAML/TOML, Markdown and shell scripts.
- **Semantic highlighting:** turned on, with rules for the TypeScript server, Pylance and rust-analyzer. That includes `self`/`cls`, lifetimes, macros, type parameters and enum members.
- **Git:** gutter, diff editor, merge editor, inline merge conflicts, explorer decorations and the source control graph.
- **Terminal:** all 16 ANSI colors, plus the cursor, selection, find matches and command decorations.
- **Debugger:** toolbar icons, breakpoints, stack frame highlights, debug console and variable view.
- **Testing:** pass/fail/queued icons, error peek and coverage highlighting.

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

## Feedback

Found a color that looks wrong, or a language that needs work? [Open an issue](https://github.com/hayk-baroyan/coral-ember/issues). A screenshot helps.

## License

[MIT](LICENSE)
