
// ============================================================
// SPRINT 1 - ACTIVITY 6
// TOURNAMENT PARTICIPATION AND STATUS MANAGEMENT
// ============================================================

// 1. Maintain tournament information using an array of objects

const tournaments = [

    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Tournament",
        sport: "Cricket",
        maximumTeams: 5,

        registeredTeams: [
            "Eagles",
            "Tigers",
            "Lions"
        ]
    },

    {
        tournamentId: "T102",
        tournamentName: "Inter College Football Tournament",
        sport: "Football",
        maximumTeams: 4,

        registeredTeams: [
            "Strikers",
            "United"
        ]
    }

];


// 2. Function to calculate available registration slots

function calculateAvailableSlots(tournament) {

    return tournament.maximumTeams - tournament.registeredTeams.length;

}


// 3. Function to determine tournament registration status

function getRegistrationStatus(tournament) {

    if (calculateAvailableSlots(tournament) > 0) {

        return "Registration Open";

    } else {

        return "Registration Full";

    }

}


// 4. Function to display tournament information

function displayAllTournaments() {

    console.log("==============================================");
    console.log("          TOURNAMENT INFORMATION");
    console.log("==============================================");

    tournaments.forEach(function(tournament) {

        console.log("\nTournament ID       :", tournament.tournamentId);
        console.log("Tournament Name     :", tournament.tournamentName);
        console.log("Sport               :", tournament.sport);
        console.log("Maximum Teams       :", tournament.maximumTeams);

        console.log("Registered Teams    :", tournament.registeredTeams.length);
        console.log("Available Slots     :", calculateAvailableSlots(tournament));
        console.log("Registration Status :", getRegistrationStatus(tournament));

        console.log("----------------------------------------------");

        console.log("Registered Team List:");

        tournament.registeredTeams.forEach(function(teamName) {

            console.log("-", teamName);

        });

        console.log("----------------------------------------------");

    });

}


// 5. Function to register a team for a tournament


function registerTeam(tournamentId, teamName) {

    console.log("\n==============================================");
    console.log("          TEAM REGISTRATION");
    console.log("==============================================");

    const selectedTournament = tournaments.find(function(tournament) {

        return tournament.tournamentId === tournamentId;

    });

    console.log("Tournament ID       :", tournamentId);
    console.log("Team Name           :", teamName);

    if (!selectedTournament) {

        console.log("Registration Status : FAILED");
        console.log("Reason              : Tournament not found");

    } else if (calculateAvailableSlots(selectedTournament) <= 0) {

        console.log("Tournament Name     :", selectedTournament.tournamentName);
        console.log("Registration Status : FAILED");
        console.log("Reason              : Maximum team capacity reached");

    } else {

        selectedTournament.registeredTeams.push(teamName);

        console.log("Tournament Name     :", selectedTournament.tournamentName);
        console.log("Registration Status : SUCCESS");

        console.log(
            "Registered Teams    :",
            selectedTournament.registeredTeams.length
        );

        console.log(
            "Available Slots     :",
            calculateAvailableSlots(selectedTournament)
        );

        console.log(
            "Current Status      :",
            getRegistrationStatus(selectedTournament)
        );

    }

    console.log("==============================================");

}

// 6. Display tournament details before registration

console.log("\nINITIAL TOURNAMENT DETAILS\n");

displayAllTournaments();


// 7. Register teams for Tournament T101

registerTeam("T101", "Falcons");

registerTeam("T101", "Warriors");

// Attempt registration after reaching maximum capacity

registerTeam("T101", "Titans");

registerTeam("T999", "Challengers");

// 8. Display final tournament participation details

console.log("\nFINAL TOURNAMENT DETAILS\n");

displayAllTournaments();