# Activity 07: Integrated Sports Tournament Management Module

## 1. Objective

To develop an integrated Sports Tournament Management Module using JavaScript by combining tournament information management, team registration, player management, eligibility verification, registration fee calculation, and tournament participation tracking.

This activity demonstrates how JavaScript fundamentals can be applied to implement basic business logic in a real-world sports tournament management application.

## 2. Problem Statement

Develop an integrated JavaScript application for managing sports tournaments, teams, and players.

The application should support the following operations:

- Maintain information about multiple sports tournaments.
- Display tournament details using a Tournament ID.
- Register teams for tournaments after checking eligibility.
- Verify the minimum number of players required for a sport.
- Prevent team registration when tournament capacity is reached.
- Calculate tournament registration fees.
- Display player details belonging to a particular team.
- Search tournaments based on sport type.
- Update player information, such as jersey number.
- Display tournament participation details.
- Generate an overall tournament participation summary.

## 3. Functional Requirements

The integrated application implements the following functionalities:

| S. No. | Functionality | Description |
|---|---|---|
| 1 | Tournament Information | Display tournament details using Tournament ID. |
| 2 | Team Registration | Register eligible teams for a tournament. |
| 3 | Eligibility Verification | Check sport compatibility and minimum player requirements. |
| 4 | Capacity Management | Prevent registration when the maximum team limit is reached. |
| 5 | Fee Calculation | Calculate the total registration fee based on the number of teams. |
| 6 | Player Management | Display players belonging to a selected team. |
| 7 | Tournament Search | Search tournaments based on sport type. |
| 8 | Player Information Update | Update a player's jersey number. |
| 9 | Participation Tracking | Display registered teams and available tournament slots. |
| 10 | Summary Generation | Display overall team, player, and tournament registration details. |

## 4. JavaScript Concepts Used

The following JavaScript concepts are applied in this activity:

- **Variables and Constants:** Used to store tournament, team, and player information.
- **Data Types:** Strings, numbers, arrays, objects, and Boolean expressions.
- **Operators:** Arithmetic, relational, and logical operators.
- **Conditional Statements:** Used to validate team eligibility and registration conditions.
- **Functions:** Used to organize tournament management operations into reusable blocks.
- **Objects:** Used to represent tournaments, teams, and players.
- **Arrays:** Used to maintain multiple tournaments, teams, and players.
- **Array Methods:** `find()`, `filter()`, `forEach()`, `some()`, and `push()`.
- **Iteration:** Used to display team, player, and tournament information.
- **Switch Statement:** Used to determine minimum player requirements for different sports.
- **Object Property Updates:** Used to modify player information.

## 5. Application Data

The application maintains the following sample information:

### Tournament Details

| Tournament ID | Tournament Name | Sport | Maximum Teams |
|---|---|---|---|
| T101 | IARE Inter-College Cricket Championship | Cricket | 5 |
| T102 | Hyderabad Football League | Football | 4 |

### Team Details

| Team ID | Team Name | Sport | Number of Players |
|---|---|---|---:|
| TM101 | Falcons | Cricket | 11 |
| TM102 | Titans | Football | 2 |
| TM103 | Warriors | Cricket | 2 |

The Football tournament (T102) is initialized with four registered teams to demonstrate the tournament capacity validation.

## 6. Program Functions

The application uses the following functions to implement its operations:

| Function Name | Purpose |
|---|---|
| `displayTournament()` | Displays tournament information. |
| `calculateAvailableSlots()` | Calculates the remaining team registration slots. |
| `getRegistrationStatus()` | Determines whether registration is open or full. |
| `getMinimumPlayers()` | Returns the minimum player requirement for a sport. |
| `registerTeam()` | Validates and registers a team. |
| `calculateRegistrationFee()` | Calculates the total registration fee. |
| `displayPlayersByTeam()` | Displays players belonging to a team. |
| `searchTournamentsBySport()` | Searches tournaments based on sport type. |
| `updatePlayerJerseyNumber()` | Updates a player's jersey number. |
| `displayTournamentParticipation()` | Displays tournament participation details. |
| `generateTournamentSummary()` | Generates an overall tournament summary. |

## 7. Test Cases and Results

The integrated application is verified using the following test cases.

| Test Case ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Display tournament T101 information. | Tournament details should be displayed correctly. |
| TC02 | Register Falcons with 11 players for T101 when 5 slots are available. | Registration should be successful and 4 slots should remain. |
| TC03 | Register Strikers with only 6 players for a Cricket tournament. | Registration should be rejected due to insufficient players. |
| TC04 | Register Challengers when tournament T102 has reached its maximum capacity. | Registration should be rejected because tournament capacity is full. |
| TC05 | Calculate the registration fee for 4 teams at ₹2,000 per team. | Total registration fee should be ₹8,000. |
| TC06 | Display players belonging to team TM101. | All 11 Falcons players should be displayed. |
| TC07 | Search tournaments using the sport type Cricket. | Matching Cricket tournaments should be displayed. |
| TC08 | Update the jersey number of player P101 to 18. | Player jersey number should be updated successfully. |
| TC09 | Display participation details for tournament T101. | Registered teams, available slots, and registration status should be displayed. |
| TC10 | Generate the overall tournament participation summary. | Total team records, registered teams, players, and tournament statuses should be displayed. |

### Test Execution Summary

| Test Case ID | Status |
|---|---|
| TC01 | PASS |
| TC02 | PASS |
| TC03 | PASS |
| TC04 | PASS |
| TC05 | PASS |
| TC06 | PASS |
| TC07 | PASS |
| TC08 | PASS |
| TC09 | PASS |
| TC10 | PASS |

**Overall Test Result:** 10 out of 10 test cases passed.

## 8. Sample Execution Results

The following outputs demonstrate the major operations of the integrated application:

1. Tournament T101 information displayed successfully.
2. Falcons team registered successfully.
3. Strikers team registration rejected due to insufficient players.
4. Challengers team registration rejected because tournament capacity was full.
5. Registration fee calculated as ₹8,000 for four teams.
6. All 11 players of Falcons displayed successfully.
7. Cricket tournament search returned matching tournament details.
8. Player P101 jersey number updated to 18.
9. Tournament participation details displayed successfully.
10. Overall tournament participation summary generated successfully.

**Execution Screenshots:** Add the relevant terminal screenshots demonstrating the above test cases.

## 9. Learning Outcomes

After completing this activity, students will be able to:

- Integrate JavaScript fundamentals into a single application.
- Represent real-world entities using JavaScript objects.
- Manage multiple records using arrays and arrays of objects.
- Develop reusable functions for application operations.
- Apply conditional statements and operators to implement business rules.
- Use array methods to search, filter, and process records.
- Implement basic registration and capacity management.
- Develop an integrated application using JavaScript.

## 10. Conclusion

The Integrated Sports Tournament Management Module successfully combines the concepts and functionalities developed in the previous activities of Sprint 1.

It demonstrates how JavaScript variables, operators, conditional statements, functions, objects, arrays, and array methods can be used to implement practical business logic.

This activity establishes the initial application logic for the Smart Sports Tournament Management System. In subsequent sprints, the application can be extended using the MERN stack technologies, including MongoDB, Express.js, React.js, and Node.js.