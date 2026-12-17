
// =====================================================
// SPRINT 2 - ACTIVITY 6
// DYNAMIC PLAYER MANAGEMENT AND EVENT DELEGATION
// =====================================================


// 1. INITIAL PLAYER INFORMATION

let players = [
    {
        playerId: "P101",
        playerName: "Rahul",
        age: 21,
        playingPosition: "Batsman",
        jerseyNumber: 18,
        teamId: "TM101"
    },
    {
        playerId: "P102",
        playerName: "Arjun",
        age: 22,
        playingPosition: "Bowler",
        jerseyNumber: 7,
        teamId: "TM101"
    },
    {
        playerId: "P103",
        playerName: "Kiran",
        age: 20,
        playingPosition: "All-Rounder",
        jerseyNumber: 10,
        teamId: "TM101"
    },
    {
        playerId: "P104",
        playerName: "Vijay",
        age: 22,
        playingPosition: "Batsman",
        jerseyNumber: 11,
        teamId: "TM102"
    },
    {
        playerId: "P105",
        playerName: "Rohit",
        age: 21,
        playingPosition: "Bowler",
        jerseyNumber: 15,
        teamId: "TM102"
    },
    {
        playerId: "P106",
        playerName: "Suresh",
        age: 23,
        playingPosition: "Wicket Keeper",
        jerseyNumber: 9,
        teamId: "TM102"
    },
    {
        playerId: "P107",
        playerName: "Ajay",
        age: 21,
        playingPosition: "Forward",
        jerseyNumber: 10,
        teamId: "TM103"
    },
    {
        playerId: "P108",
        playerName: "Karthik",
        age: 22,
        playingPosition: "Defender",
        jerseyNumber: 5,
        teamId: "TM103"
    },
    {
        playerId: "P109",
        playerName: "Manoj",
        age: 20,
        playingPosition: "Goalkeeper",
        jerseyNumber: 1,
        teamId: "TM103"
    }
];


// 2. ACCESS HTML ELEMENTS

const playerForm = document.getElementById("playerForm");

const playerIdInput = document.getElementById("playerId");
const playerNameInput = document.getElementById("playerName");
const playerAgeInput = document.getElementById("playerAge");
const playingPositionInput = document.getElementById("playingPosition");
const jerseyNumberInput = document.getElementById("jerseyNumber");
const teamIdInput = document.getElementById("teamId");

const playerTableBody = document.getElementById("playerTableBody");
const totalPlayers = document.getElementById("totalPlayers");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");


// 3. DISPLAY MESSAGE

const displayMessage = (text, type) => {

    message.textContent = text;
    message.className = type;
    message.style.display = "block";

};


// 4. DISPLAY ALL PLAYERS IN THE TABLE

const displayPlayers = () => {

    playerTableBody.innerHTML = "";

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
                <button class="update-button"
                    data-action="update"
                    data-id="${player.playerId}">
                    Update
                </button>

                <button class="remove-button"
                    data-action="remove"
                    data-id="${player.playerId}">
                    Remove
                </button>
            </td>
        `;

        playerTableBody.appendChild(row);

    });

    totalPlayers.textContent = players.length;

};


// 5. VALIDATE PLAYER DETAILS

const validatePlayer = (player) => {

    if (
        !player.playerId ||
        !player.playerName ||
        !player.playingPosition ||
        !player.teamId
    ) {
        return "All fields are mandatory.";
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


// 6. CHECK DUPLICATE PLAYER ID

const checkDuplicatePlayerId = (playerId) => {

    return players.some(
        player => player.playerId.toLowerCase() === playerId.toLowerCase()
    );

};


// 7. CHECK DUPLICATE JERSEY NUMBER WITHIN THE SAME TEAM

const checkDuplicateJerseyNumber = (jerseyNumber, teamId, playerId) => {

    return players.some(
        player =>
            player.jerseyNumber === jerseyNumber &&
            player.teamId === teamId &&
            player.playerId !== playerId
    );

};


// 8. ADD NEW PLAYER

const addPlayer = (player) => {

    if (checkDuplicatePlayerId(player.playerId)) {

        displayMessage(
            `Player ID ${player.playerId} already exists.`,
            "error"
        );

        return false;

    }

    if (
        checkDuplicateJerseyNumber(
            player.jerseyNumber,
            player.teamId,
            player.playerId
        )
    ) {

        displayMessage(
            `Jersey number ${player.jerseyNumber} is already assigned to another player in team ${player.teamId}.`,
            "error"
        );

        return false;

    }

    players.push(player);

    displayPlayers();

    displayMessage(
        `Player ${player.playerName} added successfully.`,
        "success"
    );

    return true;

};


// 9. UPDATE EXISTING PLAYER

const updatePlayer = (playerId) => {

    const playerIndex = players.findIndex(
        player => player.playerId === playerId
    );

    if (playerIndex === -1) {

        displayMessage(
            `Player ID ${playerId} not found.`,
            "error"
        );

        return;

    }

    const player = players[playerIndex];

    playerNameInput.value = player.playerName;
    playerAgeInput.value = player.age;
    playingPositionInput.value = player.playingPosition;
    jerseyNumberInput.value = player.jerseyNumber;
    teamIdInput.value = player.teamId;

    playerIdInput.value = player.playerId;
    playerIdInput.disabled = true;

    submitButton.textContent = "Update Player";

    displayMessage(
        `Editing player ${player.playerName}. Modify the details and submit the form.`,
        "success"
    );

};


// 10. SAVE UPDATED PLAYER DETAILS

const saveUpdatedPlayer = (updatedPlayer) => {

    const playerIndex = players.findIndex(
        player => player.playerId === updatedPlayer.playerId
    );

    if (playerIndex === -1) {

        displayMessage(
            `Player ID ${updatedPlayer.playerId} not found.`,
            "error"
        );

        return false;

    }

    if (
        checkDuplicateJerseyNumber(
            updatedPlayer.jerseyNumber,
            updatedPlayer.teamId,
            updatedPlayer.playerId
        )
    ) {

        displayMessage(
            `Jersey number ${updatedPlayer.jerseyNumber} is already assigned to another player in team ${updatedPlayer.teamId}.`,
            "error"
        );

        return false;

    }

    players[playerIndex] = {
        ...players[playerIndex],
        ...updatedPlayer
    };

    displayPlayers();

    displayMessage(
        `Player ${updatedPlayer.playerName} updated successfully.`,
        "success"
    );

    return true;

};


// 11. REMOVE PLAYER

const removePlayer = (playerId) => {

    const playerIndex = players.findIndex(
        player => player.playerId === playerId
    );

    if (playerIndex === -1) {

        displayMessage(
            `Player ID ${playerId} not found.`,
            "error"
        );

        return;

    }

    const removedPlayer = players[playerIndex];

    const isConfirmed = confirm(
        `Are you sure you want to remove player ${removedPlayer.playerName} (${removedPlayer.playerId})?`
    );

    if (!isConfirmed) {

        displayMessage(
            `Removal of player ${removedPlayer.playerName} cancelled.`,
            "error"
        );

        return;

    }

    players.splice(playerIndex, 1);

    displayPlayers();

    displayMessage(
        `Player ${removedPlayer.playerName} removed successfully.`,
        "success"
    );

};

// 12. HANDLE FORM SUBMISSION

playerForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const player = {
        playerId: playerIdInput.value.trim(),
        playerName: playerNameInput.value.trim(),
        age: Number(playerAgeInput.value),
        playingPosition: playingPositionInput.value,
        jerseyNumber: Number(jerseyNumberInput.value),
        teamId: teamIdInput.value
    };

    const validationError = validatePlayer(player);

    if (validationError) {

        displayMessage(validationError, "error");

        return;

    }

    let isSuccessful;

    if (playerIdInput.disabled) {

        isSuccessful = saveUpdatedPlayer(player);

    } else {

        isSuccessful = addPlayer(player);

    }

    if (isSuccessful) {

        playerForm.reset();

        playerIdInput.disabled = false;

        submitButton.textContent = "Add Player";

    }

});


// 13. EVENT DELEGATION FOR UPDATE AND REMOVE BUTTONS

playerTableBody.addEventListener("click", (event) => {

    const clickedButton = event.target.closest("button");

    if (!clickedButton) {
        return;
    }

    const action = clickedButton.getAttribute("data-action");

    const playerId = clickedButton.getAttribute("data-id");

    if (action === "update") {

        updatePlayer(playerId);

    } else if (action === "remove") {

        removePlayer(playerId);

    }

});


// 14. INITIAL DISPLAY

displayPlayers();