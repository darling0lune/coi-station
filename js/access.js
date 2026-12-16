

const accessForm = document.getElementById("access-form");
const accessMessage = document.getElementById("access-message");

accessForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value
        .trim()
        .toLowerCase();

    const password = document.getElementById("password").value;

    accessMessage.textContent = "AUTHENTICATING...";

    // Convert the personnel username into its Supabase email.
    const email = `${username}@coi-station.local`;

    // Authenticate with Supabase.
    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        accessMessage.textContent = "ACCESS DENIED. INVALID CREDENTIALS.";
        return;
    }

    // Retrieve the character assigned to this account.
    const { data: profile, error: profileError } = await supabaseClient
        .from("player_profiles")
        .select("character_id")
        .eq("id", data.user.id)
        .single();

   console.log("Authenticated user:", data.user.id);
console.log("Retrieved profile:", profile);
console.log("Profile error:", profileError);

if (profileError || !profile) {
    await supabaseClient.auth.signOut();
    accessMessage.textContent = "ACCESS DENIED. NO PERSONNEL PROFILE FOUND.";
    return;
}

    // Redirect to the assigned personnel page.
    window.location.href =
        `../interrogation/${profile.character_id}/index.html`;
});
