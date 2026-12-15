# Activity 3 – Tournament Registration Fee Calculator

## 1. Objective

To develop a JavaScript program that calculates tournament registration fees, applies discounts based on the number of participating teams, and generates a registration fee summary.

## 2. Problem Statement

Develop a Tournament Registration Fee Calculator for the Smart Sports Tournament Management System.

The program should:
- Accept tournament name and registration fee.
- Accept the number of participating teams.
- Calculate the total registration amount.
- Apply a discount when the number of participating teams satisfies the specified condition.
- Calculate the final payable amount.
- Generate a registration fee summary.

## 3. Concepts Used

- JavaScript variables and constants (`let`, `const`)
- Arithmetic operators
- Conditional statements (`if`)
- Function declaration
- Function expression
- Function parameters and return values
- Global and local scope
- Conditional (ternary) operator
- Console output

## 4. Sample Input Values

| Parameter | Value |
|---|---|
| Tournament Name | Inter College Cricket Tournament |
| Registration Fee | ₹2,000 |
| Participating Teams | 6 |
| Minimum Teams for Discount | 5 |
| Discount Percentage | 10% |

**Discount Rule:** A 10% discount is applicable when five or more teams participate. This is an illustrative rule used for the activity.

## 5. Program File

`activity-03-tournament-registration-fee-calculator.js`

## 6. Program Description

The program uses global variables to store tournament information and discount configuration.

The following functions are implemented:

1. **calculateTotalAmount()** – Calculates the total registration amount using the registration fee and number of participating teams.
2. **calculateDiscount()** – Determines the discount amount based on the number of participating teams.
3. **generateFeeSummary()** – Calculates the final payable amount and displays the complete registration fee summary.

The program also displays whether the discount is applicable. When the discount condition is not satisfied, the discount percentage is displayed as Not Applicable.

## 7. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Discount applicable – 6 teams | Total ₹12,000; Discount ₹1,200; Final ₹10,800 | PASS |
| TC02 | Discount not applicable – 4 teams | Total ₹8,000; Discount ₹0; Final ₹8,000 | PASS |
| TC03 | Exactly 5 teams | Total ₹10,000; Discount ₹1,000; Final ₹9,000 | PASS |
| TC04 | Single participating team | Total ₹2,000; Discount ₹0; Final ₹2,000 | PASS |
| TC05 | Maximum sample registration – 10 teams | Total ₹20,000; Discount ₹2,000; Final ₹18,000 | PASS |
| TC06 | Zero participating teams | Total ₹0; Discount ₹0; Final ₹0 | PASS |
| TC07 | Different registration fee – ₹3,000 | Total ₹18,000; Discount ₹1,800; Final ₹16,200 | PASS |
| TC08 | Different tournament name | Updated tournament name displayed correctly | PASS |

## 8. Execution Evidence

Add the screenshots of the program execution and test case outputs here.

## 9. Conclusion

The Tournament Registration Fee Calculator was successfully developed and tested using JavaScript. The activity demonstrates the use of functions, parameters, return values, scope, arithmetic operations, and conditional statements to implement basic tournament registration business logic.