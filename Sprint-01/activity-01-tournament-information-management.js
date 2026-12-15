
// ============================================================
// SPRINT 1 - ACTIVITY 1
// TOURNAMENT INFORMATION MANAGEMENT
// ============================================================

// 1. Declare tournament information using variables and constants

const tournamentId = "T101";
const tournamentName = "Inter College Cricket Tournament";
const sportType = "Cricket";
const venue = "CVR Sports Ground";
const startDate = "15-01-2027";

const registrationFee = 2000;
const maximumTeams = 10;

// Number of teams requesting registration
let requestedTeams = 12;

// 2. Display complete tournament information

console.log("==============================================");
console.log("       TOURNAMENT INFORMATION");
console.log("==============================================");

console.log("Tournament ID       :", tournamentId);
console.log("Tournament Name     :", tournamentName);
console.log("Sport Type          :", sportType);
console.log("Venue               :", venue);
console.log("Start Date          :", startDate);
console.log("Registration Fee    : Rs.", registrationFee);
console.log("Maximum Teams       :", maximumTeams);

// 3. Calculate the total registration fee

const totalRegistrationFee = registrationFee * requestedTeams;

// 4. Check whether the requested teams are within the limit

console.log("\n==============================================");
console.log("       REGISTRATION DETAILS");
console.log("==============================================");

console.log("Requested Teams     :", requestedTeams);

if (requestedTeams <= maximumTeams && requestedTeams > 0) {

    console.log("Registration Status : Registration Allowed");
    console.log("Total Registration Fee: Rs.", totalRegistrationFee);

} else if (requestedTeams > maximumTeams) {

    console.log("Registration Status : Registration Not Allowed");
    console.log("Reason              : Maximum team limit exceeded");

} else {

    console.log("Registration Status : Invalid");
    console.log("Reason              : Number of teams must be greater than zero");

}

console.log("==============================================");