
const examineButton = document.getElementById("voss-examine-button");

const vossDialogue = document.getElementById("voss-dialogue");
const vossSpeaker = document.getElementById("voss-speaker");

examineButton.addEventListener("click", () => {

    vossSpeaker.textContent = "SYSTEM";

    vossDialogue.textContent =
        "The body of Dr. Elias Voss.";

    examineButton.textContent = "EXAMINATION COMPLETE";
    examineButton.disabled = true;

});
