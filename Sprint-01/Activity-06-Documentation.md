# Activity 6 – Tournament Participation and Status Management

## 1. Objective

To develop a JavaScript program to manage tournament participation, register teams, track available slots, update registration counts, and display tournament registration status.

## 2. Problem Statement

Develop a Tournament Participation and Status Management module for the Smart Sports Tournament Management System.

The program should:

- Maintain tournament information.
- Display available tournaments.
- Maintain a list of registered teams.
- Register teams for a tournament.
- Update the registered team count after successful registration.
- Calculate the remaining registration slots.
- Prevent registration when the tournament reaches its maximum capacity.
- Display the current registration status.

## 3. Concepts Used

- JavaScript objects
- Arrays and arrays of objects
- Functions and parameters
- Array methods: `find()` and `forEach()`
- Array `push()` method
- Array `length` property
- Conditional statements
- Arithmetic and logical operators
- Return values

## 4. Sample Tournament Details

| Parameter | Tournament T101 | Tournament T102 |
|---|---|---|
| Tournament Name | Inter College Cricket Tournament | Inter College Football Tournament |
| Sport | Cricket | Football |
| Maximum Teams | 5 | 4 |
| Initially Registered Teams | 3 | 2 |
| Initial Available Slots | 2 | 2 |

**Sample Registered Teams:**

- T101: Eagles, Tigers, Lions
- T102: Strikers, United

## 5. Program File

`activity-06-tournament-participation-and-status-management.js`

## 6. Program Description

The program maintains tournament records using an array of tournament objects. Each tournament contains its ID, name, sport, maximum team capacity, and an array of registered teams.

The following functions are implemented:

1. **calculateAvailableSlots()** – Calculates the remaining registration slots by subtracting the number of registered teams from the maximum capacity.
2. **getRegistrationStatus()** – Determines whether tournament registration is open or full.
3. **displayAllTournaments()** – Displays tournament information, registered teams, available slots, and registration status.
4. **registerTeam()** – Registers a team after checking tournament availability and updates the registered team list.

The program handles invalid tournament IDs and prevents additional registrations when the maximum team capacity is reached.

## 7. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all tournaments | Both tournament records are displayed. | PASS |
| TC02 | Register Falcons in T101 | Registration succeeds. | PASS |
| TC03 | Verify registered team count | Count increases from 3 to 4 after registering Falcons. | PASS |
| TC04 | Verify available slots | Slots decrease from 2 to 1 and then 0. | PASS |
| TC05 | Verify full tournament status | T101 displays Registration Full. | PASS |
| TC06 | Register another team after capacity is reached | Registration is rejected with the appropriate reason. | PASS |
| TC07 | Verify T102 participation details | Two registered teams and two available slots remain. | PASS |
| TC08 | Register a team using an invalid tournament ID | Team name and tournament ID are displayed with Tournament not found message. | PASS |

## 8. Execution Evidence

Add screenshots showing:

- Initial tournament information.
- Successful team registrations.
- Registration rejection when capacity is reached.
- Final tournament participation details.
- Invalid tournament ID handling.

## 9. Conclusion

The Tournament Participation and Status Management program was successfully developed and tested using JavaScript objects and arrays. The activity demonstrates how to manage tournament participation, update registration records, calculate available slots, and enforce registration capacity using functions, array operations, and conditional statements.