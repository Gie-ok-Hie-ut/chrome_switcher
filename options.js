document.addEventListener('DOMContentLoaded', () => {
  const notionUrlInput = document.getElementById('notion-url');
  const saveBtn = document.getElementById('save-btn');
  const statusDiv = document.getElementById('status');

  // Load saved Notion URL
  chrome.storage.local.get(['notionUrl'], (result) => {
    if (result.notionUrl) {
      notionUrlInput.value = result.notionUrl;
    }
  });

  saveBtn.addEventListener('click', async () => {
    const notionUrl = notionUrlInput.value.trim();
    
    if (!notionUrl) {
      statusDiv.textContent = 'Please enter a Notion URL';
      statusDiv.className = 'status error';
      return;
    }

    // Basic URL validation
    try {
      new URL(notionUrl);
    } catch (e) {
      statusDiv.textContent = 'Please enter a valid URL';
      statusDiv.className = 'status error';
      return;
    }

    // Save to storage
    await chrome.storage.local.set({ notionUrl: notionUrl });
    
    statusDiv.textContent = 'Settings saved!';
    statusDiv.className = 'status success';
    
    // Clear status after 2 seconds
    setTimeout(() => {
      statusDiv.textContent = '';
      statusDiv.className = 'status';
    }, 2000);
  });

  // Also save on Enter key
  notionUrlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveBtn.click();
    }
  });
});

