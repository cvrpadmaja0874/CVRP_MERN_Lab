# Activity 1: Tournament Information Management

## 1. Activity Details

**Sprint:** Sprint 1 – Web Application Development and JavaScript Essentials

**Application:** Smart Sports Tournament Management System

**Activity Name:** Tournament Information Management

**Program File:** `activity-01-tournament-information-management.js`

## 2. Objective

To develop a JavaScript-based Tournament Information Management module that maintains essential tournament details, displays tournament information, calculates registration fees and checks whether the requested number of teams is within the permitted registration limit.

## 3. Functional Requirements

The application implements the following requirements:

1. Maintain tournament ID, tournament name, sport type, venue, start date and registration fee.
2. Store the maximum number of teams allowed for the tournament.
3. Display complete tournament information.
4. Calculate the total registration fee based on the number of requested teams.
5. Check whether the requested number of teams is within the permitted limit.
6. Display the tournament registration status.

## 4. Technologies and Concepts Used

**Technology:** JavaScript

**Execution Environment:** Node.js

**JavaScript Concepts:**

- Variables using `let`.
- Constants using `const`.
- JavaScript data types (String and Number).
- Arithmetic operator (`*`).
- Relational operators (`<=` and `>`).
- Conditional statements (`if`, `else if`, `else`).
- Console-based output using `console.log()`.

## 5. Program Description

The program maintains the following sample tournament information:

| Attribute | Value |
|---|---|
| Tournament ID | T101 |
| Tournament Name | Inter College Cricket Tournament |
| Sport Type | Cricket |
| Venue | CVR Sports Ground |
| Start Date | 15-01-2027 |
| Registration Fee per Team | ₹2,000 |
| Maximum Number of Teams | 10 |

The program accepts the requested number of teams through a variable.

It performs the following operations:

1. Displays all tournament information.
2. Calculates the total registration fee by multiplying the registration fee per team by the requested number of teams.
3. Checks whether the requested number of teams is greater than zero and does not exceed the maximum team limit.
4. Displays the appropriate registration status.
5. Displays a reason when registration is not permitted.

## 6. Test Cases and Execution Results

The program was verified using the following test cases.

### Test Case 1: Valid Team Registration Request

| Parameter | Value |
|---|---|
| Test Case ID | TC01 |
| Registration Fee | ₹2,000 |
| Requested Teams | 4 |
| Maximum Teams | 10 |
| Expected Registration Status | Registration Allowed |
| Expected Total Fee | ₹8,000 |
| Actual Result | Registration Allowed; ₹8,000 |
| Test Status | PASSED |

**Execution Command:**

```bash
node Sprint-01/activity-01-tournament-information-management.js
```

**Observation:**

The program successfully displayed the tournament details, calculated the total registration fee as ₹8,000 and displayed the registration status as "Registration Allowed".

### Test Case 2: Registration Request Exceeds Maximum Team Limit

| Parameter | Value |
|---|---|
| Test Case ID | TC02 |
| Registration Fee | ₹2,000 |
| Requested Teams | 12 |
| Maximum Teams | 10 |
| Expected Registration Status | Registration Not Allowed |
| Actual Result | Registration Not Allowed |
| Reason Displayed | Maximum team limit exceeded |
| Test Status | PASSED |

**Execution Command:**

```bash
node Sprint-01/activity-01-tournament-information-management.js
```

**Observation:**

When the requested number of teams exceeded the maximum permitted limit, the program correctly rejected the registration request and displayed the reason.

### Overall Test Summary

| Test Case | Scenario | Result |
|---|---|---|
| TC01 | Valid registration request | PASSED |
| TC02 | Maximum team limit exceeded | PASSED |

**Total Test Cases:** 2

**Passed:** 2

**Failed:** 0

## 7. Execution Evidence

Attach the screenshots of the following two program executions:

1. TC01 – Successful registration request for 4 teams.
2. TC02 – Registration request rejected for 12 teams.

These screenshots provide evidence of the program execution and test results.

## 8. Conclusion

The Tournament Information Management module was successfully developed and executed using JavaScript and Node.js.

The activity demonstrated the use of variables, constants, data types, arithmetic and relational operators, conditional statements and console-based output to implement basic tournament management logic.

Both test cases were executed successfully, confirming that the program correctly calculates registration fees and validates the maximum team registration limit.