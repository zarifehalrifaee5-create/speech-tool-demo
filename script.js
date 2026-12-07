// Modified from MDN web Speech API basic examples.
// --- START OF CITED CODE ---
// Cited code source: https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance 
// Modified for this project to work inside a custom PhraseItem class:

"use strict";

// class & Constructor & Methods
class PhraseItem {
    constructor(text) {
        this.text = text;
    }

    // Method to speak the phrase using the Web Speech API
    speak() {
        const utterance = new SpeechSynthesisUtterance(this.text);
        speechSynthesis.speak(utterance);
    }
}
// --- END OF CITED CODE ---



// Constants for DOM elements and saved phrases array
const savedPhrases = [];
const textInput = document.getElementById("textInput");
const speakBtn = document.getElementById("speakButton");
const stopBtn= document.getElementById("stopBtn");
const removeBtn = document.getElementById("removeBtn");
const phraseList = document.getElementById("phraseList");


// Function taking a parameter and returning a new PhraseItem object.
function createPhraseItem(text) {
    return new PhraseItem(text);
}

// Function to use iteration to display the saved phrases in the list with a "Listen" button for each phrase.
function renderList() {
    phraseList.innerHTML = ""; // Clear the list before rendering

    for (let i = 0; i < savedPhrases.length; i++) {
        const item = savedPhrases[i];      // Access array item using index.
        const li = document.createElement("li");
        li.textContent = item.text + " ";

        // Create a "Listen" button for each phrase
        const replayButton = document.createElement("button");
        replayButton.textContent = "Listen";
        replayButton.addEventListener("click", () => {
            item.speak();
        });
        // Append the "Listen" button to the list item and then append the list item to the phrase list
        li.appendChild(replayButton);
        phraseList.appendChild(li);
    }
}

// Event listeners for the speak button, stop button, and remove button
speakBtn.addEventListener("click", () => {
    const text = textInput.value.trim();

    if (text === "") {
        alert("Please enter some text to speak.");
    } else {
        const newPhrase = createPhraseItem(text);
        newPhrase.speak(); // Speak the phrase immediately
        savedPhrases.push(newPhrase); // Add the new phrase to the saved phrases array
        renderList(); // Update the displayed list of saved phrases
        textInput.value = ""; // Clear the input field after speaking and saving the phrase
    }
});
// Event listener for the stop button to cancel speech synthesis
stopBtn.addEventListener("click", () => {
    // --- START OF CITED CODE (MDN Web Speech API, URL above) ---
    speechSynthesis.cancel();
    // --- END OF CITED CODE ---
});
// Event listener for the remove button to remove the last saved phrase
removeBtn.addEventListener("click", () => {
    if (savedPhrases.length > 0) {
        savedPhrases.pop();// Remove the last phrase from the saved phrases array
        renderList();// Update the displayed list of saved phrases
    }
});
