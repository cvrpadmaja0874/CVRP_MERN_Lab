# Sprint 2 – Activity 5: Interactive Team Registration Form

## 1. Objective

The objective of this activity is to develop an interactive team registration form for the Smart Sports Tournament Management System using HTML, CSS, and JavaScript.

The form collects team details, validates user input, prevents duplicate registrations, and dynamically displays successfully registered teams.

## 2. Technologies and Concepts Used

- HTML for designing the registration form.
- CSS for styling the form and registration messages.
- JavaScript ES6+ for implementing registration functionality.
- DOM Manipulation for accessing and updating HTML elements.
- Event Handling for responding to user interactions.

### JavaScript Concepts Covered

1. `addEventListener()` for handling user events.
2. `submit` event for processing form submissions.
3. `click` event for handling button clicks.
4. `change` event for detecting changes in sport selection.
5. `input` event for responding to user input.
6. Event object for accessing event information.
7. `preventDefault()` for preventing the default form submission behavior.
8. Event bubbling for understanding event propagation.
9. Arrow functions for implementing event handlers.
10. Array methods such as `find()` and `some()` for tournament lookup and duplicate registration checking.
11. DOM methods such as `getElementById()`, `createElement()`, `appendChild()`, and `classList.add()`.

## 3. Files Created

The following files were created for this activity:

| File Name | Description |
|---|---|
| `activity-05-interactive-team-registration.html` | Contains the team registration form and CSS styling. |
| `activity-05-interactive-team-registration.js` | Implements form validation, registration processing, duplicate checking, and dynamic display of registered teams. |

## 4. Functionalities Implemented

### 4.1 Team Registration Form

The registration form collects the following information:

- Team Name
- Sport Category
- Captain Name
- Contact Number
- Number of Players
- Tournament Selection

### 4.2 Mandatory Field Validation

The application checks whether all required fields are entered before processing registration.

### 4.3 Input Validation

- Team name should contain only letters and spaces.
- Captain name should contain only letters and spaces.
- Contact number must contain exactly 10 digits.
- Number of players must be a valid positive integer.

### 4.4 Tournament Validation

The selected tournament is retrieved using the `find()` array method.

The application verifies that:

- The selected tournament exists.
- The selected sport category matches the tournament category.
- The team satisfies the minimum player requirement.

### 4.5 Duplicate Registration Prevention

The `some()` array method is used to check whether the same team name is already registered for the selected tournament.

Duplicate registration is rejected with an appropriate error message.

### 4.6 Dynamic Display of Registered Teams

Successfully registered teams are dynamically displayed using DOM manipulation.

The application also updates the total registered teams count.

### 4.7 Registration Success and Form Reset

After successful registration:

- A success message is displayed.
- The registered team is added to the registration list.
- The total registered teams count is updated.
- The registration form is reset.

## 5. Sample Test Data

| Field | Sample Value |
|---|---|
| Team Name | Thunderbolts |
| Sport Category | Cricket |
| Captain Name | Rahul |
| Contact Number | 9876543210 |
| Number of Players | 11 |
| Tournament ID | T101 |

Expected success message:

`Team Thunderbolts registered successfully for tournament T101.`

## 6. Test Cases and Results

The following test cases were executed to verify the registration functionality.

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC01 | Register a valid Cricket team with 11 players | Registration successful | PASS |
| TC02 | Submit the form without entering Team Name | Mandatory field validation message | PASS |
| TC03 | Enter an invalid contact number with fewer than 10 digits | Contact number validation error | PASS |
| TC04 | Register a Cricket team with fewer than 11 players | Minimum 11 players required message | PASS |
| TC05 | Select Football sport with Cricket tournament T101 | Sport category mismatch error | PASS |
| TC06 | Register the same team again for tournament T101 | Duplicate registration rejected | PASS |
| TC07 | Register a valid Basketball team with 5 players for T103 | Registration successful | PASS |

**Test Summary:**

- Total Test Cases: 7
- Passed: 7
- Failed: 0

## 7. Execution Procedure

1. Open the project folder in Visual Studio Code.
2. Navigate to the `Sprint-02` folder.
3. Open `activity-05-interactive-team-registration.html` in a web browser.
4. Enter the required team details.
5. Select the appropriate sport category and tournament.
6. Click the Register Team button.
7. Observe the registration success or validation message.
8. Verify the registered team details and total team count.

## 8. Outcome

The Interactive Team Registration Form was successfully developed and tested.

The activity demonstrates JavaScript event handling, form validation, DOM manipulation, array methods, and event propagation concepts.

All seven test cases were executed successfully, confirming that the registration form performs the expected operations.