
/*
==========================================================
SMART SPORTS TOURNAMENT MANAGEMENT SYSTEM
SPRINT 2 - ACTIVITY 2
TOURNAMENT SEARCH AND FILTERING USING ARRAY METHODS
==========================================================
*/

// 1. Declare Tournament Records

const tournaments = [
    {
        tournamentId: "T101",
        tournamentName: "Inter College Cricket Championship",
        sportCategory: "Cricket",
        venue: "CVR Sports Ground",
        registrationFee: 2000,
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
        maxTeamCapacity: 20,
        registeredTeams: 20,
        registrationOpen: false
    }
];

// 2. Function to Calculate Available Team Slots

const getAvailableSlots = (tournament) => {
    return tournament.maxTeamCapacity - tournament.registeredTeams;
};

// 3. Function to Display Tournament Information

const displayTournament = (tournament) => {

    console.log(`
==============================================
          TOURNAMENT INFORMATION
==============================================
Tournament ID       : ${tournament.tournamentId}
Tournament Name     : ${tournament.tournamentName}
Sport Category      : ${tournament.sportCategory}
Venue               : ${tournament.venue}
Registration Fee    : Rs. ${tournament.registrationFee}
Maximum Team Capacity: ${tournament.maxTeamCapacity}
Registered Teams    : ${tournament.registeredTeams}
Available Slots     : ${getAvailableSlots(tournament)}
Registration Status : ${tournament.registrationOpen && getAvailableSlots(tournament) > 0 ? "OPEN" : "CLOSED"}
==============================================
`);
};

// 4. Display All Tournament Records Using forEach()

console.log("\n==============================================");
console.log("       ALL REGISTERED TOURNAMENTS");
console.log("==============================================");

tournaments.forEach((tournament) => {
    displayTournament(tournament);
});

// 5. Extract Tournament Names Using map()

console.log("\n==============================================");
console.log("       TOURNAMENT NAME LIST");
console.log("==============================================");

const tournamentNames = tournaments.map(
    tournament => tournament.tournamentName
);

tournamentNames.forEach((name, index) => {
    console.log(`${index + 1}. ${name}`);
});

// 6. Filter Tournaments by Sport Category Using filter()

console.log("\n==============================================");
console.log("       FILTER TOURNAMENTS BY SPORT");
console.log("==============================================");

const selectedSport = "Cricket";

const sportTournaments = tournaments.filter(
    tournament => tournament.sportCategory === selectedSport
);

console.log(`Sport Category: ${selectedSport}`);

sportTournaments.forEach(displayTournament);

// 7. Filter Tournaments by Registration Fee Range

console.log("\n==============================================");
console.log("       FILTER BY REGISTRATION FEE");
console.log("==============================================");

const minimumFee = 1500;
const maximumFee = 2000;

const feeFilteredTournaments = tournaments.filter(
    tournament =>
        tournament.registrationFee >= minimumFee &&
        tournament.registrationFee <= maximumFee
);

console.log(`Registration Fee Range: Rs. ${minimumFee} - Rs. ${maximumFee}`);

feeFilteredTournaments.forEach(displayTournament);

// 8. Filter Tournaments Based on Available Slots

console.log("\n==============================================");
console.log("       TOURNAMENTS WITH AVAILABLE SLOTS");
console.log("==============================================");

const availableTournaments = tournaments.filter(
    tournament =>
        tournament.registrationOpen &&
        getAvailableSlots(tournament) > 0
);

availableTournaments.forEach(displayTournament);

// 9. Retrieve Tournament by ID Using find()

console.log("\n==============================================");
console.log("       SEARCH TOURNAMENT BY ID");
console.log("==============================================");

const searchTournamentId = "T103";

const searchedTournament = tournaments.find(
    tournament => tournament.tournamentId === searchTournamentId
);

if (searchedTournament) {
    displayTournament(searchedTournament);
} else {
    console.log(`Tournament ID ${searchTournamentId} : NOT FOUND`);
}

// 10. Find Tournament Position Using findIndex()

console.log("\n==============================================");
console.log("       FIND TOURNAMENT POSITION");
console.log("==============================================");

const position = tournaments.findIndex(
    tournament => tournament.tournamentId === "T104"
);

if (position !== -1) {
    console.log(`Tournament ID : T104`);
    console.log(`Array Position: ${position}`);
} else {
    console.log("Tournament not found.");
}

// 11. Calculate Total Registration Revenue Using reduce()

console.log("\n==============================================");
console.log("       TOURNAMENT REVENUE SUMMARY");
console.log("==============================================");

const totalRevenue = tournaments.reduce(
    (total, tournament) =>
        total + (tournament.registrationFee * tournament.registeredTeams),
    0
);

console.log(`Total Registration Revenue: Rs. ${totalRevenue}`);

// 12. Check Whether Any Tournament Accepts Registration Using some()

console.log("\n==============================================");
console.log("       REGISTRATION AVAILABILITY CHECK");
console.log("==============================================");

const isAnyTournamentOpen = tournaments.some(
    tournament =>
        tournament.registrationOpen &&
        getAvailableSlots(tournament) > 0
);

console.log(
    `Any Tournament Accepting Registration: ${isAnyTournamentOpen ? "YES" : "NO"}`
);

// 13. Validate All Tournament Records Using every()

console.log("\n==============================================");
console.log("       TOURNAMENT DATA VALIDATION");
console.log("==============================================");

const areAllTournamentsValid = tournaments.every(
    tournament =>
        tournament.tournamentId &&
        tournament.tournamentName &&
        tournament.sportCategory &&
        tournament.venue &&
        Number.isFinite(tournament.registrationFee) &&
        tournament.registrationFee > 0 &&
        Number.isInteger(tournament.maxTeamCapacity) &&
        tournament.maxTeamCapacity > 0 &&
        Number.isInteger(tournament.registeredTeams) &&
        tournament.registeredTeams >= 0 &&
        tournament.registeredTeams <= tournament.maxTeamCapacity &&
        typeof tournament.registrationOpen === "boolean"
);

console.log(`All Tournament Records Valid: ${areAllTournamentsValid ? "YES" : "NO"}`);

// 14. Sort Tournaments by Registration Fee in Ascending Order

console.log("\n==============================================");
console.log("       TOURNAMENTS SORTED BY REGISTRATION FEE");
console.log("==============================================");

const sortedTournaments = [...tournaments].sort(
    (a, b) => a.registrationFee - b.registrationFee
);

sortedTournaments.forEach((tournament, index) => {
    console.log(
        `${index + 1}. ${tournament.tournamentName} - Rs. ${tournament.registrationFee}`
    );
});