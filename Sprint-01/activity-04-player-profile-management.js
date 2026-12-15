
// ============================================================
// SPRINT 1 - ACTIVITY 4
// PLAYER PROFILE MANAGEMENT
// ============================================================

// 1. Function to create a player profile

function createPlayerProfile(playerId, playerName, age, sport, position, jerseyNumber, teamId, teamName) {

    const player = {

        playerId: playerId,
        playerName: playerName,
        age: age,
        sport: sport,
        position: position,
        jerseyNumber: jerseyNumber,

        // Nested object to maintain team details
        team: {
            teamId: teamId,
            teamName: teamName
        },

        // Object method to display player information
        displayProfile: function() {

            console.log("==============================================");
            console.log("             PLAYER PROFILE");
            console.log("==============================================");

            console.log("Player ID       :", this.playerId);
            console.log("Player Name     :", this.playerName);
            console.log("Age             :", this.age);
            console.log("Sport           :", this.sport);
            console.log("Playing Position:", this.position);
            console.log("Jersey Number   :", this.jerseyNumber);

            console.log("----------------------------------------------");

            console.log("Team ID         :", this.team.teamId);
            console.log("Team Name       :", this.team.teamName);

            console.log("==============================================");
        }

    };

    return player;
}


// 2. Create a player profile

const playerProfile = createPlayerProfile(
    "P101",
    "Arjun",
    20,
    "Cricket",
    "Batsman",
    10,
    "TM101",
    "Falcons"
);


// 3. Display the original player profile

console.log("\nORIGINAL PLAYER PROFILE\n");

playerProfile.displayProfile();


// 4. Function to update player profile details

function updatePlayerProfile(player, newAge, newPosition, newJerseyNumber, newTeamName) {

    player.age = newAge;
    player.position = newPosition;
    player.jerseyNumber = newJerseyNumber;

    // Update a property of the nested team object
    player.team.teamName = newTeamName;

}


// 5. Update player profile information

updatePlayerProfile(
    playerProfile,
    21,
    "All-Rounder",
    18,
    "Warriors"
);


// 6. Display the updated player profile

console.log("\nUPDATED PLAYER PROFILE\n");

playerProfile.displayProfile();