# Chrome Tab Switcher Extension

A Chrome extension that collects all open tabs in the current window, formats them as hyperlinks with the current date, copies them to clipboard, closes all tabs, and opens a specified Notion link.

## Features

- Collects all Chrome tabs from the current window
- Formats tabs as markdown-style hyperlinks with bullet points
- Adds current date and time in format: `[YYYY-MM-DD HH:MM:SS]`
- Copies formatted text to clipboard (ready to paste with Ctrl+V)
- Closes all tabs in current window
- Opens specified Notion link
- Remembers the last used Notion URL

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top right)
3. Click "Load unpacked"
4. Select this directory (`chrome_switcher`)
5. The extension icon should appear in your Chrome toolbar

## Usage

1. **First time setup**: Right-click the extension icon → "Options" (or go to `chrome://extensions/` → find the extension → click "Options")
   - Enter your Notion page URL
   - Click "Save"

2. **Using the extension**:
   - Click the extension icon in your Chrome toolbar
   - Click "Process Tabs"
   - The formatted text is copied to your clipboard
   - All tabs close and the Notion page opens
   - Paste (Ctrl+V) the formatted links into Notion

**Note**: You can change the Notion URL anytime through the extension settings (right-click extension icon → "Options")

## Output Format

```
[2024-01-15 14:30:45]

- [Tab Title 1](https://example.com)
- [Tab Title 2](https://example2.com)
- [Tab Title 3](https://example3.com)
```

## Quick Start Guide

### Step 1: Install the Extension
1. Open Chrome
2. Go to `chrome://extensions/` (type this in the address bar)
3. Turn on **"Developer mode"** (toggle switch in the top-right corner)
4. Click **"Load unpacked"** button
5. Navigate to and select the `chrome_switcher` folder
6. The extension icon (colored square) should now appear in your Chrome toolbar

### Step 2: Configure Notion URL (First Time Only)
1. **Right-click** the extension icon in your toolbar
2. Click **"Options"**
3. Enter your Notion page URL (e.g., `https://www.notion.so/your-page`)
4. Click **"Save"**

### Step 3: Use the Extension
1. Open multiple tabs in Chrome (these will be collected)
2. Click the **extension icon** in your toolbar
3. Click **"Process Tabs"** button
4. The extension will:
   - Copy all tab links to your clipboard (formatted with date and bullets)
   - Close all your current tabs
   - Open your Notion page
5. In Notion, press **Ctrl+V** (or Cmd+V on Mac) to paste the formatted links

That's it! The links will be pasted in this format:
```
[2024-01-15 14:30:45]

- [Tab Title 1](https://example.com)
- [Tab Title 2](https://example2.com)
```

