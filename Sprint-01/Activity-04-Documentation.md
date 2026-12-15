# Activity 4 – Player Profile Management

## 1. Objective

To develop a JavaScript program to create, modify, and display player profiles using JavaScript objects.

## 2. Problem Statement

Develop a Player Profile Management module for the Smart Sports Tournament Management System.

The program should:
- Maintain player ID, name, age, sport, playing position, and jersey number.
- Maintain associated team information.
- Create and display player profiles.
- Update player information.
- Access and update nested object properties.

## 3. Concepts Used

- JavaScript objects
- Object properties and methods
- Accessing object properties using dot notation
- Updating object properties
- Nested objects
- Functions and parameters
- `this` keyword
- Return values

## 4. Sample Player Details

| Parameter | Value |
|---|---|
| Player ID | P101 |
| Player Name | Arjun |
| Age | 20 |
| Sport | Cricket |
| Playing Position | Batsman |
| Jersey Number | 10 |
| Team ID | TM101 |
| Team Name | Falcons |

## 5. Program File

`activity-04-player-profile-management.js`

## 6. Program Description

The program uses a JavaScript object to maintain player information.

The `createPlayerProfile()` function creates and returns a player object containing player details and a nested team object.

The `displayProfile()` method displays the player's information using the `this` keyword to access object properties.

The `updatePlayerProfile()` function modifies selected player details, including age, playing position, jersey number, and the team name stored in the nested object.

Finally, the program displays the updated player profile.

## 7. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Create a player profile | All player details are stored correctly. | PASS |
| TC02 | Display player profile | Original player details are displayed. | PASS |
| TC03 | Update player age | Age changes from 20 to 21. | PASS |
| TC04 | Update playing position | Position changes from Batsman to All-Rounder. | PASS |
| TC05 | Update jersey number | Jersey number changes from 10 to 18. | PASS |
| TC06 | Update nested team property | Team name changes from Falcons to Warriors. | PASS |
| TC07 | Verify unchanged properties | Player ID, name, sport, and team ID remain unchanged. | PASS |
| TC08 | Display updated profile | Updated and unchanged details are displayed correctly. | PASS |

## 8. Execution Evidence

Add screenshots of the original and updated player profile outputs here.

## 9. Conclusion

The Player Profile Management program was successfully developed and verified using JavaScript objects. The activity demonstrates object creation, property access, property modification, nested objects, methods, and functions for managing player information.