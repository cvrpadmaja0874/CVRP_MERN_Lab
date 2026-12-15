# Activity 2 – Team Registration Eligibility Management

## 1. Activity Details

| Item | Description |
|---|---|
| Sprint | Sprint 1 – Web Application Development and JavaScript Essentials |
| Activity | Activity 2 |
| Title | Team Registration Eligibility Management |
| Application | Smart Sports Tournament Management System |
| Programming Language | JavaScript |
| Execution Environment | Node.js |

## 2. Objective

To develop a JavaScript module that determines whether a sports team is eligible to participate in a tournament by validating team details, minimum player requirements, accepted sport category, and availability of registration slots.

The module displays the eligibility status and provides an appropriate reason whenever a team is not eligible for registration.

## 3. Functional Requirements

The application implements the following requirements:

1. Accept team name, sport type, and number of players.
2. Check whether the team has the required minimum number of players.
3. Verify whether the tournament accepts the selected sport category.
4. Check the availability of registration slots.
5. Determine whether the team is eligible for registration.
6. Display the reason when a team is not eligible.

## 4. JavaScript Concepts Used

The following JavaScript concepts are applied:

| Concept | Application |
|---|---|
| Variables and Constants | Store tournament and team information. |
| Data Types | Use strings and numbers to represent information. |
| Relational Operators | Compare player counts and registration slots. |
| Logical Operators | Combine conditions during validation. |
| Conditional Statements | Determine team eligibility. |
| Nested if-else | Perform eligibility checks in sequence. |
| Switch Statement | Identify the minimum number of players required for each sport. |
| String Methods | Use `trim()` and `toLowerCase()` for input validation and comparison. |

## 5. Sample Input Details

### Tournament Information

| Field | Value |
|---|---|
| Tournament Name | Inter College Cricket Tournament |
| Accepted Sport | Cricket |
| Available Registration Slots | 5 |

### Team Information

| Field | Value |
|---|---|
| Team Name | Falcons |
| Team Sport | Cricket |
| Number of Players | 11 |

### Minimum Player Requirements

The program uses a `switch` statement to determine the minimum number of players required for the selected sport.

| Sport | Minimum Players |
|---|---:|
| Cricket | 11 |
| Football | 11 |
| Basketball | 5 |
| Volleyball | 6 |

These values are illustrative rules used for this activity.

## 6. Program Description

The program is implemented in the file:

`activity-02-team-registration-eligibility.js`

The implementation consists of the following operations:

1. **Tournament Information:** Stores the tournament name, accepted sport, and available registration slots.
2. **Team Information:** Stores the team name, selected sport, and number of players.
3. **Minimum Player Validation:** Uses a `switch` statement to determine the minimum player requirement for the selected sport.
4. **Team Details Validation:** Checks whether the team name and sport details are valid.
5. **Sport Category Validation:** Verifies whether the tournament accepts the team's sport.
6. **Player Count Validation:** Checks whether the team satisfies the minimum player requirement.
7. **Slot Availability Validation:** Checks whether registration slots are available.
8. **Eligibility Result:** Displays whether the team is eligible or not, along with the appropriate reason.

## 7. Test Cases and Results

The following test cases were executed to verify the eligibility conditions.

| Test Case | Scenario | Input / Condition | Expected Result | Actual Result |
|---|---|---|---|---|
| TC01 | Successful team registration | Cricket, 11 players, 5 slots | ELIGIBLE | ELIGIBLE |
| TC02 | Insufficient players | Cricket, 6 players, 5 slots | NOT ELIGIBLE – Insufficient number of players | Correct |
| TC03 | Unsupported sport | Hockey, 11 players, 5 slots | NOT ELIGIBLE – Invalid or unsupported sport category | Correct |
| TC04 | Sport category mismatch | Basketball, 5 players, Cricket tournament | NOT ELIGIBLE – Tournament does not accept this sport | Correct |
| TC05 | No registration slots | Cricket, 11 players, 0 slots | NOT ELIGIBLE – No registration slots available | Correct |

### Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 5 |
| Passed | 5 |
| Failed | 0 |

**Overall Test Status: PASSED**

## 8. Execution

The program was executed using Node.js from the repository root directory.

Command:

```bash
node Sprint-01/activity-02-team-registration-eligibility.js
```

### Execution Evidence

Insert the terminal screenshots for the following test cases:

- TC01 – Successful team registration.
- TC02 – Insufficient number of players.
- TC03 – Unsupported sport category.
- TC04 – Sport category mismatch.
- TC05 – No registration slots available.

## 9. Conclusion

The Team Registration Eligibility Management module was successfully developed using JavaScript.

The program demonstrates the use of variables, constants, data types, relational and logical operators, conditional statements, nested if-else statements, and switch statements.

All five test cases were executed successfully. The module correctly identifies eligible and ineligible teams and displays appropriate reasons for unsuccessful registration.

This activity establishes the basic eligibility validation logic required for the Smart Sports Tournament Management System.