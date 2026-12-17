// SafeVision AI - Frontend JavaScript

const videoInput = document.getElementById("videoInput");
const fileStatus = document.getElementById("fileStatus");

let selectedVideo = null;

// Handle video upload
function uploadVideo() {

    const file = videoInput.files[0];

    if (!file) {
        fileStatus.textContent = "Please select a video first.";
        fileStatus.style.color = "#ff7070";
        return;
    }

    // Validate video format
    if (!file.type.startsWith("video/")) {
        fileStatus.textContent = "Invalid file. Please select a video.";
        fileStatus.style.color = "#ff7070";
        return;
    }

    // Maximum file size: 100 MB
    const maxSize = 100 * 1024 * 1024;

    if (file.size > maxSize) {
        fileStatus.textContent = "Video must be smaller than 100 MB.";
        fileStatus.style.color = "#ff7070";
        return;
    }

    selectedVideo = file;

    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);

    fileStatus.style.color = "#45e6a0";

    fileStatus.innerHTML = `
        <strong>Video selected successfully!</strong><br><br>
        Filename: ${escapeHTML(file.name)}<br>
        File size: ${sizeInMB} MB<br><br>
        Ready for AI processing.
    `;

    showVideoPreview(file);
}


// Display video preview
function showVideoPreview(file) {

    let preview = document.getElementById("videoPreview");

    if (!preview) {

        preview = document.createElement("video");

        preview.id = "videoPreview";
        preview.controls = true;
        preview.style.width = "100%";
        preview.style.maxWidth = "500px";
        preview.style.marginTop = "20px";
        preview.style.borderRadius = "10px";

        document.querySelector(".upload-box").appendChild(preview);
    }

    if (preview.dataset.objectUrl) {
        URL.revokeObjectURL(preview.dataset.objectUrl);
    }

    const videoURL = URL.createObjectURL(file);

    preview.src = videoURL;
    preview.dataset.objectUrl = videoURL;
}


// Safely display filenames
function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


// Reset when a new file is selected
videoInput.addEventListener("change", function() {

    selectedVideo = null;

    fileStatus.textContent = "";

    const preview = document.getElementById("videoPreview");

    if (preview) {
        URL.revokeObjectURL(preview.dataset.objectUrl);
        preview.remove();
    }

});