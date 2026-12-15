
// ============================================================
// SPRINT 1 - ACTIVITY 5
// TEAM AND PLAYER INFORMATION MANAGEMENT
// ============================================================

// 1. Maintain multiple teams using an array of team objects

const teams = [

    {
        teamId: "TM101",
        teamName: "Falcons",
        college: "RAM College of Engineering",
        sport: "Cricket",
        captain: "Rahul",

        players: [
            {
                playerId: "P102",
                playerName: "Rahul",
                age: 21,
                position: "Batsman",
                jerseyNumber: 7
            },
            {
                playerId: "P103",
                playerName: "Kiran",
                age: 20,
                position: "Bowler",
                jerseyNumber: 12
            },
            {
                playerId: "P104",
                playerName: "Vivek",
                age: 22,
                position: "Wicket Keeper",
                jerseyNumber: 5
            }
        ]
    },

    {
        teamId: "TM102",
        teamName: "Titans",
        college: "AVN College of Engineering",
        sport: "Football",
        captain: "Alex",

        players: [
            {
                playerId: "P105",
                playerName: "Alex",
                age: 21,
                position: "Forward",
                jerseyNumber: 9
            },
            {
                playerId: "P106",
                playerName: "David",
                age: 20,
                position: "Goalkeeper",
                jerseyNumber: 1
            }
        ]
    },

    {
        teamId: "TM103",
        teamName: "Warriors",
        college: "Lotus College of Engineering",
        sport: "Cricket",
        captain: "Arjun",

        players: [
            {
                playerId: "P101",
                playerName: "Arjun",
                age: 21,
                position: "All-Rounder",
                jerseyNumber: 18
            },
            {
                playerId: "P107",
                playerName: "Rohit",
                age: 22,
                position: "Batsman",
                jerseyNumber: 14
            }
        ]
    }

];


// 2. Function to display all teams and their players

function displayAllTeams() {

    console.log("==============================================");
    console.log("       ALL TEAM AND PLAYER DETAILS");
    console.log("==============================================");

    teams.forEach(function(team) {

        console.log("\nTeam ID       :", team.teamId);
        console.log("Team Name     :", team.teamName);
        console.log("College       :", team.college);
        console.log("Sport         :", team.sport);
        console.log("Captain       :", team.captain);

        console.log("----------------------------------------------");
        console.log("Players:");

        team.players.forEach(function(player) {

            console.log(
                player.playerId + " | " +
                player.playerName + " | " +
                player.position + " | Jersey: " +
                player.jerseyNumber
            );

        });

        console.log("----------------------------------------------");

    });

}


// 3. Function to retrieve players belonging to a team

function displayPlayersByTeam(teamId) {

    console.log("\n==============================================");
    console.log("       PLAYERS BY TEAM");
    console.log("==============================================");

    const selectedTeam = teams.find(function(team) {
        return team.teamId === teamId;
    });

    if (selectedTeam) {

        console.log("Team ID   :", selectedTeam.teamId);
        console.log("Team Name :", selectedTeam.teamName);

        console.log("----------------------------------------------");

        selectedTeam.players.forEach(function(player) {

            console.log(
                player.playerId + " | " +
                player.playerName + " | " +
                player.position
            );

        });

    } else {

        console.log("No team found with Team ID:", teamId);

    }

    console.log("==============================================");

}


// 4. Function to identify teams participating in a sport

function displayTeamsBySport(sportName) {

    console.log("\n==============================================");
    console.log("       TEAMS BY SPORT");
    console.log("==============================================");

    const matchingTeams = teams.filter(function(team) {

        return team.sport.toLowerCase() === sportName.toLowerCase();

    });

    if (matchingTeams.length > 0) {

        matchingTeams.forEach(function(team) {

            console.log(
                team.teamId + " | " +
                team.teamName + " | " +
                team.sport
            );

        });

    } else {

        console.log("No teams found for sport:", sportName);

    }

    console.log("==============================================");

}


// 5. Function to calculate total number of teams and players

function displayTeamAndPlayerSummary() {

    let totalPlayers = 0;

    teams.forEach(function(team) {

        totalPlayers = totalPlayers + team.players.length;

    });

    console.log("\n==============================================");
    console.log("       TEAM AND PLAYER SUMMARY");
    console.log("==============================================");

    console.log("Total Number of Teams   :", teams.length);
    console.log("Total Number of Players :", totalPlayers);

    console.log("==============================================");

}


// 6. Execute the required operations

displayAllTeams();

displayPlayersByTeam("TM101");

displayTeamsBySport("Cricket");

displayTeamAndPlayerSummary();