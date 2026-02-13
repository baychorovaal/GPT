const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const dropArea = document.getElementById("drop-area");
const preview = document.getElementById("preview");
const result = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");

// Open file dialog
browseBtn.addEventListener("click", () => fileInput.click());

// Click anywhere on drop area
dropArea.addEventListener("click", () => fileInput.click());

// File selected
fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) handleImage(file);
});

// Drag & drop
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropArea.style.background = "rgba(212, 175, 55, 0.1)";
});

dropArea.addEventListener("dragleave", () => {
    dropArea.style.background = "transparent";
});

dropArea.addEventListener("drop", (e) => {
    e.preventDefault();
    dropArea.style.background = "transparent";
    const file = e.dataTransfer.files[0];
    if (file) handleImage(file);
});

// Handle Image
function handleImage(file) {
    const reader = new FileReader();

    reader.onload = function (event) {
        preview.src = event.target.result;
        preview.style.display = "block";

        // Hide upload area
        dropArea.style.display = "none";

        // Show reset button
        resetBtn.classList.remove("hidden");

        analyzeImage(preview);
    };

    reader.readAsDataURL(file);
}

// Analyze brightness
function analyzeImage(img) {
    img.onload = function () {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        ctx.drawImage(img, 0, 0);

        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

        let totalBrightness = 0;

        for (let i = 0; i < data.length; i += 4) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            const brightness = 0.299 * r + 0.587 * g + 0.114 * b;
            totalBrightness += brightness;
        }

        const avgBrightness = totalBrightness / (data.length / 4);

        displayResult(avgBrightness);
    };
}

// Show result
function displayResult(brightness) {
    const threshold = 128;

    result.classList.remove("show");

    setTimeout(() => {
        result.textContent = brightness < threshold ? "🌙" : "☀️";
        result.classList.add("show");
    }, 200);
}

// Reset
resetBtn.addEventListener("click", () => {
    preview.src = "";
    preview.style.display = "none";
    result.textContent = "";
    result.classList.remove("show");
    fileInput.value = "";

    dropArea.style.display = "block";
    resetBtn.classList.add("hidden");
});