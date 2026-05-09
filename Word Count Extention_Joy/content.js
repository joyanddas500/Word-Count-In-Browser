// Create floating div
const floatDiv = document.createElement('div');
floatDiv.id = 'wordCountFloat';
floatDiv.style.position = 'fixed';
floatDiv.style.background = 'red';      // Red background
floatDiv.style.color = 'white';         // White text
floatDiv.style.padding = '2px 6px';     // Small padding
floatDiv.style.borderRadius = '4px';
floatDiv.style.fontSize = '12px';       // Small font
floatDiv.style.fontWeight = 'bold';
floatDiv.style.zIndex = 9999;
floatDiv.style.pointerEvents = 'none';  // Allow clicks through
floatDiv.style.display = 'none';
document.body.appendChild(floatDiv);

// Function to count words
function countWords(text) {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Listen for text selection
document.addEventListener('mouseup', () => {
    const selection = window.getSelection().toString();
    if (selection.length === 0) {
        floatDiv.style.display = 'none';
        return;
    }

    const words = countWords(selection);
    floatDiv.textContent = `${words}`; // Only show number

    // Position below profile icon (top-right corner)
    floatDiv.style.top = '50px';       // Adjust distance from top
    floatDiv.style.right = '10px';     // Adjust distance from right edge
    floatDiv.style.display = 'block';
});

// Hide the div if no text selected
document.addEventListener('mousedown', () => {
    if (!window.getSelection().toString()) {
        floatDiv.style.display = 'none';
    }
});