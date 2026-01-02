document.addEventListener('DOMContentLoaded', () => {
  const processBtn = document.getElementById('process-btn');
  const statusDiv = document.getElementById('status');
  const settingsLink = document.getElementById('settings-link');

  // Open settings page when settings link is clicked
  settingsLink.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.runtime.openOptionsPage();
  });

  processBtn.addEventListener('click', async () => {
    // Get Notion URL from storage
    const result = await chrome.storage.local.get(['notionUrl']);
    const notionUrl = result.notionUrl;

    if (!notionUrl) {
      statusDiv.textContent = 'Please set Notion URL in Settings first';
      statusDiv.className = 'status error';
      setTimeout(() => {
        chrome.runtime.openOptionsPage();
        window.close();
      }, 1500);
      return;
    }

    try {
      statusDiv.textContent = 'Processing...';
      statusDiv.className = 'status processing';

      // Get all tabs from CURRENT window only
      const currentTabs = await chrome.tabs.query({ currentWindow: true });
      
      // Format the date and time (YYYY-MM-DD HH:MM:SS)
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      const dateTimeString = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
      
      // Create formatted text with hyperlinks
      let formattedText = `[${dateTimeString}]\n\n`;
      
      currentTabs.forEach(tab => {
        if (tab.url && tab.title) {
          // Format as markdown-style link: [title](url)
          formattedText += `- [${tab.title}](${tab.url})\n`;
        }
      });

      // Copy to clipboard
      await navigator.clipboard.writeText(formattedText);

      // Create a NEW window with the Notion page FIRST (before closing tabs)
      const newWindow = await chrome.windows.create({
        url: notionUrl,
        focused: true
      });
      
      // Wait a moment for the new window to start opening
      await new Promise(resolve => setTimeout(resolve, 500));

      // Close all tabs from CURRENT window only
      const tabIdsToClose = currentTabs.map(tab => tab.id);
      if (tabIdsToClose.length > 0) {
        await chrome.tabs.remove(tabIdsToClose);
      }
      
      statusDiv.textContent = 'Done! Text copied to clipboard.';
      statusDiv.className = 'status success';
      
      // Close popup after a moment
      setTimeout(() => {
        window.close();
      }, 1000);

    } catch (error) {
      console.error('Error:', error);
      statusDiv.textContent = `Error: ${error.message}`;
      statusDiv.className = 'status error';
    }
  });
});

