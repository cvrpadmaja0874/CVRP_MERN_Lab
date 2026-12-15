
// ============================================================
// SPRINT 1 - ACTIVITY 3
// TOURNAMENT REGISTRATION FEE CALCULATOR
// ============================================================

// 1. Declare tournament information using global variables

const tournamentName = "Inter College Cricket Tournament";
const registrationFee = 3000;
const participatingTeams = 6;

// Discount configuration
const minimumTeamsForDiscount = 5;
const discountPercentage = 10;


// 2. Function Declaration
//    Calculate the total registration amount.

function calculateTotalAmount(fee, numberOfTeams) {

    const totalAmount = fee * numberOfTeams;

    return totalAmount;
}


// 3. Function Expression
//    Calculate the discount based on the number of teams.

const calculateDiscount = function(totalAmount, numberOfTeams) {

    let discountAmount = 0;

    if (numberOfTeams >= minimumTeamsForDiscount) {

        discountAmount = totalAmount * discountPercentage / 100;

    }

    return discountAmount;
};


// 4. Function Declaration
//    Generate and display the registration fee summary.

function generateFeeSummary() {

    // Local variables
    const totalAmount = calculateTotalAmount(
        registrationFee,
        participatingTeams
    );

    const discountAmount = calculateDiscount(
        totalAmount,
        participatingTeams
    );

    const finalAmount = totalAmount - discountAmount;

    // Determine whether the discount is applicable
    const discountApplicable =
        participatingTeams >= minimumTeamsForDiscount;

    const appliedDiscountPercentage =
        discountApplicable ? discountPercentage + "%" : "Not Applicable";

    // Display registration fee summary

    console.log("==============================================");
    console.log("       TOURNAMENT REGISTRATION FEE SUMMARY");
    console.log("==============================================");

    console.log("Tournament Name       :", tournamentName);
    console.log("Registration Fee      : Rs.", registrationFee);
    console.log("Participating Teams   :", participatingTeams);

    console.log("----------------------------------------------");

    console.log("Total Registration Fee: Rs.", totalAmount);
    console.log("Discount Status       :", discountApplicable ? "Applicable" : "Not Applicable");
    console.log("Discount Percentage   :", appliedDiscountPercentage);
    console.log("Discount Amount       : Rs.", discountAmount);
    console.log("Final Payable Amount  : Rs.", finalAmount);

    console.log("==============================================");
}


// 5. Generate the registration fee summary

generateFeeSummary();
