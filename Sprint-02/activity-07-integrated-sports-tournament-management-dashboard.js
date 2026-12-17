// =====================================================
// SPRINT 2 - ACTIVITY 7
// INTEGRATED INTERACTIVE SPORTS TOURNAMENT
// MANAGEMENT DASHBOARD
// =====================================================

// 1. INITIAL TOURNAMENT INFORMATION

let tournaments = [
    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Championship",
        sportCategory: "Cricket",
        venue: "CVR Sports Ground",
        registrationFee: 2000,
        maxTeamCapacity: 16,
        registeredTeams: 1,
        registrationOpen: true
    },
    {
        tournamentId: "T102",
        tournamentName: "University Football League",
        sportCategory: "Football",
        venue: "University Stadium",
        registrationFee: 1500,
        maxTeamCapacity: 12,
        registeredTeams: 0,
        registrationOpen: true
    },
    {
        tournamentId: "T103",
        tournamentName: "State Level Basketball Tournament",
        sportCategory: "Basketball",
        venue: "Indoor Sports Complex",
        registrationFee: 1800,
        maxTeamCapacity: 10,
        registeredTeams: 0,
        registrationOpen: true
    },
    {
        tournamentId: "T104",
        tournamentName: "Inter College Volleyball Tournament",
        sportCategory: "Volleyball",
        venue: "College Volleyball Court",
        registrationFee: 1200,
        maxTeamCapacity: 8,
        registeredTeams: 0,
        registrationOpen: true
    }
];


// 2. INITIAL REGISTERED TEAM INFORMATION

let teams = [
    {
        teamId: "TM101",
        teamName: "Falcons",
        sportCategory: "Cricket",
        captainName: "Rahul",
        contactNumber: "9876543210",
        playerCount: 11,
        tournamentId: "T101"
    }
];


// 3. INITIAL PLAYER INFORMATION

let players = [
    {
        playerId: "P101",
        playerName: "Arjun",
        age: 22,
        playingPosition: "Bowler",
        jerseyNumber: 7,
        teamId: "TM101"
    },
    {
        playerId: "P102",
        playerName: "Kiran",
        age: 20,
        playingPosition: "All-Rounder",
        jerseyNumber: 10,
        teamId: "TM101"
    },
    {
        playerId: "P103",
        playerName: "Vijay",
        age: 22,
        playingPosition: "Batsman",
        jerseyNumber: 11,
        teamId: "TM101"
    },
    {
        playerId: "P104",
        playerName: "Rohit",
        age: 21,
        playingPosition: "Bowler",
        jerseyNumber: 15,
        teamId: "TM101"
    },
    {
        playerId: "P105",
        playerName: "Suresh",
        age: 23,
        playingPosition: "Wicket Keeper",
        jerseyNumber: 9,
        teamId: "TM101"
    }
];


// 4. ACCESS HTML ELEMENTS

const totalTournaments = document.getElementById("totalTournaments");
const totalTeams = document.getElementById("totalTeams");
const totalPlayers = document.getElementById("totalPlayers");

const tournamentList = document.getElementById("tournamentList");
const searchTournament = document.getElementById("searchTournament");
const filterSport = document.getElementById("filterSport");
const filterStatus = document.getElementById("filterStatus");
const sortTournament = document.getElementById("sortTournament");

const tournamentForm = document.getElementById("tournamentForm");
const tournamentMessage = document.getElementById("tournamentMessage");

const teamForm = document.getElementById("teamForm");
const teamMessage = document.getElementById("teamMessage");
const registeredTeamList = document.getElementById("registeredTeamList");

const playerForm = document.getElementById("playerForm");
const playerMessage = document.getElementById("playerMessage");
const playerList = document.getElementById("playerList");

const selectedTournament = document.getElementById("selectedTournament");
const playerTeam = document.getElementById("playerTeam");

const playerSubmitButton = document.getElementById("playerSubmitButton");


// 5. MINIMUM PLAYER REQUIREMENTS

const minimumPlayers = {
    Cricket: 11,
    Football: 11,
    Basketball: 5,
    Volleyball: 6
};


// 6. DISPLAY MESSAGES

const displayMessage = (element, message, type) => {

    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = "block";

};


// 7. UPDATE DASHBOARD STATISTICS

const updateDashboardStatistics = () => {

    totalTournaments.textContent = tournaments.length;

    totalTeams.textContent = teams.length;

    totalPlayers.textContent = players.length;

};


// 8. DISPLAY TOURNAMENT CARDS

const displayTournaments = () => {

    tournamentList.innerHTML = "";

    let filteredTournaments = [...tournaments];

    const searchText = searchTournament.value.trim().toLowerCase();

    if (searchText) {

        filteredTournaments = filteredTournaments.filter(
            tournament =>
                tournament.tournamentName.toLowerCase().includes(searchText) ||
                tournament.sportCategory.toLowerCase().includes(searchText)
        );

    }

    if (filterSport.value) {

        filteredTournaments = filteredTournaments.filter(
            tournament =>
                tournament.sportCategory === filterSport.value
        );

    }

    if (filterStatus.value) {

        filteredTournaments = filteredTournaments.filter(
            tournament => {

                const isOpen =
                    tournament.registrationOpen &&
                    tournament.registeredTeams < tournament.maxTeamCapacity;

                return filterStatus.value === "Open"
                    ? isOpen
                    : !isOpen;

            }
        );

    }

    if (sortTournament.value === "fee") {

        filteredTournaments.sort(
            (a, b) => a.registrationFee - b.registrationFee
        );

    } else if (sortTournament.value === "slots") {

        filteredTournaments.sort(
            (a, b) =>
                (b.maxTeamCapacity - b.registeredTeams) -
                (a.maxTeamCapacity - a.registeredTeams)
        );

    }

    if (filteredTournaments.length === 0) {

        tournamentList.innerHTML =
            `<p class="empty-message">No tournaments found.</p>`;

        return;

    }

    filteredTournaments.forEach(tournament => {

        const availableSlots =
            tournament.maxTeamCapacity - tournament.registeredTeams;

        const isOpen =
            tournament.registrationOpen && availableSlots > 0;

        const card = document.createElement("div");

        card.classList.add("tournament-card");

        card.setAttribute("data-id", tournament.tournamentId);

        const statusClass = isOpen ? "open-status" : "closed-status";

        const statusText = isOpen ? "Registration Open" : "Registration Closed";

        card.innerHTML = `
            <h3>${tournament.tournamentName}</h3>

            <p><strong>Tournament ID:</strong> ${tournament.tournamentId}</p>
            <p><strong>Sport:</strong> ${tournament.sportCategory}</p>
            <p><strong>Venue:</strong> ${tournament.venue}</p>
            <p><strong>Registration Fee:</strong> Rs. ${tournament.registrationFee}</p>
            <p><strong>Team Capacity:</strong> ${tournament.maxTeamCapacity}</p>
            <p><strong>Registered Teams:</strong> ${tournament.registeredTeams}</p>
            <p><strong>Available Slots:</strong> ${availableSlots}</p>

            <span class="${statusClass}">${statusText}</span>

            <br><br>

            <button class="edit-button"
                data-action="modify-tournament">
                Modify
            </button>

            <button class="remove-button"
                data-action="remove-tournament">
                Remove
            </button>
        `;

        tournamentList.appendChild(card);

    });

};


// 9. REFRESH TOURNAMENT SELECTION LIST

const updateTournamentDropdown = () => {

    selectedTournament.innerHTML =
        `<option value="">Select Tournament</option>`;

    tournaments.forEach(tournament => {

        const availableSlots =
            tournament.maxTeamCapacity - tournament.registeredTeams;

        if (tournament.registrationOpen && availableSlots > 0) {

            const option = document.createElement("option");

            option.value = tournament.tournamentId;

            option.textContent =
                `${tournament.tournamentId} - ${tournament.tournamentName}`;

            selectedTournament.appendChild(option);

        }

    });

};


// 10. ADD NEW TOURNAMENT

tournamentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const tournament = {
        tournamentId: document.getElementById("newTournamentId").value.trim(),
        tournamentName: document.getElementById("newTournamentName").value.trim(),
        sportCategory: document.getElementById("newSport").value,
        venue: document.getElementById("newVenue").value.trim(),
        registrationFee: Number(document.getElementById("newFee").value),
        maxTeamCapacity: Number(document.getElementById("newCapacity").value),
        registeredTeams: 0,
        registrationOpen: true
    };

    if (
        !tournament.tournamentId ||
        !tournament.tournamentName ||
        !tournament.sportCategory ||
        !tournament.venue ||
        document.getElementById("newFee").value === "" ||
        document.getElementById("newCapacity").value === ""
    ) {

        displayMessage(
            tournamentMessage,
            "Please enter all tournament details.",
            "error"
        );

        return;

    }

    if (
        tournaments.some(
            item =>
                item.tournamentId.toLowerCase() ===
                tournament.tournamentId.toLowerCase()
        )
    ) {

        displayMessage(
            tournamentMessage,
            `Tournament ID ${tournament.tournamentId} already exists.`,
            "error"
        );

        return;

    }

    if (
        !Number.isInteger(tournament.registrationFee) ||
        tournament.registrationFee < 0 ||
        !Number.isInteger(tournament.maxTeamCapacity) ||
        tournament.maxTeamCapacity < 1
    ) {

        displayMessage(
            tournamentMessage,
            "Enter a valid registration fee and team capacity.",
            "error"
        );

        return;

    }

    tournaments.push(tournament);

    displayTournaments();
    updateTournamentDropdown();
    updateDashboardStatistics();

    displayMessage(
        tournamentMessage,
        `Tournament ${tournament.tournamentName} added successfully.`,
        "success"
    );

    tournamentForm.reset();

});


// 11. MODIFY AND REMOVE TOURNAMENTS USING EVENT DELEGATION

tournamentList.addEventListener("click", (event) => {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    const card = clickedButton.closest(".tournament-card");

    const tournamentId = card.getAttribute("data-id");

    const tournamentIndex = tournaments.findIndex(
        tournament => tournament.tournamentId === tournamentId
    );

    if (tournamentIndex === -1) {
        return;
    }

    const tournament = tournaments[tournamentIndex];

    const action = clickedButton.getAttribute("data-action");

    if (action === "modify-tournament") {

        const newVenue = prompt(
            "Enter new venue:",
            tournament.venue
        );

        if (newVenue === null) {
            return;
        }

        if (!newVenue.trim()) {

            displayMessage(
                tournamentMessage,
                "Venue cannot be empty.",
                "error"
            );

            return;

        }

        const newFee = prompt(
            "Enter new registration fee:",
            tournament.registrationFee
        );

        if (newFee === null) {
            return;
        }

        if (
            newFee.trim() === "" ||
            !Number.isInteger(Number(newFee)) ||
            Number(newFee) < 0
        ) {

            displayMessage(
                tournamentMessage,
                "Enter a valid registration fee.",
                "error"
            );

            return;

        }

        tournaments[tournamentIndex] = {
            ...tournament,
            venue: newVenue.trim(),
            registrationFee: Number(newFee)
        };

        displayTournaments();

        displayMessage(
            tournamentMessage,
            `Tournament ${tournamentId} updated successfully.`,
            "success"
        );

    } else if (action === "remove-tournament") {

        const registeredTeamExists = teams.some(
            team => team.tournamentId === tournamentId
        );

        if (registeredTeamExists) {

            displayMessage(
                tournamentMessage,
                `Tournament ${tournamentId} cannot be removed because teams are registered.`,
                "error"
            );

            return;

        }

        const isConfirmed = confirm(
            `Are you sure you want to remove tournament ${tournamentId}?`
        );

        if (!isConfirmed) {
            return;
        }

        tournaments.splice(tournamentIndex, 1);

        displayTournaments();
        updateTournamentDropdown();
        updateDashboardStatistics();

        displayMessage(
            tournamentMessage,
            `Tournament ${tournamentId} removed successfully.`,
            "success"
        );

    }

});


// 12. REGISTER A TEAM

teamForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const team = {
        teamName: document.getElementById("teamName").value.trim(),
        sportCategory: document.getElementById("teamSport").value,
        captainName: document.getElementById("captainName").value.trim(),
        contactNumber: document.getElementById("contactNumber").value.trim(),
        playerCount: Number(document.getElementById("teamPlayerCount").value),
        tournamentId: selectedTournament.value
    };

    if (
        !team.teamName ||
        !team.sportCategory ||
        !team.captainName ||
        !team.contactNumber ||
        document.getElementById("teamPlayerCount").value === "" ||
        !team.tournamentId
    ) {

        displayMessage(
            teamMessage,
            "All team registration fields are mandatory.",
            "error"
        );

        return;

    }

    if (
        !/^[A-Za-z ]+$/.test(team.teamName) ||
        !/^[A-Za-z ]+$/.test(team.captainName)
    ) {

        displayMessage(
            teamMessage,
            "Team name and captain name should contain only letters and spaces.",
            "error"
        );

        return;

    }

    if (!/^[0-9]{10}$/.test(team.contactNumber)) {

        displayMessage(
            teamMessage,
            "Contact number must contain exactly 10 digits.",
            "error"
        );

        return;

    }

    if (
        !Number.isInteger(team.playerCount) ||
        team.playerCount < 1
    ) {

        displayMessage(
            teamMessage,
            "Enter a valid number of players.",
            "error"
        );

        return;

    }

    const tournament = tournaments.find(
        item => item.tournamentId === team.tournamentId
    );

    if (!tournament) {

        displayMessage(
            teamMessage,
            `Tournament ${team.tournamentId} not found.`,
            "error"
        );

        return;

    }

    if (tournament.sportCategory !== team.sportCategory) {

        displayMessage(
            teamMessage,
            "Selected sport does not match the tournament category.",
            "error"
        );

        return;

    }

    if (team.playerCount < minimumPlayers[team.sportCategory]) {

        displayMessage(
            teamMessage,
            `Minimum ${minimumPlayers[team.sportCategory]} players are required for ${team.sportCategory}.`,
            "error"
        );

        return;

    }

    if (
        teams.some(
            item =>
                item.teamName.toLowerCase() === team.teamName.toLowerCase() &&
                item.tournamentId === team.tournamentId
        )
    ) {

        displayMessage(
            teamMessage,
            `Team ${team.teamName} is already registered for tournament ${team.tournamentId}.`,
            "error"
        );

        return;

    }

    if (
        !tournament.registrationOpen ||
        tournament.registeredTeams >= tournament.maxTeamCapacity
    ) {

        displayMessage(
            teamMessage,
            "Registration is closed for the selected tournament.",
            "error"
        );

        return;

    }

    const nextTeamNumber = Math.max(
        100,
        ...teams.map(item => Number(item.teamId.replace("TM", "")) || 0)
    ) + 1;

    const newTeam = {
        teamId: `TM${nextTeamNumber}`,
        ...team
    };

    teams.push(newTeam);

    tournament.registeredTeams++;

    if (tournament.registeredTeams >= tournament.maxTeamCapacity) {
        tournament.registrationOpen = false;
    }

    displayRegisteredTeams();
    displayTournaments();
    updateTournamentDropdown();
    updatePlayerTeamDropdown();
    updateDashboardStatistics();

    displayMessage(
        teamMessage,
        `Team ${team.teamName} registered successfully for tournament ${team.tournamentId}.`,
        "success"
    );

    teamForm.reset();

});


// 13. DISPLAY REGISTERED TEAMS

const displayRegisteredTeams = () => {

    registeredTeamList.innerHTML = "";

    if (teams.length === 0) {

        registeredTeamList.innerHTML =
            `<p class="empty-message">No teams registered yet.</p>`;

        return;

    }

    const table = document.createElement("table");

    table.innerHTML = `
        <thead>
            <tr>
                <th>Team ID</th>
                <th>Team Name</th>
                <th>Sport</th>
                <th>Captain</th>
                <th>Players</th>
                <th>Tournament ID</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    teams.forEach(team => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${team.teamId}</td>
            <td>${team.teamName}</td>
            <td>${team.sportCategory}</td>
            <td>${team.captainName}</td>
            <td>${team.playerCount}</td>
            <td>${team.tournamentId}</td>
        `;

        tbody.appendChild(row);

    });

    registeredTeamList.appendChild(table);

};


// 14. UPDATE PLAYER TEAM DROPDOWN

const updatePlayerTeamDropdown = () => {

    playerTeam.innerHTML =
        `<option value="">Select Team</option>`;

    teams.forEach(team => {

        const option = document.createElement("option");

        option.value = team.teamId;

        option.textContent =
            `${team.teamId} - ${team.teamName}`;

        playerTeam.appendChild(option);

    });

};


// 15. VALIDATE PLAYER INFORMATION

const validatePlayer = (player) => {

    if (
        !player.playerId ||
        !player.playerName ||
        !player.playingPosition ||
        !player.teamId
    ) {

        return "All player fields are mandatory.";

    }

    if (!/^[A-Za-z ]+$/.test(player.playerName)) {

        return "Player name should contain only letters and spaces.";

    }

    if (
        !Number.isInteger(player.age) ||
        player.age < 1
    ) {

        return "Enter a valid player age.";

    }

    if (
        !Number.isInteger(player.jerseyNumber) ||
        player.jerseyNumber < 1
    ) {

        return "Enter a valid jersey number.";

    }

    return null;

};


// 16. CHECK DUPLICATE PLAYER ID AND JERSEY NUMBER

const checkDuplicatePlayerId = (playerId, currentPlayerId = "") => {

    return players.some(
        player =>
            player.playerId.toLowerCase() === playerId.toLowerCase() &&
            player.playerId !== currentPlayerId
    );

};


const checkDuplicateJerseyNumber = (
    jerseyNumber,
    teamId,
    currentPlayerId = ""
) => {

    return players.some(
        player =>
            player.jerseyNumber === jerseyNumber &&
            player.teamId === teamId &&
            player.playerId !== currentPlayerId
    );

};


// 17. ADD OR UPDATE PLAYER

let editingPlayerId = null;

playerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const player = {
        playerId: document.getElementById("playerId").value.trim(),
        playerName: document.getElementById("playerName").value.trim(),
        age: Number(document.getElementById("playerAge").value),
        playingPosition: document.getElementById("playerPosition").value,
        jerseyNumber: Number(document.getElementById("jerseyNumber").value),
        teamId: playerTeam.value
    };

    const validationError = validatePlayer(player);

    if (validationError) {

        displayMessage(
            playerMessage,
            validationError,
            "error"
        );

        return;

    }

    const selectedTeamExists = teams.some(
        team => team.teamId === player.teamId
    );

    if (!selectedTeamExists) {

        displayMessage(
            playerMessage,
            "Selected team not found.",
            "error"
        );

        return;

    }

    if (checkDuplicatePlayerId(player.playerId, editingPlayerId || "")) {

        displayMessage(
            playerMessage,
            `Player ID ${player.playerId} already exists.`,
            "error"
        );

        return;

    }

    if (
        checkDuplicateJerseyNumber(
            player.jerseyNumber,
            player.teamId,
            editingPlayerId || ""
        )
    ) {

        displayMessage(
            playerMessage,
            `Jersey number ${player.jerseyNumber} is already assigned to another player in team ${player.teamId}.`,
            "error"
        );

        return;

    }

    if (editingPlayerId) {

        const playerIndex = players.findIndex(
            item => item.playerId === editingPlayerId
        );

        if (playerIndex === -1) {

            displayMessage(
                playerMessage,
                "Player record not found.",
                "error"
            );

            return;

        }

        players[playerIndex] = {
            ...players[playerIndex],
            ...player
        };

        displayMessage(
            playerMessage,
            `Player ${player.playerName} updated successfully.`,
            "success"
        );

        editingPlayerId = null;

        playerSubmitButton.textContent = "Add Player";

    } else {

        players.push(player);

        displayMessage(
            playerMessage,
            `Player ${player.playerName} added successfully.`,
            "success"
        );

    }

    displayPlayers();
    updateDashboardStatistics();

    playerForm.reset();

    document.getElementById("playerId").disabled = false;

});


// 18. DISPLAY REGISTERED PLAYERS

const displayPlayers = () => {

    playerList.innerHTML = "";

    if (players.length === 0) {

        playerList.innerHTML =
            `<p class="empty-message">No players available.</p>`;

        return;

    }

    const table = document.createElement("table");

    table.innerHTML = `
        <thead>
            <tr>
                <th>Player ID</th>
                <th>Player Name</th>
                <th>Age</th>
                <th>Position</th>
                <th>Jersey Number</th>
                <th>Team ID</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    players.forEach(player => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${player.playerId}</td>
            <td>${player.playerName}</td>
            <td>${player.age}</td>
            <td>${player.playingPosition}</td>
            <td>${player.jerseyNumber}</td>
            <td>${player.teamId}</td>
            <td>
                <button class="edit-button"
                    data-action="update-player"
                    data-id="${player.playerId}">
                    Update
                </button>

                <button class="remove-button"
                    data-action="remove-player"
                    data-id="${player.playerId}">
                    Remove
                </button>
            </td>
        `;

        tbody.appendChild(row);

    });

    playerList.appendChild(table);

};


// 19. PLAYER UPDATE AND REMOVE USING EVENT DELEGATION

playerList.addEventListener("click", (event) => {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    const action = clickedButton.getAttribute("data-action");

    const playerId = clickedButton.getAttribute("data-id");

    const playerIndex = players.findIndex(
        player => player.playerId === playerId
    );

    if (playerIndex === -1) {
        return;
    }

    const player = players[playerIndex];

    if (action === "update-player") {

        editingPlayerId = player.playerId;

        document.getElementById("playerId").value = player.playerId;
        document.getElementById("playerName").value = player.playerName;
        document.getElementById("playerAge").value = player.age;
        document.getElementById("playerPosition").value = player.playingPosition;
        document.getElementById("jerseyNumber").value = player.jerseyNumber;
        playerTeam.value = player.teamId;

        document.getElementById("playerId").disabled = true;

        playerSubmitButton.textContent = "Update Player";

        displayMessage(
            playerMessage,
            `Editing player ${player.playerName}. Modify the details and submit the form.`,
            "success"
        );

    } else if (action === "remove-player") {

        const isConfirmed = confirm(
            `Are you sure you want to remove player ${player.playerName} (${player.playerId})?`
        );

        if (!isConfirmed) {

            displayMessage(
                playerMessage,
                `Removal of player ${player.playerName} cancelled.`,
                "error"
            );

            return;

        }

        players.splice(playerIndex, 1);

        displayPlayers();
        updateDashboardStatistics();

        displayMessage(
            playerMessage,
            `Player ${player.playerName} removed successfully.`,
            "success"
        );

        if (editingPlayerId === playerId) {

            playerForm.reset();

            document.getElementById("playerId").disabled = false;

            playerSubmitButton.textContent = "Add Player";

            editingPlayerId = null;

        }

    }

});


// 20. SEARCH, FILTER AND SORT EVENT HANDLERS

searchTournament.addEventListener("input", displayTournaments);

filterSport.addEventListener("change", displayTournaments);

filterStatus.addEventListener("change", displayTournaments);

sortTournament.addEventListener("change", displayTournaments);


// 21. INITIALIZE THE DASHBOARD

const initializeDashboard = () => {

    displayTournaments();

    displayRegisteredTeams();

    displayPlayers();

    updateTournamentDropdown();

    updatePlayerTeamDropdown();

    updateDashboardStatistics();

};

initializeDashboard();