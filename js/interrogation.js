// AVA'S PORTRAIT ANIMATION

const avaPortrait = document.getElementById("ava-portrait");

let avaAnimation = null;
let avaSpeakingFrame = false;

let currentDialogue = 0;
let dialogueTyping = false;
let interviewStarted = false;


// Start Ava's speaking animation
function startAvaSpeaking() {

    // Prevent multiple animations running at once
    if (avaAnimation) return;

    // Show the first speaking image immediately
    avaSpeakingFrame = true;
    avaPortrait.src = "../../assets/characters/ava/AvaSpeaking.jpg";

    // Alternate between the speaking images
    avaAnimation = setInterval(() => {

        avaSpeakingFrame = !avaSpeakingFrame;

        if (avaSpeakingFrame) {
            avaPortrait.src = "../../assets/characters/ava/AvaSpeaking.jpg";
        } else {
            avaPortrait.src = "../../assets/characters/ava/AvaSpeakingEyes.jpg";
        }

    }, 2000);
}


// Return Ava to her idle image
function stopAvaSpeaking() {

    clearInterval(avaAnimation);

    avaAnimation = null;
    avaSpeakingFrame = false;

    avaPortrait.src = "../../assets/characters/ava/AvaIdle.jpg";
}



// AVA'S DIALOGUE SYSTEM

const avaDialogue = [
    {
        speaker: "AVA",
        text: "I assume you're here because of the incident with Dr. Voss."
    },
    {
        speaker: "AVA",
        text: "I have already given my statement. Is there something you don't get?"
    },
    {
        speaker: "AVA",
        text: "Get on with it. I don't have the time for this."
    },
    {
        speaker: "AVA",
        text: "If you insist on digging into this, speak with Maria. She was closer to the situation than I was."
    },
    {
        speaker: "AVA",
        text: "Her personnel login is as follows."
    },
    {
        speaker: "SYSTEM",
        text: "PERSONNEL LOGIN IDENTIFIED: MARIA | USERNAME: maria | PASSWORD: H#@K@EqN72"
    }
];


const dialogueText = document.getElementById("ava-dialogue-text");
const dialogueSpeaker = document.getElementById("ava-speaker");
const dialogueNext = document.getElementById("ava-dialogue-next");

let typingInterval = null;


// Display a dialogue line

function showAvaDialogue() {

    if (currentDialogue >= activeDialogue.length) {
        dialogueSpeaker.textContent = "SYSTEM";
        dialogueText.textContent = "INTERVIEW SEGMENT COMPLETE.";
        dialogueNext.textContent = "END OF SEGMENT";
        dialogueNext.disabled = true;
        return;
    }

    const line = activeDialogue[currentDialogue];

    dialogueSpeaker.textContent = line.speaker;
    dialogueText.textContent = "";

    dialogueTyping = true;
    startAvaSpeaking();

    let characterIndex = 0;

    typingInterval = setInterval(() => {

        dialogueText.textContent += line.text[characterIndex];
        characterIndex++;

        if (characterIndex >= line.text.length) {
            clearInterval(typingInterval);
            typingInterval = null;

            dialogueTyping = false;
            stopAvaSpeaking();

            dialogueNext.textContent = "CONTINUE →";
        }

    }, 35);
}


// Advance dialogue
dialogueNext.addEventListener("click", () => {

    // Start the interview
    if (!interviewStarted) {
        interviewStarted = true;
        showAvaDialogue();
        return;
    }

    // Finish displaying the current line immediately
    if (dialogueTyping) {
        clearInterval(typingInterval);
        typingInterval = null;

        dialogueText.textContent = activeDialogue[currentDialogue].text;

        dialogueTyping = false;
        stopAvaSpeaking();

        dialogueNext.textContent = "CONTINUE →";
        return;
    }

    // Advance to the next line
    currentDialogue++;
    showAvaDialogue();

});


// Start with the first line when the button is clicked
// AVA'S INCIDENT-RELATED ANSWERS

const avaQuestions = {

    "incident-1": [
        {
            speaker: "AVA",
            text: "Voss and I worked together for several years. Our professional relationship was... complicated."
        },
        {
            speaker: "AVA",
            text: "He was difficult to work with. Doesn't mean I wanted him dead."}
    ],

    "incident-2": [
        {
            speaker: "AVA",
            text: "I last saw Dr. Voss earlier that day. He was in his office."
        },
        {
            speaker: "AVA",
            text: "We spoke, but nothing particularly unusual happened."
        }
    ],

    "incident-3": [
        {
            speaker: "AVA",
            text: "I was in my private quarters."
        },
        {
            speaker: "AVA",
            text: "I had work to attend to, and saw no reason to leave. I cannot tell you what happened in the main office."
        }
    ]

    ,

    "suspect-1": [
        {
            speaker: "AVA",
            text: "I am a suspect?"
        },
        {
            speaker: "AVA",
            text: "I wouldn't know. I had nothing to do with this. As I said, I was in my private quarters."
        },
         {
            speaker: "AVA",
            text: "Look somewhere else. I don't have the information you need."
        }

    ],

    "suspect-2": [
        {
            speaker: "AVA",
            text: "You already asked this. I was in my private quarters, attending to work."
        }
    ]

};




// THE CURRENT DIALOGUE

let activeDialogue = avaDialogue;

// QUESTION CATEGORY SELECTION

// QUESTION CATEGORY SELECTION

const incidentButton = document.getElementById("incident-questions");
const evidenceButton = document.getElementById("evidence-questions");
const suspectButton = document.getElementById("suspect-questions");

const incidentList = document.getElementById("incident-question-list");
const evidenceList = document.getElementById("evidence-question-list");
const suspectList = document.getElementById("suspect-question-list");


// CHECK IF SUSPECTS DOCUMENT HAS BEEN READ

async function checkSuspectsUnlock() {

    const { data, error } = await supabaseClient
        .from("shared_unlocks")
        .select("unlock_id")
        .eq("unlock_id", "suspects_read")
        .maybeSingle();

    if (error) {
        console.error("Could not check suspect unlock:", error);
        return;
    }

    if (data) {
        suspectButton.classList.remove("hidden");
    }
}


// CATEGORY BUTTONS

incidentButton.addEventListener("click", () => {

    incidentList.classList.toggle("hidden");

    evidenceList.classList.add("hidden");
    suspectList.classList.add("hidden");

});


evidenceButton.addEventListener("click", () => {

    evidenceList.classList.toggle("hidden");

    incidentList.classList.add("hidden");
    suspectList.classList.add("hidden");

});


suspectButton.addEventListener("click", () => {

    suspectList.classList.toggle("hidden");

    incidentList.classList.add("hidden");
    evidenceList.classList.add("hidden");

});


// INITIALIZE

checkSuspectsUnlock();



// INCIDENT QUESTION SELECTION

document.querySelectorAll("[data-question]").forEach(button => {

    button.addEventListener("click", () => {

        const questionId = button.dataset.question;

        if (!avaQuestions[questionId]) return;

        activeDialogue = avaQuestions[questionId];
        currentDialogue = 0;

        interviewStarted = true;
        dialogueNext.disabled = false;
        dialogueNext.textContent = "CONTINUE →";

        showAvaDialogue();

    });

});