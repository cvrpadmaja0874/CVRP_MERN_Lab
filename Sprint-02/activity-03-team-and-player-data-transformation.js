
/*
==========================================================
SMART SPORTS TOURNAMENT MANAGEMENT SYSTEM
SPRINT 2 - ACTIVITY 3
TEAM AND PLAYER DATA TRANSFORMATION
==========================================================
*/

// 1. Declare Team Records with Player Information

const teams = [
    {
        teamId: "TM101",
        teamName: "Falcons",
        sportCategory: "Cricket",
        tournamentId: "T101",
        players: [
            { playerId: "P101", playerName: "Rahul", age: 21, jerseyNumber: 18, position: "Batsman" },
            { playerId: "P102", playerName: "Arjun", age: 22, jerseyNumber: 7, position: "Bowler" },
            { playerId: "P103", playerName: "Kiran", age: 20, jerseyNumber: 10, position: "All-Rounder" }
        ]
    },
    {
        teamId: "TM102",
        teamName: "Thunderbolts",
        sportCategory: "Cricket",
        tournamentId: "T101",
        players: [
            { playerId: "P104", playerName: "Vijay", age: 22, jerseyNumber: 11, position: "Batsman" },
            { playerId: "P105", playerName: "Rohit", age: 21, jerseyNumber: 15, position: "Bowler" },
            { playerId: "P106", playerName: "Suresh", age: 23, jerseyNumber: 9, position: "Wicket Keeper" }
        ]
    },
    {
        teamId: "TM103",
        teamName: "Warriors",
        sportCategory: "Football",
        tournamentId: "T102",
        players: [
            { playerId: "P107", playerName: "Ajay", age: 21, jerseyNumber: 10, position: "Forward" },
            { playerId: "P108", playerName: "Karthik", age: 22, jerseyNumber: 5, position: "Defender" },
            { playerId: "P109", playerName: "Manoj", age: 20, jerseyNumber: 1, position: "Goalkeeper" }
        ]
    }
];

// 2. Function to Retrieve Team Information Using find()

const getTeamById = (teamId) => {

    return teams.find(team => team.teamId === teamId);
};

// 3. Function to Display Team and Player Information

const displayTeam = (team) => {

    if (!team) {
        console.log("Team not found.");
        return;
    }

    const {
        teamId,
        teamName,
        sportCategory,
        tournamentId,
        players
    } = team;

    console.log(`
==============================================
             TEAM INFORMATION
==============================================
Team ID          : ${teamId}
Team Name        : ${teamName}
Sport Category   : ${sportCategory}
Tournament ID    : ${tournamentId}
Total Players    : ${players.length}
----------------------------------------------
                PLAYER DETAILS
----------------------------------------------`);

    players.forEach(({ playerId, playerName, age, jerseyNumber, position }) => {
        console.log(
            `Player ID: ${playerId} | Name: ${playerName} | Age: ${age} | Jersey: ${jerseyNumber} | Position: ${position}`
        );
    });

    console.log("==============================================");
};

// 4. Display All Teams and Their Players

console.log("\n==============================================");
console.log("       ALL REGISTERED TEAMS");
console.log("==============================================");

teams.forEach(team => displayTeam(team));

// 5. Retrieve a Team Using Team ID

console.log("\n==============================================");
console.log("       SEARCH TEAM BY ID");
console.log("==============================================");

const searchTeamId = "TM102";

const selectedTeam = getTeamById(searchTeamId);

if (selectedTeam) {
    displayTeam(selectedTeam);
} else {
    console.log(`Team ID ${searchTeamId} : NOT FOUND`);
}

// 6. Extract Player Names Using map()

console.log("\n==============================================");
console.log("       PLAYER NAME LIST");
console.log("==============================================");

const teamForNames = getTeamById("TM101");

if (teamForNames) {

    const playerNames = teamForNames.players.map(
        ({ playerName }) => playerName
    );

    console.log(`Team Name: ${teamForNames.teamName}`);

    playerNames.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
}

// 7. Extract Player Names and Jersey Numbers Using map()

console.log("\n==============================================");
console.log("       PLAYER JERSEY DETAILS");
console.log("==============================================");

const teamForJerseys = getTeamById("TM102");

if (teamForJerseys) {

    const jerseyDetails = teamForJerseys.players.map(
        ({ playerName, jerseyNumber }) => ({
            playerName,
            jerseyNumber
        })
    );

    console.log(`Team Name: ${teamForJerseys.teamName}`);

    jerseyDetails.forEach(player => {
        console.log(
            `Player Name: ${player.playerName} | Jersey Number: ${player.jerseyNumber}`
        );
    });
}

// 8. Update Player Information Using Spread Operator

console.log("\n==============================================");
console.log("       UPDATE PLAYER INFORMATION");
console.log("==============================================");

const updatePlayer = (teamId, playerId, updatedDetails) => {

    const team = getTeamById(teamId);

    if (!team) {
        console.log(`Team ID ${teamId} : NOT FOUND`);
        return null;
    }

    const playerExists = team.players.some(
        player => player.playerId === playerId
    );

    if (!playerExists) {
        console.log(`Player ID ${playerId} : NOT FOUND`);
        return null;
    }

    const updatedPlayers = team.players.map(player =>
        player.playerId === playerId
            ? { ...player, ...updatedDetails }
            : player
    );

    const updatedTeam = {
        ...team,
        players: updatedPlayers
    };

    console.log(`Team Name  : ${team.teamName}`);
    console.log(`Player ID  : ${playerId}`);
    console.log("Player information updated successfully.");

    return updatedTeam;
};

const updatedTeam = updatePlayer(
    "TM101",
    "P101",
    {
        playerName: "Rahul Kumar",
        jerseyNumber: 25
    }
);

if (updatedTeam) {
    const updatedPlayer = updatedTeam.players.find(
        player => player.playerId === "P101"
    );

    console.log(`Updated Player Name : ${updatedPlayer.playerName}`);
    console.log(`Updated Jersey Number: ${updatedPlayer.jerseyNumber}`);
}

// 9. Filter Players by Sport Category Using filter()

console.log("\n==============================================");
console.log("       FILTER PLAYERS BY SPORT");
console.log("==============================================");

const selectedSport = "Cricket";

const sportTeams = teams.filter(
    team => team.sportCategory === selectedSport
);

const sportPlayers = sportTeams.flatMap(
    team => team.players.map(player => ({
        ...player,
        teamName: team.teamName,
        sportCategory: team.sportCategory
    }))
);

console.log(`Sport Category: ${selectedSport}`);

sportPlayers.forEach(player => {
    console.log(
        `Player Name: ${player.playerName} | Team: ${player.teamName} | Jersey: ${player.jerseyNumber}`
    );
});

// 10. Combine Players from Multiple Teams Using Rest Parameters

console.log("\n==============================================");
console.log("       COMBINE PLAYERS FROM MULTIPLE TEAMS");
console.log("==============================================");

const combinePlayers = (...playerGroups) => {

    return playerGroups.reduce(
        (combinedPlayers, currentGroup) => [
            ...combinedPlayers,
            ...currentGroup
        ],
        []
    );
};

const teamOne = getTeamById("TM101");
const teamTwo = getTeamById("TM102");

const combinedPlayers = combinePlayers(
    teamOne.players,
    teamTwo.players
);

console.log(`Total Combined Players: ${combinedPlayers.length}`);

combinedPlayers.forEach((player, index) => {
    console.log(
        `${index + 1}. ${player.playerName} - Jersey Number: ${player.jerseyNumber}`
    );
});

// 11. Generate Team Summary Using reduce()

console.log("\n==============================================");
console.log("       TEAM PLAYER SUMMARY");
console.log("==============================================");

teams.forEach(team => {

    const totalPlayers = team.players.reduce(
        (count) => count + 1,
        0
    );

    console.log(`
Team Name       : ${team.teamName}
Sport Category  : ${team.sportCategory}
Total Players   : ${totalPlayers}
`);
});

// 12. Calculate Total Number of Players Across All Teams

console.log("\n==============================================");
console.log("       TOTAL PLAYER COUNT");
console.log("==============================================");

const totalPlayerCount = teams.reduce(
    (total, team) => total + team.players.length,
    0
);

console.log(`Total Registered Teams  : ${teams.length}`);
console.log(`Total Registered Players: ${totalPlayerCount}`);