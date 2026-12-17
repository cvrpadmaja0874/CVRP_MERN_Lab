# Activity 7: Integrated Interactive Sports Tournament Management Dashboard

## 1. Aim

To develop an integrated and interactive Sports Tournament Management Dashboard using JavaScript ES6+, DOM Manipulation, and Event Handling. The dashboard combines tournament management, team registration, player management, search, filtering, sorting, and dashboard statistics into a single web application.

## 2. Objectives

- Display tournament information dynamically.
- Search tournaments using tournament names.
- Filter tournaments based on sport category and registration status.
- Sort tournaments based on registration fees.
- Register teams for available tournaments.
- Validate team registration details.
- Add, update, and remove player information.
- Prevent duplicate player IDs and jersey numbers within the same team.
- Display updated dashboard statistics.
- Handle user interactions through DOM events and event delegation.

## 3. Technologies Used

- HTML5
- CSS3
- JavaScript ES6+
- Document Object Model (DOM)
- Browser Event Handling

## 4. Files Created

| File Name | Description |
|---|---|
| `activity-07-integrated-sports-tournament-management-dashboard.html` | Provides the dashboard structure, forms, tables, and styling. |
| `activity-07-integrated-sports-tournament-management-dashboard.js` | Implements tournament management, team registration, player management, and interactive dashboard functionality. |

## 5. Initial Sample Data

### Tournament Details

| Tournament ID | Tournament Name | Sport | Registration Fee |
|---|---|---|---|
| T101 | Inter College Cricket Championship | Cricket | Rs. 2000 |
| T102 | University Football League | Football | Rs. 1500 |
| T103 | State Level Basketball Tournament | Basketball | Rs. 1800 |
| T104 | Inter College Volleyball Tournament | Volleyball | Rs. 1200 |

### Initial Team Details

| Team ID | Team Name | Sport | Tournament |
|---|---|---|---|
| TM101 | Falcons | Cricket | T101 |

### Initial Player Details

Five player records, P101 to P105, are available under team TM101.

## 6. Implementation Details

The integrated dashboard was implemented using the following JavaScript concepts:

### A. JavaScript ES6+ Features

- `let` and `const` declarations.
- Arrow functions.
- Template literals.
- Spread operator.
- Array methods such as `map()`, `filter()`, `find()`, `some()`, and `sort()`.
- Destructuring and dynamic object handling.

### B. DOM Manipulation

- `getElementById()` for accessing HTML elements.
- `createElement()` for creating dynamic elements.
- `appendChild()` for adding elements.
- `innerHTML` and `textContent` for displaying information.
- `classList` for applying CSS classes.

### C. Event Handling

- Form submission events.
- Click events.
- Input and change events.
- Event delegation for dynamically generated elements.
- `preventDefault()` for controlling form submission.
- Confirmation dialogs before deleting player records.

### D. Dashboard Functionalities

1. Dynamic tournament listing.
2. Tournament search.
3. Sport category filtering.
4. Registration status filtering.
5. Registration fee sorting.
6. New tournament addition and management.
7. Team registration with validation.
8. Player addition, updating, and removal.
9. Duplicate player ID and jersey number validation.
10. Dynamic dashboard statistics.

## 7. Integrated Test Cases and Results

All ten integrated test cases were executed successfully.

| Test Case ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC01 | Display all tournaments | All registered tournaments should be displayed. | All four tournaments displayed successfully. | PASS |
| TC02 | Search for Cricket Championship | Matching Cricket tournament should be displayed. | Matching tournament displayed successfully. | PASS |
| TC03 | Filter tournaments by Football | Only Football tournament should be displayed. | Football tournament displayed successfully. | PASS |
| TC04 | Sort tournaments by registration fee in ascending order | Tournaments should be arranged from lowest to highest fee. | Tournaments sorted successfully. | PASS |
| TC05 | Register Thunderbolts team for Cricket | Team should be registered successfully. | Thunderbolts registered successfully. | PASS |
| TC06 | Submit incomplete team registration | Validation message should be displayed. | Incomplete registration rejected successfully. | PASS |
| TC07 | Add Rahul with jersey number 18 | Player should be added successfully. | Rahul added successfully. | PASS |
| TC08 | Add another player with duplicate jersey number 18 to the same team | Duplicate jersey number should be rejected. | Duplicate jersey number rejected successfully. | PASS |
| TC09 | Remove player P105 | Confirmation should be requested and player removed after confirmation. | Player removed successfully after confirmation. | PASS |
| TC10 | Verify dashboard statistics | Tournament, team, and player counts should be updated correctly. | Statistics displayed correctly: 4 tournaments, 2 teams, and 5 players. | PASS |

## 8. Final Dashboard Statistics

After completing the integrated test cases, the dashboard displayed the following statistics:

| Metric | Final Count |
|---|---:|
| Total Tournaments | 4 |
| Registered Teams | 2 |
| Total Players | 5 |

## 9. Result

The Integrated Interactive Sports Tournament Management Dashboard was successfully developed and tested. All ten integrated test cases (TC01–TC10) passed successfully.

The application demonstrates the integration of JavaScript ES6+ concepts, array methods, DOM manipulation, form validation, and event handling in a practical Sports Tournament Management System.