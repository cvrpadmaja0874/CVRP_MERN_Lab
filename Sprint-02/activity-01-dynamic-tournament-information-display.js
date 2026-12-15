
/*
==========================================================
SMART SPORTS TOURNAMENT MANAGEMENT SYSTEM
SPRINT 2 - ACTIVITY 1
DYNAMIC TOURNAMENT INFORMATION DISPLAY USING ES6+
==========================================================
*/

// 1. Declare Tournament Records Using ES6+ Object Literals

const tournaments = [
    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Championship",
        sportCategory: "Cricket",
        venue: "CVR Sports Ground",
        registrationFee: 2000,
        startDate: "2026-08-10",
        maxTeamCapacity: 16
    },
    {
        tournamentId: "T102",
        tournamentName: "University Football League",
        sportCategory: "Football",
        venue: "University Stadium",
        registrationFee: 1500,
        startDate: "2026-08-15",
        maxTeamCapacity: 12
    },
    {
        tournamentId: "T103",
        tournamentName: "State Level Basketball Tournament",
        sportCategory: "Basketball",
        venue: "Indoor Sports Complex",
        registrationFee: 1800,
        startDate: "2026-09-05",
        maxTeamCapacity: 10
    },
    {
        tournamentId: "T104",
        tournamentName: "Inter College Volleyball Tournament",
        sportCategory: "Volleyball",
        venue: "CVR Sports Ground",
        registrationFee: 1200,
        startDate: "2026-09-12",
        maxTeamCapacity: 8
    },
    {
        tournamentId: "T105",
        tournamentName: "District Level Cricket Tournament",
        sportCategory: "Cricket",
        venue: "District Sports Stadium",
        registrationFee: 2500,
        startDate: "2026-10-01",
        maxTeamCapacity: 20
    }
];

// 2. Function to Retrieve Tournament Details Using Arrow Function

const getTournamentById = (tournamentId) => {
    return tournaments.find(
        tournament => tournament.tournamentId === tournamentId
    );
};

// 3. Function to Display Tournament Information Using Template Literals

const displayTournament = (tournament, tournamentId = "Unknown") => {

    if (!tournament) {
        console.log(`
==============================================
          TOURNAMENT INFORMATION
==============================================
Tournament ID       : ${tournamentId}
Tournament Status   : NOT FOUND
==============================================
`);
        return;
    }

    console.log(`
==============================================
          TOURNAMENT INFORMATION
==============================================
Tournament ID       : ${tournament.tournamentId}
Tournament Name     : ${tournament.tournamentName}
Sport Category      : ${tournament.sportCategory}
Venue               : ${tournament.venue}
Registration Fee    : Rs. ${tournament.registrationFee}
Start Date          : ${tournament.startDate}
Maximum Team Capacity: ${tournament.maxTeamCapacity}
==============================================
`);
};

// 4. Function to Display Tournament Summary Using Object Destructuring

const displayTournamentSummary = (tournament) => {

    const {
        tournamentId,
        tournamentName,
        sportCategory,
        registrationFee
    } = tournament;

    console.log(`
Tournament ID   : ${tournamentId}
Tournament Name : ${tournamentName}
Sport Category  : ${sportCategory}
Registration Fee: Rs. ${registrationFee}
`);
};

// 5. Function to Create an Updated Tournament Using Spread Operator

const createUpdatedTournament = (tournament, additionalDetails) => {

    return {
        ...tournament,
        ...additionalDetails
    };
};

// 6. Function to Display Tournament Names Using Rest Parameters

const displayTournamentNames = (...tournamentNames) => {

    console.log("\nTOURNAMENT NAME LIST");
    console.log("----------------------------------------------");

    tournamentNames.forEach((name, index) => {
        console.log(`${index + 1}. ${name}`);
    });
};

// 7. Function to Create a New Tournament Using Default Parameters

const createTournament = (
    tournamentId,
    tournamentName,
    sportCategory,
    venue = "CVR Sports Ground",
    registrationFee = 1000,
    startDate = "2026-11-01",
    maxTeamCapacity = 10
) => {

    return {
        tournamentId,
        tournamentName,
        sportCategory,
        venue,
        registrationFee,
        startDate,
        maxTeamCapacity
    };
};

// 8. Function to Generate Tournament Information Using Enhanced Object Literals

const generateTournament = (
    tournamentId,
    tournamentName,
    sportCategory,
    venue,
    registrationFee,
    startDate,
    maxTeamCapacity
) => {

    return {
        tournamentId,
        tournamentName,
        sportCategory,
        venue,
        registrationFee,
        startDate,
        maxTeamCapacity
    };
};

// 9. Display All Tournament Records

console.log("\n==============================================");
console.log("       ALL REGISTERED TOURNAMENTS");
console.log("==============================================");

tournaments.forEach((tournament) => {
    displayTournament(tournament);
});

// 10. Retrieve and Display a Tournament Using Tournament ID

console.log("\n==============================================");
console.log("       SEARCH TOURNAMENT BY ID");
console.log("==============================================");

const selectedTournament = getTournamentById("T103");

displayTournament(selectedTournament);

// Retrieve a Tournament Using an Invalid Tournament ID

console.log("\n==============================================");
console.log("       SEARCH INVALID TOURNAMENT ID");
console.log("==============================================");

const invalidTournament = getTournamentById("T999");

displayTournament(invalidTournament, "T999");


// 11. Display Tournament Summary Using Destructuring

console.log("\n==============================================");
console.log("       TOURNAMENT SUMMARY");
console.log("==============================================");

displayTournamentSummary(tournaments[0]);

// 12. Create and Display an Updated Tournament

console.log("\n==============================================");
console.log("       UPDATED TOURNAMENT INFORMATION");
console.log("==============================================");

const updatedTournament = createUpdatedTournament(
    tournaments[0],
    {
        venue: "CVR Indoor Sports Complex",
        registrationFee: 2200
    }
);

displayTournament(updatedTournament);

// 13. Display Tournament Names Using Rest Parameters

displayTournamentNames(
    "Inter College Cricket Championship",
    "University Football League",
    "State Level Basketball Tournament",
    "Inter College Volleyball Tournament",
    "District Level Cricket Tournament"
);

// 14. Create a New Tournament Using Default Parameters

console.log("\n==============================================");
console.log("       NEW TOURNAMENT USING DEFAULT PARAMETERS");
console.log("==============================================");

const newTournament = createTournament(
    "T106",
    "Inter College Badminton Tournament",
    "Badminton"
);

displayTournament(newTournament);

// 15. Create a Tournament Using Enhanced Object Literals

console.log("\n==============================================");
console.log("       TOURNAMENT USING ENHANCED OBJECT LITERALS");
console.log("==============================================");

const generatedTournament = generateTournament(
    "T107",
    "State Level Hockey Tournament",
    "Hockey",
    "City Sports Stadium",
    1700,
    "2026-11-15",
    14
);

displayTournament(generatedTournament);