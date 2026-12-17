// =====================================================
// SPRINT 2 - ACTIVITY 5
// INTERACTIVE TEAM REGISTRATION FORM
// =====================================================


// 1. TOURNAMENT INFORMATION

const tournaments = [
    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Championship",
        sportCategory: "Cricket",
        minimumPlayers: 11
    },
    {
        tournamentId: "T102",
        tournamentName: "University Football League",
        sportCategory: "Football",
        minimumPlayers: 11
    },
    {
        tournamentId: "T103",
        tournamentName: "State Level Basketball Tournament",
        sportCategory: "Basketball",
        minimumPlayers: 5
    },
    {
        tournamentId: "T104",
        tournamentName: "Inter College Volleyball Tournament",
        sportCategory: "Volleyball",
        minimumPlayers: 6
    }
];


// 2. REGISTERED TEAM INFORMATION

let registeredTeams = [];


// 3. ACCESS HTML ELEMENTS

const registrationForm = document.getElementById("registrationForm");

const teamNameInput = document.getElementById("teamName");
const sportCategoryInput = document.getElementById("sportCategory");
const captainNameInput = document.getElementById("captainName");
const contactNumberInput = document.getElementById("contactNumber");
const playerCountInput = document.getElementById("playerCount");
const tournamentIdInput = document.getElementById("tournamentId");

const message = document.getElementById("message");
const teamList = document.getElementById("teamList");
const registrationCount = document.getElementById("registrationCount");


// 4. DISPLAY REGISTRATION MESSAGE

const displayMessage = (text, type) => {
    message.textContent = text;
    message.className = type;
    message.style.display = "block";
};


// 5. VALIDATE MANDATORY FORM FIELDS

const validateForm = (team) => {

    if (
        !team.teamName ||
        !team.sportCategory ||
        !team.captainName ||
        !team.contactNumber ||
        !team.tournamentId
    ) {
        return "All fields are mandatory.";
    }

    if (!/^[A-Za-z ]+$/.test(team.teamName)) {
        return "Team name should contain only letters and spaces.";
    }

    if (!/^[A-Za-z ]+$/.test(team.captainName)) {
        return "Captain name should contain only letters and spaces.";
    }

    if (!/^[0-9]{10}$/.test(team.contactNumber)) {
        return "Contact number must contain exactly 10 digits.";
    }

    if (
        !Number.isInteger(team.playerCount) ||
        team.playerCount <= 0
    ) {
        return "Enter a valid number of players.";
    }

    return null;
};


// 6. VALIDATE TOURNAMENT AND PLAYER COUNT

const validateTournament = (team) => {

    const selectedTournament = tournaments.find(
        tournament => tournament.tournamentId === team.tournamentId
    );

    if (!selectedTournament) {
        return "Selected tournament not found.";
    }

    if (selectedTournament.sportCategory !== team.sportCategory) {
        return "Selected sport does not match the tournament category.";
    }

    if (team.playerCount < selectedTournament.minimumPlayers) {
        return `Minimum ${selectedTournament.minimumPlayers} players are required for ${selectedTournament.sportCategory}.`;
    }

    return null;
};


// 7. CHECK DUPLICATE TEAM REGISTRATION

const checkDuplicateRegistration = (team) => {

    return registeredTeams.some(
        registeredTeam =>
            registeredTeam.teamName.toLowerCase() === team.teamName.toLowerCase() &&
            registeredTeam.tournamentId === team.tournamentId
    );
};


// 8. DISPLAY REGISTERED TEAMS

const displayRegisteredTeams = () => {

    teamList.innerHTML = "";

    registeredTeams.forEach(team => {

        const teamCard = document.createElement("div");

        teamCard.classList.add("registration-card");

        teamCard.innerHTML = `
            <strong>Team Name:</strong> ${team.teamName}<br>
            <strong>Sport:</strong> ${team.sportCategory}<br>
            <strong>Captain:</strong> ${team.captainName}<br>
            <strong>Contact:</strong> ${team.contactNumber}<br>
            <strong>Players:</strong> ${team.playerCount}<br>
            <strong>Tournament ID:</strong> ${team.tournamentId}
        `;

        teamList.appendChild(teamCard);
    });

    registrationCount.textContent =
        `Total Registered Teams: ${registeredTeams.length}`;
};


// 9. HANDLE FORM SUBMISSION

registrationForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const team = {
        teamName: teamNameInput.value.trim(),
        sportCategory: sportCategoryInput.value,
        captainName: captainNameInput.value.trim(),
        contactNumber: contactNumberInput.value.trim(),
        playerCount: Number(playerCountInput.value),
        tournamentId: tournamentIdInput.value
    };

    const formError = validateForm(team);

    if (formError) {
        displayMessage(formError, "error");
        return;
    }

    const tournamentError = validateTournament(team);

    if (tournamentError) {
        displayMessage(tournamentError, "error");
        return;
    }

    if (checkDuplicateRegistration(team)) {
        displayMessage(
            `Team ${team.teamName} is already registered for tournament ${team.tournamentId}.`,
            "error"
        );
        return;
    }

    registeredTeams.push(team);

    displayRegisteredTeams();

    displayMessage(
        `Team ${team.teamName} registered successfully for tournament ${team.tournamentId}.`,
        "success"
    );

    registrationForm.reset();

});


// 10. HANDLE INPUT EVENTS

teamNameInput.addEventListener("input", (event) => {

    if (event.target.value.trim() !== "") {
        message.style.display = "none";
    }

});


// 11. HANDLE SPORT CATEGORY CHANGE

sportCategoryInput.addEventListener("change", (event) => {

    const selectedSport = event.target.value;

    console.log("Selected Sport Category:", selectedSport);

});


// 12. HANDLE BUTTON CLICK EVENT

const registerButton = registrationForm.querySelector("button");

registerButton.addEventListener("click", (event) => {

    console.log("Register Team button clicked.");

});


// 13. HANDLE EVENT BUBBLING

registrationForm.addEventListener("click", (event) => {

    if (event.target.tagName === "BUTTON") {
        console.log("Click event bubbled to the registration form.");
    }

});


// 14. INITIAL DISPLAY

displayRegisteredTeams();