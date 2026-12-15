# Activity 5 – Team and Player Information Management

## 1. Objective

To develop a JavaScript program to manage multiple sports teams and their player information using arrays and arrays of objects.

## 2. Problem Statement

Develop a Team and Player Information Management module for the Smart Sports Tournament Management System.

The program should:

- Maintain multiple team records.
- Store team ID, team name, college/organization, sport, captain, and player details.
- Represent teams using an array of team objects.
- Associate multiple player objects with each team.
- Display all teams and their players.
- Retrieve players belonging to a particular team.
- Identify teams participating in a specified sport.
- Calculate the total number of teams and players.

## 3. Concepts Used

- JavaScript arrays
- Arrays of objects
- Nested arrays and objects
- Array iteration using `forEach()`
- Array `find()` method
- Array `filter()` method
- Array `length` property
- Functions and parameters
- Conditional statements
- Logical operators

## 4. Sample Data

The program maintains three teams.

| Team ID | Team Name | College | Sport | Captain |
|---|---|---|---|---|
| TM101 | Falcons | RAM College of Engineering | Cricket | Rahul |
| TM102 | Titans | AVN College of Engineering | Football | Alex |
| TM103 | Warriors | Lotus College of Engineering | Cricket | Arjun |

Each team maintains its own player records using an array of player objects.

## 5. Program File

`activity-05-team-and-player-information-management.js`

## 6. Program Description

The program maintains multiple team records using an array of team objects. Each team object contains team information and a nested array of player objects.

The following functions are implemented:

1. **displayAllTeams()** – Displays all team information and their associated players using `forEach()`.
2. **displayPlayersByTeam()** – Retrieves and displays players belonging to a specified team using the `find()` method.
3. **displayTeamsBySport()** – Identifies teams participating in a specified sport using the `filter()` method.
4. **displayTeamAndPlayerSummary()** – Calculates and displays the total number of teams and players.

The program also handles an invalid team ID by displaying an appropriate message.

## 7. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all teams | All three team records are displayed. | PASS |
| TC02 | Display team information | Team ID, name, college, sport, and captain are displayed correctly. | PASS |
| TC03 | Retrieve players of TM101 | Three Falcons players are displayed. | PASS |
| TC04 | Retrieve players of TM103 | Arjun and Rohit are displayed. | PASS |
| TC05 | Search teams by Cricket | Falcons and Warriors are displayed. | PASS |
| TC06 | Search teams by Football | Titans is displayed. | PASS |
| TC07 | Calculate total teams and players | 3 teams and 7 players are displayed. | PASS |
| TC08 | Search using an invalid team ID | Appropriate "No team found" message is displayed. | PASS |

## 8. Execution Evidence

Add screenshots of the following program outputs:

- Displaying all teams and their players.
- Retrieving players by team ID.
- Searching teams by sport.
- Displaying the team and player summary.
- Handling an invalid team ID.

## 9. Conclusion

The Team and Player Information Management program was successfully developed using JavaScript arrays and arrays of objects. The activity demonstrates how multiple records can be maintained, accessed, searched, and displayed using array operations, iteration, functions, and conditional statements.