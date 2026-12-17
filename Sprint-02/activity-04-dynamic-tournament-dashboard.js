
/*
==========================================================
SMART SPORTS TOURNAMENT MANAGEMENT SYSTEM
SPRINT 2 - ACTIVITY 4
DYNAMIC TOURNAMENT DASHBOARD USING DOM MANIPULATION
==========================================================
*/

// 1. Declare Tournament Records

let tournaments = [
    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Championship",
        sportCategory: "Cricket",
        venue: "CVR Sports Ground",
        registrationFee: 2000,
        startDate: "2026-08-10",
        maxTeamCapacity: 16,
        registeredTeams: 10,
        registrationOpen: true
    },
    {
        tournamentId: "T102",
        tournamentName: "University Football League",
        sportCategory: "Football",
        venue: "University Stadium",
        registrationFee: 1500,
        startDate: "2026-08-15",
        maxTeamCapacity: 12,
        registeredTeams: 12,
        registrationOpen: false
    },
    {
        tournamentId: "T103",
        tournamentName: "State Level Basketball Tournament",
        sportCategory: "Basketball",
        venue: "Indoor Sports Complex",
        registrationFee: 1800,
        startDate: "2026-09-05",
        maxTeamCapacity: 10,
        registeredTeams: 6,
        registrationOpen: true
    },
    {
        tournamentId: "T104",
        tournamentName: "Inter College Volleyball Tournament",
        sportCategory: "Volleyball",
        venue: "CVR Sports Ground",
        registrationFee: 1200,
        startDate: "2026-09-12",
        maxTeamCapacity: 8,
        registeredTeams: 5,
        registrationOpen: true
    },
    {
        tournamentId: "T105",
        tournamentName: "District Level Cricket Tournament",
        sportCategory: "Cricket",
        venue: "District Sports Stadium",
        registrationFee: 2500,
        startDate: "2026-10-01",
        maxTeamCapacity: 20,
        registeredTeams: 20,
        registrationOpen: false
    }
];

// 2. Select HTML Elements Using DOM Selection Methods

const tournamentContainer = document.getElementById("tournamentContainer");
const tournamentCount = document.getElementById("tournamentCount");
const emptyMessage = document.querySelector("#emptyMessage");
const tournamentForm = document.getElementById("tournamentForm");
const message = document.querySelector("#message");

// 3. Function to Display Tournament Count

const updateTournamentCount = () => {

    const cards = document.querySelectorAll(".tournament-card");

    tournamentCount.textContent = cards.length;
};

// 4. Function to Display Tournament Cards Dynamically

const displayTournaments = () => {

    // Clear previously displayed cards
    tournamentContainer.innerHTML = "";

    // Display an empty-state message when no records exist
    if (tournaments.length === 0) {
        emptyMessage.textContent = "No tournaments are currently available.";
        updateTournamentCount();
        return;
    }

    emptyMessage.textContent = "";

    // Create individual tournament cards
    tournaments.forEach(tournament => {

        const card = document.createElement("div");

        card.classList.add("tournament-card");

        const isOpen =
            tournament.registrationOpen &&
            tournament.registeredTeams < tournament.maxTeamCapacity;

        // Highlight tournaments based on registration status
        if (isOpen) {
            card.classList.add("registration-open");
        } else {
            card.classList.add("registration-closed");
        }

        // Store the tournament ID as an HTML attribute
        card.setAttribute("data-tournament-id", tournament.tournamentId);

        card.innerHTML = `
            <h3></h3>
            <p><strong>Tournament ID:</strong> <span class="tournament-id"></span></p>
            <p><strong>Sport Category:</strong> <span class="sport"></span></p>
            <p><strong>Venue:</strong> <span class="venue"></span></p>
            <p><strong>Registration Fee:</strong> Rs. <span class="fee"></span></p>
            <p><strong>Start Date:</strong> <span class="date"></span></p>
            <p><strong>Maximum Team Capacity:</strong> <span class="capacity"></span></p>
            <p><strong>Registered Teams:</strong> <span class="registered"></span></p>
            <p><strong>Registration Status:</strong>
                <span class="status"></span>
            </p>
            <button class="edit-button" type="button">Modify</button>
            <button class="remove-button" type="button">Remove</button>
        `;

        // Populate card content using textContent
        card.querySelector("h3").textContent = tournament.tournamentName;
        card.querySelector(".tournament-id").textContent = tournament.tournamentId;
        card.querySelector(".sport").textContent = tournament.sportCategory;
        card.querySelector(".venue").textContent = tournament.venue;
        card.querySelector(".fee").textContent = tournament.registrationFee;
        card.querySelector(".date").textContent = tournament.startDate;
        card.querySelector(".capacity").textContent = tournament.maxTeamCapacity;
        card.querySelector(".registered").textContent = tournament.registeredTeams;

        const statusElement = card.querySelector(".status");

        statusElement.textContent = isOpen ? "OPEN" : "CLOSED";

        statusElement.classList.add(
            isOpen ? "status-open" : "status-closed"
        );

        // Add the completed card to the dashboard
        tournamentContainer.appendChild(card);
    });

    updateTournamentCount();
};

// 5. Function to Add a New Tournament

const addTournament = (newTournament) => {

    const existingTournament = tournaments.find(
        tournament => tournament.tournamentId === newTournament.tournamentId
    );

    if (existingTournament) {
        message.textContent =
            `Tournament ID ${newTournament.tournamentId} already exists.`;
        message.style.color = "red";
        return false;
    }

    tournaments.push(newTournament);

    displayTournaments();

    message.textContent =
        `Tournament ${newTournament.tournamentName} added successfully.`;

    message.style.color = "green";

    return true;
};


// 6. Function to Modify Tournament Information

const modifyTournament = (tournamentId) => {

    const tournament = tournaments.find(
        item => item.tournamentId === tournamentId
    );

    if (!tournament) {
        return;
    }

    const updatedVenue = prompt(
        "Enter updated venue:",
        tournament.venue
    );

    if (updatedVenue === null) {
        return;
    }

    if (updatedVenue.trim() === "") {
        alert("Venue cannot be empty.");
        return;
    }

    const updatedFee = prompt(
        "Enter updated registration fee:",
        tournament.registrationFee
    );

    if (updatedFee === null) {
        return;
    }

    const fee = Number(updatedFee);

    if (!Number.isFinite(fee) || fee <= 0) {
        alert("Enter a valid registration fee.");
        return;
    }

    tournament.venue = updatedVenue.trim();
    tournament.registrationFee = fee;

    displayTournaments();

    message.textContent = `Tournament ${tournamentId} updated successfully.`;
    message.style.color = "green";
};

// 7. Function to Remove a Tournament

const removeTournament = (tournamentId) => {

    const tournamentIndex = tournaments.findIndex(
        tournament => tournament.tournamentId === tournamentId
    );

    if (tournamentIndex === -1) {
        return;
    }

    const removedTournament = tournaments[tournamentIndex];

    tournaments.splice(tournamentIndex, 1);

    displayTournaments();

    message.textContent =
        `Tournament ${removedTournament.tournamentId} removed successfully.`;

    message.style.color = "green";
};

// 8. Handle Modify and Remove Button Clicks

tournamentContainer.addEventListener("click", (event) => {

    const card = event.target.closest(".tournament-card");

    if (!card) {
        return;
    }

    const tournamentId = card.getAttribute("data-tournament-id");

    if (event.target.classList.contains("edit-button")) {
        modifyTournament(tournamentId);
    }

    if (event.target.classList.contains("remove-button")) {
        removeTournament(tournamentId);
    }
});

// 9. Handle New Tournament Form Submission

tournamentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const newTournament = {
        tournamentId: document.getElementById("tournamentId").value.trim(),
        tournamentName: document.getElementById("tournamentName").value.trim(),
        sportCategory: document.getElementById("sportCategory").value,
        venue: document.getElementById("venue").value.trim(),
        registrationFee: Number(
            document.getElementById("registrationFee").value
        ),
        startDate: document.getElementById("startDate").value,
        maxTeamCapacity: Number(
            document.getElementById("maxTeamCapacity").value
        ),
        registeredTeams: 0,
        registrationOpen:
            document.getElementById("registrationOpen").value === "true"
    };

    // Validate Tournament Information

    if (
        !newTournament.tournamentId ||
        !newTournament.tournamentName ||
        !newTournament.sportCategory ||
        !newTournament.venue ||
        !newTournament.startDate ||
        !Number.isFinite(newTournament.registrationFee) ||
        newTournament.registrationFee <= 0 ||
        !Number.isInteger(newTournament.maxTeamCapacity) ||
        newTournament.maxTeamCapacity <= 0
    ) {
        message.textContent =
            "Please enter valid tournament information.";

        message.style.color = "red";
        return;
    }

    // Add the tournament only once

    const isAdded = addTournament(newTournament);

    // Reset the form only after successful addition

    if (isAdded) {
        tournamentForm.reset();
    }

});

// 10. Display Initial Tournament Dashboard

displayTournaments();