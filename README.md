# Otomoto Gallery Arrows

Use the left and right arrow keys to browse photos in the expanded gallery on an Otomoto vehicle listing.

![Expanded vehicle gallery](https://github.com/user-attachments/assets/bd3cfc34-e960-4c8a-abfb-7f7ac7121866)

## Install in Chrome

1. Download or clone the repository. Open **chrome://extensions** and enable **Developer mode**.
2. Choose **Load unpacked** and select the directory containing [manifest.json](manifest.json).
3. Reload the Otomoto listing, open a photo in the expanded gallery and press **←** or **→**.

## Behavior and site access

[content.js](content.js) runs on HTTPS pages at www.otomoto.pl and otomoto.pl. It looks for the navigation controls inside the expanded gallery and clicks the matching button. The arrows only work when the gallery is open. The extension ignores them if you're typing in a field or holding a modifier key such as Ctrl.

The script uses test IDs first and falls back to the site’s Polish accessibility labels. If the arrows stop working after a site update, check those selectors first.
