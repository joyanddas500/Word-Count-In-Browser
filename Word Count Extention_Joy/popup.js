document.getElementById('countBtn').addEventListener('click', async () => {
    // Get selected text from active tab
    let [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    
    chrome.scripting.executeScript({
        target: {tabId: tab.id},
        func: () => window.getSelection().toString()
    }, (results) => {
        const text = results[0].result.trim();
        document.getElementById('selectedText').value = text;

        if (text.length === 0) {
            document.getElementById('result').textContent = "No text selected!";
            return;
        }

        // Count words
        const words = text.split(/\s+/).filter(word => word.length > 0);
        document.getElementById('result').textContent = `Word Count: ${words.length}`;
    });
});