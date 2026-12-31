# Development

To try the theme without installing it, open this folder in VS Code and press `F5` (Run Extension). The theme becomes available in the new window.

## Tweaking

Everything lives in `themes/coral-ember-color-theme.json`. After editing, run:

```powershell
npm run validate
```

The validator checks that every color value is well formed. It also checks every workbench key against the color IDs registered by your installed VS Code, which catches typos VS Code would otherwise silently ignore. It also reports the contrast of each syntax color against the background.

The `samples/` folder has a file for each supported language, plus a merge conflict and a diff, for checking changes.

## Packaging

```
npm run package
```

This needs Node.js and writes `coral-ember-theme-<version>.vsix`. To install that file, open the Extensions view, click the `...` menu and choose **Install from VSIX...**.

## Publishing

1. Raise `version` in `package.json` and add the changes to `CHANGELOG.md`.
2. Push, including any new pictures. The Marketplace page loads its screenshots from this repository.
3. Run `npm run package` and upload the `.vsix` at https://marketplace.visualstudio.com/manage, under the `haykb` publisher.

The icon is drawn in `images/icon.svg` and exported to `images/icon.png` at 256×256. The Marketplace does not accept SVG icons.
