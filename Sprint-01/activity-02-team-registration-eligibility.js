
// ============================================================
// SPRINT 1 - ACTIVITY 2
// TEAM REGISTRATION ELIGIBILITY MANAGEMENT
// ============================================================

// 1. Tournament information

const tournamentName = "Inter College Cricket Tournament";
const acceptedSport = "Cricket";
const availableSlots = 5;

// 2. Team information

const teamName = "Falcons";
const teamSport = "Cricket";
const numberOfPlayers = 11;

// 3. Determine the minimum number of players required
//    for the selected sport using a switch statement.

let minimumPlayers = 0;

switch (teamSport.toLowerCase()) {
    case "cricket":
        minimumPlayers = 11;
        break;

    case "football":
        minimumPlayers = 11;
        break;

    case "basketball":
        minimumPlayers = 5;
        break;

    case "volleyball":
        minimumPlayers = 6;
        break;

    default:
        minimumPlayers = 0;
}

// 4. Display tournament and team information

console.log("==============================================");
console.log("       TEAM REGISTRATION ELIGIBILITY");
console.log("==============================================");

console.log("Tournament Name    :", tournamentName);
console.log("Accepted Sport     :", acceptedSport);
console.log("Available Slots    :", availableSlots);

console.log("----------------------------------------------");

console.log("Team Name          :", teamName);
console.log("Team Sport         :", teamSport);
console.log("Number of Players  :", numberOfPlayers);
console.log("Minimum Players    :", minimumPlayers);

// 5. Validate team registration eligibility
//    using nested if-else statements.

console.log("\n==============================================");
console.log("       ELIGIBILITY VERIFICATION");
console.log("==============================================");

if (teamName.trim() === "" || teamSport.trim() === "") {

    console.log("Eligibility Status : NOT ELIGIBLE");
    console.log("Reason             : Invalid team details");

} else {

    if (minimumPlayers === 0) {

        console.log("Eligibility Status : NOT ELIGIBLE");
        console.log("Reason             : Invalid or unsupported sport category");

    } else if (teamSport.toLowerCase() !== acceptedSport.toLowerCase()) {

        console.log("Eligibility Status : NOT ELIGIBLE");
        console.log("Reason             : Tournament does not accept this sport");

    } else {

        if (numberOfPlayers < minimumPlayers) {

            console.log("Eligibility Status : NOT ELIGIBLE");
            console.log("Reason             : Insufficient number of players");

        } else if (availableSlots <= 0) {

            console.log("Eligibility Status : NOT ELIGIBLE");
            console.log("Reason             : No registration slots available");

        } else {

            console.log("Eligibility Status : ELIGIBLE");
            console.log("Registration Status: Registration Allowed");
            console.log("Message            : Team is eligible to participate");

        }
    }
}

console.log("==============================================");