
// MARIA'S PORTRAIT ANIMATION

const mariaPortrait = document.getElementById("maria-portrait");

let mariaAnimation = null;
let mariaSpeakingFrame = false;


// Start Maria's speaking animation
function startMariaSpeaking() {

    if (mariaAnimation) return;

    mariaSpeakingFrame = true;
    mariaPortrait.src = "../../assets/characters/maria/MariaSpeaking.jpg";

    mariaAnimation = setInterval(() => {

        mariaSpeakingFrame = !mariaSpeakingFrame;

        if (mariaSpeakingFrame) {
            mariaPortrait.src = "../../assets/characters/maria/MariaSpeaking.jpg";
        } else {
            mariaPortrait.src = "../../assets/characters/maria/MariaSpeakingTeeth.jpg";
        }

    }, 1500);
}


// Return Maria to her idle image
function stopMariaSpeaking() {

    clearInterval(mariaAnimation);

    mariaAnimation = null;
    mariaSpeakingFrame = false;

    mariaPortrait.src = "../../assets/characters/maria/MariaIdle.jpg";
}


// MARIA'S DIALOGUE SYSTEM

const mariaDialogue = [
    {
        speaker: "MARIA",
        text: "So, you're here about Dr. Voss."
    },
    {
        speaker: "MARIA",
        text: "Go ahead, ask your questions. I want this solved quickly. Work can't wait."
    }
];

let currentMariaDialogue = 0;
let mariaDialogueTyping = false;
let mariaInterviewStarted = false;

const mariaDialogueText = document.getElementById("maria-dialogue-text");
const mariaDialogueSpeaker = document.getElementById("maria-speaker");
const mariaDialogueNext = document.getElementById("maria-dialogue-next");

let mariaTypingInterval = null;


// Display a dialogue line

function showMariaDialogue() {

    if (currentMariaDialogue >= mariaDialogue.length) {
        mariaDialogueSpeaker.textContent = "SYSTEM";
        mariaDialogueText.textContent = "INTERVIEW SEGMENT COMPLETE.";
        mariaDialogueNext.textContent = "END OF SEGMENT";
        mariaDialogueNext.disabled = true;
        return;
    }

    const line = mariaDialogue[currentMariaDialogue];

    mariaDialogueSpeaker.textContent = line.speaker;
    mariaDialogueText.textContent = "";

    mariaDialogueTyping = true;
    startMariaSpeaking();

    let characterIndex = 0;

    mariaTypingInterval = setInterval(() => {

        mariaDialogueText.textContent += line.text[characterIndex];
        characterIndex++;

        if (characterIndex >= line.text.length) {

            clearInterval(mariaTypingInterval);
            mariaTypingInterval = null;

            mariaDialogueTyping = false;
            stopMariaSpeaking();

            mariaDialogueNext.textContent = "CONTINUE →";
        }

    }, 35);
}


// Advance dialogue

mariaDialogueNext.addEventListener("click", () => {

    if (!mariaInterviewStarted) {
        mariaInterviewStarted = true;
        showMariaDialogue();
        return;
    }

    if (mariaDialogueTyping) {

        clearInterval(mariaTypingInterval);
        mariaTypingInterval = null;

        mariaDialogueText.textContent =
            mariaDialogue[currentMariaDialogue].text;

        mariaDialogueTyping = false;
        stopMariaSpeaking();

        mariaDialogueNext.textContent = "CONTINUE →";
        return;
    }

    currentMariaDialogue++;
    showMariaDialogue();

});


// QUESTION CATEGORY SELECTION

const mariaIncidentButton = document.getElementById("incident-questions");
const mariaEvidenceButton = document.getElementById("evidence-questions");

const mariaIncidentList = document.getElementById("incident-question-list");
const mariaEvidenceList = document.getElementById("evidence-question-list");


mariaIncidentButton.addEventListener("click", () => {

    mariaIncidentList.classList.toggle("hidden");
    mariaEvidenceList.classList.add("hidden");

});


mariaEvidenceButton.addEventListener("click", () => {

    mariaEvidenceList.classList.toggle("hidden");
    mariaIncidentList.classList.add("hidden");

});
