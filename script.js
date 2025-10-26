// script.js

// ---- STATE ----
let countingActive = true;          // global flag to stop counting/clicks at the end
const freqMap = {};                 // frequency counter per image URL
let currentCategory = "all";        // current clothing category
let images = [];                    // current filtered images array

// ---- IMAGE POOL BY CATEGORY ----
const allImages = {
  all: [
    "images/image.png",
    "images/insertcheesy.jpg",
    "https://placehold.co/360x360?text=All+1",
    "https://placehold.co/360x360?text=All+2"
  ],
  shirts: [
    "https://placehold.co/360x360?text=Shirt+1",
    "https://placehold.co/360x360?text=Shirt+2",
    "https://placehold.co/360x360?text=Shirt+3",
    "https://placehold.co/360x360?text=Shirt+4",
    "https://placehold.co/360x360?text=Shirt+5",
    "https://placehold.co/360x360?text=Shirt+6",
    "images/image.png",
    "images/insertcheesy.jpg"
  ],
  sweaters: [
    "https://placehold.co/360x360?text=Sweater+1",
    "https://placehold.co/360x360?text=Sweater+2",
    "https://placehold.co/360x360?text=Sweater+3",
    "https://placehold.co/360x360?text=Sweater+4",
    "https://placehold.co/360x360?text=Sweater+5",
    "https://placehold.co/360x360?text=Sweater+6",
    "https://media-photos.depop.com/b1/14828651/3056067051_ecc2a7d1e0394d4fabe8e1f5bb79b59b/P6.jpg"
  ],
  pants: [
    "https://placehold.co/360x360?text=Pants+1",
    "https://placehold.co/360x360?text=Pants+2",
    "https://placehold.co/360x360?text=Pants+3",
    "https://placehold.co/360x360?text=Pants+4",
    "https://placehold.co/360x360?text=Pants+5",
    "https://placehold.co/360x360?text=Pants+6",
  ],
  shoes: [
    "https://placehold.co/360x360?text=Shoes+1",
    "https://placehold.co/360x360?text=Shoes+2",
    "https://placehold.co/360x360?text=Shoes+3",
    "https://placehold.co/360x360?text=Shoes+4",
    "https://placehold.co/360x360?text=Shoes+5",
    "https://placehold.co/360x360?text=Shoes+6"
  ]
};

// Initialize with all images
images = [...allImages.all];

// Fisher–Yates shuffle
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ---- INDEXES ----
let leftIdx = 0;
let rightIdx = 1;
let nextIdx = 2;

// ---- DOM ----
const leftBox  = document.getElementById("fit1");
const rightBox = document.getElementById("fit2");

const leftImg = new Image();
const rightImg = new Image();
leftImg.alt = "Left fit";
rightImg.alt = "Right fit";
leftBox.appendChild(leftImg);
rightBox.appendChild(rightImg);

// Fallback for broken images
[leftImg, rightImg].forEach((imgEl) => {
  imgEl.addEventListener("error", () => {
    console.warn("Failed to load:", imgEl.src);
    imgEl.src = "https://placehold.co/360x360?text=Image+unavailable";
  });
});

// ---- HELPERS ----
function incrementCount(imgUrl) {
  if (!countingActive) return;  // stop counting when finished
  freqMap[imgUrl] = (freqMap[imgUrl] || 0) + 1;
}

function setImg(side, idx) {
  if (idx === null || idx === undefined) return;
  if (side === "left")  { leftIdx = idx; leftImg.src = images[idx]; }
  if (side === "right") { rightIdx = idx; rightImg.src = images[idx]; }
}

function getNextIndex() {
  if (nextIdx >= images.length) {
    showTopTwo();        // auto-show results when list is exhausted
    return null;
  }
  const idx = nextIdx;
  nextIdx++;
  return idx;
}

function disableClicks() {
  countingActive = false;                    // turn off counting
  // Optional: visually disable
  leftBox.style.pointerEvents = "none";
  rightBox.style.pointerEvents = "none";
  const neitherBtn = document.getElementById("neither");
  if (neitherBtn) neitherBtn.disabled = true;
}

// ---- RESULTS ----
function showTopTwo() {
  disableClicks(); // stop any further interaction

  const resultDiv = document.getElementById("results") || createResultDiv();

  const sorted = Object.entries(freqMap).sort((a, b) => b[1] - a[1]);
  const topTwo = sorted.slice(0, 2);

  resultDiv.innerHTML = "<h3>Top Picks</h3>";

  if (topTwo.length === 0) {
    resultDiv.innerHTML += "<p>No selections made.</p>";
    addResetButton(resultDiv);
    return;
  }

  topTwo.forEach(([url, count], i) => {
    const img = document.createElement("img");
    img.src = url;
    img.alt = `Top ${i + 1}`;
    img.style.width = "180px";
    img.style.margin = "10px";

    const caption = document.createElement("div");
    caption.textContent = `#${i + 1} — chosen ${count} times`;

    resultDiv.appendChild(img);
    resultDiv.appendChild(caption);
  });

  addResetButton(resultDiv);
  console.log("Final rankings:", freqMap);
}

// Add reset button to results
function addResetButton(resultDiv) {
  const resetBtn = document.createElement("button");
  resetBtn.textContent = "Reset Game";
  resetBtn.style.marginTop = "20px";
  resetBtn.style.padding = "15px 30px";
  resetBtn.style.fontSize = "18px";
  resetBtn.addEventListener("click", resetGame);
  resultDiv.appendChild(resetBtn);
}

// Reset game function
function resetGame() {
  // Clear frequency map
  Object.keys(freqMap).forEach(key => delete freqMap[key]);
  
  // Re-enable counting
  countingActive = true;
  
  // Re-enable clicks
  leftBox.style.pointerEvents = "auto";
  rightBox.style.pointerEvents = "auto";
  const neitherBtn = document.getElementById("neither");
  if (neitherBtn) neitherBtn.disabled = false;
  
  // Clear results
  const resultDiv = document.getElementById("results");
  if (resultDiv) {
    resultDiv.innerHTML = "";
  }
  
  // Reinitialize with current images
  leftIdx = 0;
  rightIdx = 1;
  nextIdx = 2;
  
  shuffleArray(images);
  setImg("left", leftIdx);
  setImg("right", rightIdx);
  
  console.log("Game reset!");
}

function createResultDiv() {
  const div = document.createElement("div");
  div.id = "results";
  div.style.textAlign = "center";
  div.style.marginTop = "40px";
  document.body.appendChild(div);
  return div;
}

// ---- INIT ----
function init() {
  if (images.length < 2) {
    console.warn("Need at least 2 images.");
    return;
  }
  shuffleArray(images);              // randomize order each run
  leftIdx = 0; rightIdx = 1; nextIdx = 2;

  setImg("left", leftIdx);
  setImg("right", rightIdx);

  // preload next
  const preload = new Image();
  preload.src = images[nextIdx % images.length];
}

// ---- CHANGE CATEGORY ----
async function changeCategory(category) {
  // Reset state
  countingActive = true;
  Object.keys(freqMap).forEach(key => delete freqMap[key]);
  
  // Load images from API for this category
  await loadImagesFromAPI(category);
  
  // Get images for selected category
  images = [...allImages[category]];
  currentCategory = category;
  
  // Reset and reinitialize
  if (images.length < 2) {
    console.warn("Need at least 2 images for category:", category);
    return;
  }
  
  shuffleArray(images);
  leftIdx = 0;
  rightIdx = 1;
  nextIdx = 2;
  
  setImg("left", leftIdx);
  setImg("right", rightIdx);
  
  // Clear results
  const resultDiv = document.getElementById("results");
  if (resultDiv) {
    resultDiv.innerHTML = "";
  }
  
  // Re-enable clicks
  leftBox.style.pointerEvents = "auto";
  rightBox.style.pointerEvents = "auto";
  const neitherBtn = document.getElementById("neither");
  if (neitherBtn) neitherBtn.disabled = false;
  
  console.log("Changed to category:", category, "with", images.length, "images");
}

// ---- EVENTS ----
leftBox.addEventListener("click", () => {
  if (!countingActive) return;                 // guard extra clicks after done
  incrementCount(images[leftIdx]);
  let candidate = getNextIndex();
  if (candidate === null) return;
  if (candidate === leftIdx) candidate = getNextIndex();
  if (candidate !== null) setImg("right", candidate);
});

rightBox.addEventListener("click", () => {
  if (!countingActive) return;
  incrementCount(images[rightIdx]);
  let candidate = getNextIndex();
  if (candidate === null) return;
  if (candidate === rightIdx) candidate = getNextIndex();
  if (candidate !== null) setImg("left", candidate);
});

document.getElementById("neither").addEventListener("click", (e) => {
  e.preventDefault();
  if (!countingActive) return;
  let a = getNextIndex();
  if (a === null) return;
  let b = getNextIndex();
  if (b === null) return;
  if (b === a) b = getNextIndex();
  if (b !== null) {
    setImg("left", a);
    setImg("right", b);
  }
});

// ---- DROPDOWN MENUS ----
function initDropdowns() {
  const clothingBtn = document.getElementById("clothing");
  const clothingMenu = document.getElementById("clothing-menu");
  const uploadBtn = document.getElementById("upload-btn");
  const uploadMenu = document.getElementById("upload-menu");

  if (!clothingBtn || !clothingMenu || !uploadBtn || !uploadMenu) {
    console.error("Dropdown elements not found");
    return;
  }

  // Toggle clothing dropdown
  clothingBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    clothingMenu.classList.toggle("show");
    uploadMenu.classList.remove("show");
  });

  // Toggle upload dropdown
  uploadBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    uploadMenu.classList.toggle("show");
    clothingMenu.classList.remove("show");
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.matches(".dropdown-btn") && !e.target.closest(".dropdown-content")) {
      clothingMenu.classList.remove("show");
      uploadMenu.classList.remove("show");
    }
  });

  // Clothing menu options
  document.querySelectorAll('#clothing-menu a').forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const category = item.getAttribute("data-category");
      changeCategory(category);
      clothingMenu.classList.remove("show");
    });
  });

  // Upload menu options
  const fileInput = document.getElementById("file-input");
  let currentUploadType = "";
  
  document.querySelectorAll('#upload-menu a').forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      currentUploadType = item.getAttribute("data-upload");
      fileInput.click(); // Trigger file input
      uploadMenu.classList.remove("show");
    });
  });

  // Handle file input change
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && currentUploadType) {
      uploadImage(file, currentUploadType);
      // Reset input
      e.target.value = "";
    }
  });
}

// ---- UPLOAD FUNCTIONALITY ----
async function uploadImage(file, clothingType) {
  const API_URL = "http://localhost:5000"; // Change if your API is on a different port
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', clothingType);

  try {
    const response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    
    if (response.ok) {
      console.log("Upload successful:", data);
      console.log("Current category:", currentCategory, "Upload type:", clothingType);
      
      // Get the full image URL
      const fullImageUrl = data.image_url.startsWith('http') 
        ? data.image_url 
        : `${API_URL}${data.image_url}`;
      
      console.log("Adding image URL:", fullImageUrl);
      
      // Add the uploaded image to the category
      if (allImages[clothingType]) {
        allImages[clothingType].push(fullImageUrl);
      } else {
        allImages[clothingType] = [fullImageUrl];
      }
      
      console.log("Updated images for", clothingType, ":", allImages[clothingType]);
      
      // Reload images from server to get all uploaded items
      await loadImagesFromAPI(clothingType);
      
      // Show success
      alert(`Image uploaded successfully as ${clothingType}! Switch to that category to see it.`);
      
      // If we're currently viewing this category or all, reload the images
      if (currentCategory === clothingType || currentCategory === "all") {
        console.log("Reloading category:", currentCategory);
        await changeCategory(currentCategory);
      }
    } else {
      console.error("Upload failed:", data.error);
      alert("Upload failed: " + data.error);
    }
  } catch (error) {
    console.error("Error uploading image:", error);
    alert("Error uploading image. Make sure the Flask server is running.");
  }
}

// Load images from Flask API
async function loadImagesFromAPI(category = null) {
  const API_URL = "http://localhost:5000";
  
  try {
    let response;
    // Handle plural/singular forms
    let apiCategory = category;
    if (category === 'shirts') apiCategory = 'shirt';
    if (category === 'sweaters') apiCategory = 'sweater';
    if (category === 'shoes') apiCategory = 'shoes';
    if (category === 'pants') apiCategory = 'pants';
    
    if (apiCategory && apiCategory !== 'all') {
      response = await fetch(`${API_URL}/api/clothing-pieces/${apiCategory}`);
      console.log(`Fetching images for category: ${apiCategory}`);
    } else {
      response = await fetch(`${API_URL}/api/clothing-pieces`);
      console.log("Fetching all images");
    }
    
    if (response.ok) {
      const data = await response.json();
      console.log(`Loaded ${data.length} pieces from API:`, data);
      
      // Group images by type from the API
      const apiImagesByType = {};
      
      data.forEach(piece => {
        const type = piece.type.toLowerCase();
        const imgUrl = piece.image_url.startsWith('http') 
          ? piece.image_url 
          : `${API_URL}${piece.image_url}`;
        
        // Normalize type names
        let normalizedType = type;
        if (type === 'shirts' || type === 'shirt') normalizedType = 'shirts';
        else if (type === 'sweater' || type === 'sweaters') normalizedType = 'sweaters';
        else if (type === 'pant' || type === 'pants') normalizedType = 'pants';
        else if (type === 'shoe' || type === 'shoes') normalizedType = 'shoes';
        
        if (!apiImagesByType[normalizedType]) {
          apiImagesByType[normalizedType] = [];
        }
        apiImagesByType[normalizedType].push(imgUrl);
      });
      
      // Replace placeholder images with real uploaded images
      Object.keys(apiImagesByType).forEach(type => {
        if (allImages[type] && apiImagesByType[type].length > 0) {
          // Replace the first placeholder with uploaded images
          const placeholders = allImages[type].filter(url => url.includes('placehold.co'));
          const uploaded = allImages[type].filter(url => !url.includes('placehold.co'));
          const newImages = [...uploaded, ...apiImagesByType[type]];
          
          // Remove duplicates
          allImages[type] = [...new Set(newImages)];
          
          console.log(`Updated ${type} with ${apiImagesByType[type].length} uploaded images. Total: ${allImages[type].length}`);
        } else if (apiImagesByType[type].length > 0) {
          // If category doesn't exist yet, create it
          allImages[type] = apiImagesByType[type];
          console.log(`Created ${type} category with ${apiImagesByType[type].length} images`);
        }
      });
      
      console.log("Final images:", Object.keys(allImages).map(k => `${k}: ${allImages[k].length}`));
    } else {
      console.error("API response not ok:", response.status);
    }
  } catch (error) {
    console.error("Error loading images from API:", error);
  }
}

// Initialize dropdowns when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDropdowns);
} else {
  initDropdowns();
}

// Optional: hook a manual results button if present
const showResultsBtn = document.getElementById("showResults");
if (showResultsBtn) showResultsBtn.addEventListener("click", showTopTwo);

// Initialize app - load images from API first
async function initializeApp() {
  await loadImagesFromAPI();
  init();
}

initializeApp();
