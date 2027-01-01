// Owner: Amiirahesham | Issue: #31

const SAMPLE_RESPONSE =
    "The main heading stands out by size, while the primary CTA gets emphasis through contrast. I would tighten the spacing above the action.";

const textBtn = document.getElementById("text-btn");
const urlBtn = document.getElementById("url-btn");
const textField = document.getElementById("text-field");
const urlField = document.getElementById("url-field");
const responseText = document.getElementById("response-text");
const responseUrl = document.getElementById("response-url");
const sampleBtn = document.getElementById("sample-btn");
const submitBtn = document.getElementById("submit-btn");
const form = document.getElementById("submission-form");
const messageBox = document.getElementById("form-message");

let mode = "text";

// Shows a feedback alert message (e.g., "success" or "error") on the form.
function showMessage(text, type) {
    messageBox.className = `alert ${type}`;
    messageBox.textContent = text;
    messageBox.hidden = false;
}

// Hides and clears the form feedback alert.
function hideMessage() {
    messageBox.hidden = true;
    messageBox.textContent = "";
}

// Checks whether a submitted link is a valid http:// or https:// URL.
function isValidUrl(value) {
    try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
}

// Enables or disables the submit button and toggles the sample-fill button.
function updateButtons() {
    const value = mode === "text"
        ? responseText.value.trim()
        : responseUrl.value.trim();

    submitBtn.disabled = value.length === 0;
    sampleBtn.hidden = mode !== "text" || value.length > 0;
}

// Switches the submission form between "text" response mode and "url" mode.
function setMode(nextMode) {
    mode = nextMode;
    const isText = mode === "text";

    textField.hidden = !isText;
    urlField.hidden = isText;

    textBtn.className = isText ? "btn soft" : "btn ghost";
    urlBtn.className = isText ? "btn ghost" : "btn soft";

    hideMessage();
    updateButtons();
}

textBtn.addEventListener("click", () => setMode("text"));
urlBtn.addEventListener("click", () => setMode("url"));

responseText.addEventListener("input", () => {
    hideMessage();
    updateButtons();
});

responseUrl.addEventListener("input", () => {
    hideMessage();
    updateButtons();
});

sampleBtn.addEventListener("click", () => {
    responseText.value = SAMPLE_RESPONSE;
    hideMessage();
    updateButtons();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    hideMessage();

    if (mode === "text") {
        const value = responseText.value.trim();
        if (value.length === 0) {
            showMessage("Please write your response before submitting.", "error");
            return;
        }
    } else {
        const value = responseUrl.value.trim();
        if (!isValidUrl(value)) {
            showMessage("Please enter a valid URL starting with http:// or https://.", "error");
            return;
        }
    }

    // Call your assignment service / StorageManager here to save the submission.
    showMessage("Assignment submitted.", "success");
});