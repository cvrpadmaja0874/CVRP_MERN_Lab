
 // ============================================================
 // SPRINT 1 - ACTIVITY 7
 // INTEGRATED SPORTS TOURNAMENT MANAGEMENT MODULE
 // ============================================================


// ------------------------------------------------------------
// 1. TOURNAMENT DATA
// ------------------------------------------------------------

const tournaments = [

    {
        tournamentId: "T101",
        tournamentName: "IARE Inter-College Cricket Championship",
        sport: "Cricket",
        venue: "IARE Sports Ground",
        startDate: "15-01-2027",
        registrationFee: 2000,
        maximumTeams: 5,
        registeredTeams: []
    },

    {
        tournamentId: "T102",
        tournamentName: "Hyderabad Football League",
        sport: "Football",
        venue: "Hyderabad Sports Complex",
        startDate: "20-01-2027",
        registrationFee: 1500,
        maximumTeams: 4,

        // T102 is already full for TC04
        registeredTeams: [
            { teamId: "TM201", teamName: "United" },
            { teamId: "TM202", teamName: "Rangers" },
            { teamId: "TM203", teamName: "Strikers FC" },
            { teamId: "TM204", teamName: "Champions" }
        ]
    }

];


// ------------------------------------------------------------
// 2. TEAM AND PLAYER DATA
// ------------------------------------------------------------

const teams = [

    {
        teamId: "TM101",
        teamName: "Falcons",
        college: "RAM College of Engineering",
        sport: "Cricket",
        captain: "Rahul",

        players: [
            { playerId: "P102", playerName: "Rahul", age: 21, position: "Batsman", jerseyNumber: 7 },
            { playerId: "P103", playerName: "Kiran", age: 20, position: "Bowler", jerseyNumber: 12 },
            { playerId: "P104", playerName: "Vivek", age: 22, position: "Wicket Keeper", jerseyNumber: 5 },
            { playerId: "P105", playerName: "Suresh", age: 21, position: "Bowler", jerseyNumber: 9 },
            { playerId: "P106", playerName: "Nikhil", age: 20, position: "Batsman", jerseyNumber: 11 },
            { playerId: "P107", playerName: "Varun", age: 22, position: "All-Rounder", jerseyNumber: 14 },
            { playerId: "P108", playerName: "Ramesh", age: 21, position: "Bowler", jerseyNumber: 16 },
            { playerId: "P109", playerName: "Karthik", age: 20, position: "Batsman", jerseyNumber: 19 },
            { playerId: "P110", playerName: "Manoj", age: 22, position: "Wicket Keeper", jerseyNumber: 21 },
            { playerId: "P111", playerName: "Ajay", age: 21, position: "Bowler", jerseyNumber: 23 },
            { playerId: "P112", playerName: "Praveen", age: 20, position: "Batsman", jerseyNumber: 25 }
        ]
    },

    {
        teamId: "TM102",
        teamName: "Titans",
        college: "AVN College of Engineering",
        sport: "Football",
        captain: "Alex",

        players: [
            { playerId: "P113", playerName: "Alex", age: 21, position: "Forward", jerseyNumber: 9 },
            { playerId: "P114", playerName: "David", age: 20, position: "Goalkeeper", jerseyNumber: 1 }
        ]
    },

    {
        teamId: "TM103",
        teamName: "Warriors",
        college: "Lotus College of Engineering",
        sport: "Cricket",
        captain: "Arjun",

        players: [
            { playerId: "P101", playerName: "Arjun", age: 21, position: "All-Rounder", jerseyNumber: 10 },
            { playerId: "P115", playerName: "Rohit", age: 22, position: "Batsman", jerseyNumber: 14 }
        ]
    }

];


// ------------------------------------------------------------
// 3. FUNCTION TO DISPLAY TOURNAMENT INFORMATION
// ------------------------------------------------------------

function displayTournament(tournamentId) {

    const tournament = tournaments.find(function(item) {
        return item.tournamentId === tournamentId;
    });

    console.log("\n==============================================");
    console.log("          TOURNAMENT INFORMATION");
    console.log("==============================================");

    if (!tournament) {

        console.log("Tournament not found:", tournamentId);

    } else {

        console.log("Tournament ID       :", tournament.tournamentId);
        console.log("Tournament Name     :", tournament.tournamentName);
        console.log("Sport               :", tournament.sport);
        console.log("Venue               :", tournament.venue);
        console.log("Start Date          :", tournament.startDate);
        console.log("Registration Fee    : Rs.", tournament.registrationFee);
        console.log("Maximum Teams       :", tournament.maximumTeams);
        console.log("Registered Teams    :", tournament.registeredTeams.length);
        console.log("Available Slots     :", calculateAvailableSlots(tournament));
        console.log("Registration Status :", getRegistrationStatus(tournament));

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 4. FUNCTION TO CALCULATE AVAILABLE SLOTS
// ------------------------------------------------------------

function calculateAvailableSlots(tournament) {

    return tournament.maximumTeams - tournament.registeredTeams.length;

}


// ------------------------------------------------------------
// 5. FUNCTION TO DETERMINE REGISTRATION STATUS
// ------------------------------------------------------------

function getRegistrationStatus(tournament) {

    if (calculateAvailableSlots(tournament) > 0) {

        return "Registration Open";

    } else {

        return "Registration Full";

    }

}


// ------------------------------------------------------------
// 6. FUNCTION TO DETERMINE MINIMUM PLAYERS
// ------------------------------------------------------------

function getMinimumPlayers(sport) {

    switch (sport.toLowerCase()) {

        case "cricket":
            return 11;

        case "football":
            return 11;

        case "basketball":
            return 5;

        case "volleyball":
            return 6;

        default:
            return 0;

    }

}


// ------------------------------------------------------------
// 7. FUNCTION TO REGISTER A TEAM
// ------------------------------------------------------------

function registerTeam(tournamentId, team) {

    const tournament = tournaments.find(function(item) {
        return item.tournamentId === tournamentId;
    });

    console.log("\n==============================================");
    console.log("             TEAM REGISTRATION");
    console.log("==============================================");

    console.log("Tournament ID       :", tournamentId);
    console.log("Team Name           :", team.teamName);

    if (!tournament) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Tournament not found");

    } else if (calculateAvailableSlots(tournament) <= 0) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Tournament capacity reached");

    } else if (team.sport.toLowerCase() !== tournament.sport.toLowerCase()) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Sport category mismatch");

    } else if (team.players.length < getMinimumPlayers(team.sport)) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Insufficient players");

    } else if (tournament.registeredTeams.some(function(item) {
        return item.teamId === team.teamId;
    })) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Team is already registered");

    } else {

        tournament.registeredTeams.push({
            teamId: team.teamId,
            teamName: team.teamName
        });

        console.log("Registration Status : SUCCESS");
        console.log("Message             : Team registered successfully");
        console.log("Registered Teams    :", tournament.registeredTeams.length);
        console.log("Available Slots     :", calculateAvailableSlots(tournament));
        console.log("Current Status      :", getRegistrationStatus(tournament));

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 8. FUNCTION TO CALCULATE REGISTRATION FEE
// ------------------------------------------------------------

function calculateRegistrationFee(fee, numberOfTeams) {

    const totalFee = fee * numberOfTeams;

    console.log("\n==============================================");
    console.log("          REGISTRATION FEE SUMMARY");
    console.log("==============================================");

    console.log("Registration Fee    : Rs.", fee);
    console.log("Number of Teams     :", numberOfTeams);
    console.log("Total Registration Fee: Rs.", totalFee);

    console.log("==============================================");

    return totalFee;

}


// ------------------------------------------------------------
// 9. FUNCTION TO DISPLAY PLAYERS BY TEAM
// ------------------------------------------------------------

function displayPlayersByTeam(teamId) {

    const team = teams.find(function(item) {
        return item.teamId === teamId;
    });

    console.log("\n==============================================");
    console.log("          TEAM PLAYER DETAILS");
    console.log("==============================================");

    if (!team) {

        console.log("Team not found:", teamId);

    } else {

        console.log("Team ID   :", team.teamId);
        console.log("Team Name :", team.teamName);

        console.log("----------------------------------------------");

        team.players.forEach(function(player) {

            console.log(
                player.playerId + " | " +
                player.playerName + " | " +
                player.position + " | Jersey: " +
                player.jerseyNumber
            );

        });

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 10. FUNCTION TO SEARCH TOURNAMENTS BY SPORT
// ------------------------------------------------------------

function searchTournamentsBySport(sportName) {

    const matchingTournaments = tournaments.filter(function(tournament) {

        return tournament.sport.toLowerCase() === sportName.toLowerCase();

    });

    console.log("\n==============================================");
    console.log("          TOURNAMENT SEARCH");
    console.log("==============================================");

    console.log("Sport:", sportName);

    if (matchingTournaments.length > 0) {

        matchingTournaments.forEach(function(tournament) {

            console.log(
                tournament.tournamentId + " | " +
                tournament.tournamentName + " | " +
                tournament.sport
            );

        });

    } else {

        console.log("No tournaments found for this sport.");

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 11. FUNCTION TO UPDATE PLAYER INFORMATION
// ------------------------------------------------------------

function updatePlayerJerseyNumber(playerId, newJerseyNumber) {

    let selectedPlayer = null;

    teams.forEach(function(team) {

        const player = team.players.find(function(item) {
            return item.playerId === playerId;
        });

        if (player) {
            selectedPlayer = player;
        }

    });

    console.log("\n==============================================");
    console.log("          PLAYER INFORMATION UPDATE");
    console.log("==============================================");

    if (selectedPlayer) {

        console.log("Player ID           :", selectedPlayer.playerId);
        console.log("Player Name         :", selectedPlayer.playerName);

        selectedPlayer.jerseyNumber = newJerseyNumber;

        console.log("Updated Jersey No.  :", selectedPlayer.jerseyNumber);
        console.log("Update Status       : SUCCESS");

    } else {

        console.log("Player not found:", playerId);

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 12. FUNCTION TO DISPLAY TOURNAMENT PARTICIPATION
// ------------------------------------------------------------

function displayTournamentParticipation(tournamentId) {

    const tournament = tournaments.find(function(item) {
        return item.tournamentId === tournamentId;
    });

    console.log("\n==============================================");
    console.log("          TOURNAMENT PARTICIPATION");
    console.log("==============================================");

    if (!tournament) {

        console.log("Tournament not found:", tournamentId);

    } else {

        console.log("Tournament ID       :", tournament.tournamentId);
        console.log("Tournament Name     :", tournament.tournamentName);

        console.log("----------------------------------------------");
        console.log("Registered Teams:");

        if (tournament.registeredTeams.length > 0) {

            tournament.registeredTeams.forEach(function(team) {
                console.log(team.teamId + " | " + team.teamName);
            });

        } else {

            console.log("No teams registered.");

        }

        console.log("----------------------------------------------");

        console.log("Registered Teams    :", tournament.registeredTeams.length);
        console.log("Maximum Teams       :", tournament.maximumTeams);
        console.log("Available Slots     :", calculateAvailableSlots(tournament));
        console.log("Registration Status :", getRegistrationStatus(tournament));

    }

    console.log("==============================================");

}


// ------------------------------------------------------------
// 13. FUNCTION TO GENERATE TOURNAMENT SUMMARY
// ------------------------------------------------------------

function generateTournamentSummary() {

    let totalPlayers = 0;
    let totalRegisteredTeams = 0;

    teams.forEach(function(team) {

        totalPlayers = totalPlayers + team.players.length;

    });

    tournaments.forEach(function(tournament) {

        totalRegisteredTeams =
            totalRegisteredTeams + tournament.registeredTeams.length;

    });

    console.log("\n==============================================");
    console.log("       TOURNAMENT PARTICIPATION SUMMARY");
    console.log("==============================================");

    console.log("Total Team Records       :", teams.length);
    console.log("Total Registered Teams   :", totalRegisteredTeams);
    console.log("Total Players            :", totalPlayers);

    console.log("----------------------------------------------");
    console.log("TOURNAMENT REGISTRATION STATUS");

    tournaments.forEach(function(tournament) {

        console.log(
            tournament.tournamentId + " | " +
            tournament.tournamentName + " | " +
            getRegistrationStatus(tournament) +
            " | Available Slots: " +
            calculateAvailableSlots(tournament)
        );

    });

    console.log("==============================================");

}


// ------------------------------------------------------------
// 14. EXECUTE THE INTEGRATED APPLICATION TEST CASES
// ------------------------------------------------------------


// TC01 - Display tournament information

console.log("\n\nTC01 - DISPLAY TOURNAMENT INFORMATION");

displayTournament("T101");


// TC02 - Successful team registration

console.log("\n\nTC02 - SUCCESSFUL TEAM REGISTRATION");

const falcons = teams.find(function(team) {
    return team.teamId === "TM101";
});

registerTeam("T101", falcons);


// TC03 - Registration rejected due to insufficient players

console.log("\n\nTC03 - INSUFFICIENT PLAYERS");

const strikers = {

    teamId: "TM104",
    teamName: "Strikers",
    sport: "Cricket",

    players: [
        { playerId: "P116", playerName: "Player 1" },
        { playerId: "P117", playerName: "Player 2" },
        { playerId: "P118", playerName: "Player 3" },
        { playerId: "P119", playerName: "Player 4" },
        { playerId: "P120", playerName: "Player 5" },
        { playerId: "P121", playerName: "Player 6" }
    ]

};

registerTeam("T101", strikers);


// TC04 - Tournament capacity reached

console.log("\n\nTC04 - TOURNAMENT CAPACITY REACHED");

const challengers = {

    teamId: "TM205",
    teamName: "Challengers",
    sport: "Football",

    players: Array.from({ length: 11 }, function(_, index) {
        return {
            playerId: "P" + (200 + index),
            playerName: "Football Player " + (index + 1)
        };
    })

};

registerTeam("T102", challengers);


// TC05 - Calculate registration fee

console.log("\n\nTC05 - REGISTRATION FEE CALCULATION");

calculateRegistrationFee(2000, 4);


// TC06 - Display players belonging to TM101

console.log("\n\nTC06 - DISPLAY TEAM PLAYERS");

displayPlayersByTeam("TM101");


// TC07 - Search tournaments by sport

console.log("\n\nTC07 - SEARCH TOURNAMENTS BY SPORT");

searchTournamentsBySport("Cricket");


// TC08 - Update player jersey number

console.log("\n\nTC08 - UPDATE PLAYER INFORMATION");

updatePlayerJerseyNumber("P101", 18);


// TC09 - Display tournament participation

console.log("\n\nTC09 - DISPLAY TOURNAMENT PARTICIPATION");

displayTournamentParticipation("T101");


// TC10 - Generate tournament summary

console.log("\n\nTC10 - TOURNAMENT PARTICIPATION SUMMARY");

generateTournamentSummary();