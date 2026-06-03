const searchForm = document.getElementById('search-form');
const btnGoogle = document.getElementById('btn-google');
const searchInput = document.getElementById('search-input');

function updateClock() {
  const now = new Date();
  
  // Format Time (HH:MM)
  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  
  document.getElementById('clock').textContent = `${hours}:${minutes}`;
  
  // Format Date
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString(undefined, options);
}

updateClock();
setInterval(updateClock, 1000);

let isCtrlSubmit = false;

searchInput.addEventListener('keydown', function(event) {
  // Check if user pressed Enter while holding the Control key
  if (event.key === 'Enter' && event.ctrlKey) {
    isCtrlSubmit = true;
    // Prevent the default browser behavior if needed, and force form submission
    event.preventDefault();
    searchForm.requestSubmit(); 
  }
});

// Dual-Search Engine Form Router

searchForm.addEventListener('submit', function(event) {
  // Check if the user clicked the Google button or pressed Enter while focusing it
  if (isCtrlSubmit || document.activeElement === btnGoogle) {
    searchForm.action = "https://www.google.com/search";
  } else {
    // Default back to DuckDuckGo if they clicked DDG or just hit Enter inside the text box
    searchForm.action = "https://duckduckgo.com/";
  }

  isCtrlSubmit = false;
});
