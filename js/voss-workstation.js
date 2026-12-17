
// VOSS WORKSTATION

const documentList = document.getElementById("voss-document-list");
const accessForm = document.getElementById("voss-access-form");
const accessCodeInput = document.getElementById("voss-access-code");
const accessMessage = document.getElementById("voss-access-message");

const documentViewer = document.getElementById("voss-document-viewer");
const documentTitle = document.getElementById("voss-document-title");
const documentContent = document.getElementById("voss-document-content");


// CHECK PLAYER SESSION

async function checkPlayerSession() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error || !data.session) {
        accessMessage.textContent = "ACCESS DENIED. PLEASE LOG IN FIRST.";
        accessForm.querySelector("button").disabled = true;
        return false;
    }

    return true;
}


// LOAD AVAILABLE DOCUMENTS

async function loadVossDocuments() {

    documentList.textContent = "RETRIEVING DOCUMENTS...";

    const { data: documents, error } = await supabaseClient
        .from("personnel_documents")
        .select("document_id, title, document_type, content")
        .in("character_id", ["voss", "shared"])
        .order("created_at", { ascending: true });

    if (error) {
        documentList.textContent = "ERROR RETRIEVING DOCUMENTS.";
        console.error(error);
        return;
    }

    documentList.replaceChildren();

    if (!documents || documents.length === 0) {
        const message = document.createElement("p");
        message.className = "intro";
        message.textContent =
            "NO DOCUMENTS AVAILABLE. ADDITIONAL AUTHORIZATION REQUIRED.";

        documentList.appendChild(message);
        return;
    }

    documents.forEach((doc) => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "question-button";
        button.textContent = `${doc.title} →`;

        button.addEventListener("click", () => {
            openVossDocument(doc);
        });

        documentList.appendChild(button);

    });
}


// OPEN A DOCUMENT

async function openVossDocument(doc) {

    documentTitle.textContent = doc.title;
    documentContent.textContent = doc.content;

    documentViewer.classList.remove("hidden");

    documentViewer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Mark SUSPECTS as read
    if (doc.document_id === "voss_suspects") {

        const { data, error } = await supabaseClient.functions.invoke(
            "redeem-access-code",
            {
                body: {
                    action: "mark_document_read",
                    document_id: "voss_suspects"
                }
            }
        );

       console.log("Suspects document read response:", {
    data,
    error
});

if (error || !data?.success) {
    console.error("Could not save document read status:", error || data);
}
}


// REDEEM AN ACCESS CODE

accessForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const code = accessCodeInput.value.trim().toUpperCase();

    if (!code) return;

    accessMessage.textContent = "VERIFYING AUTHORIZATION...";
    
    const { data, error } = await supabaseClient.functions.invoke(
        "redeem-access-code",
        {
            body: { code: code }
        }
    );

    if (error || !data?.success) {

        accessMessage.textContent =
            data?.error || "ACCESS DENIED. CODE NOT RECOGNIZED.";

        return;
    }

    accessMessage.textContent = "ACCESS GRANTED. DOCUMENT DIRECTORY UPDATED.";

    accessCodeInput.value = "";

    await loadVossDocuments();

});


// INITIALIZE WORKSTATION

async function initializeVossWorkstation() {

    const authenticated = await checkPlayerSession();

    if (!authenticated) return;

    await loadVossDocuments();

}

initializeVossWorkstation();
