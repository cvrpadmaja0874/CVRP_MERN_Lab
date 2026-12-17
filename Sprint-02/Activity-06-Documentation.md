# Sprint 2 – Activity 6: Dynamic Player Management and Event Delegation

## 1. Objective

The objective of this activity is to develop a dynamic player management application using JavaScript DOM manipulation and event delegation.

The application allows users to add, update, and remove player records dynamically. It also validates player information, prevents duplicate jersey numbers within the same team, and maintains the total player count.

## 2. Technologies and Concepts Used

- HTML for designing the player management interface.
- CSS for styling the application.
- JavaScript ES6+ for implementing player management operations.
- DOM Manipulation for dynamically creating and updating table rows.
- Event Handling for responding to user interactions.
- Event Delegation for handling dynamically generated Update and Remove buttons.

### JavaScript Concepts Covered

1. `addEventListener()` for registering event handlers.
2. Event object and `event.target` for identifying the clicked element.
3. Event bubbling and event delegation.
4. `closest()` for identifying the clicked button.
5. `createElement()` and `appendChild()` for dynamically creating table rows.
6. `innerHTML` and `textContent` for updating the DOM.
7. `find()` and `findIndex()` for searching player records.
8. `some()` for checking duplicate player IDs and jersey numbers.
9. `splice()` for removing player records.
10. Spread operator for updating player objects.
11. Arrow functions and template literals.
12. `confirm()` for obtaining user confirmation before removing a player.

## 3. Files Created

| File Name | Description |
|---|---|
| `activity-06-dynamic-player-management.html` | Contains the player management form, table structure, and CSS styling. |
| `activity-06-dynamic-player-management.js` | Implements player addition, updating, removal, validation, and event delegation. |

## 4. Initial Player Information

The application starts with nine player records belonging to three teams.

| Team ID | Team Name | Initial Players |
|---|---|---:|
| TM101 | Falcons | 3 |
| TM102 | Thunderbolts | 3 |
| TM103 | Warriors | 3 |
| **Total** | | **9** |

## 5. Functionalities Implemented

### 5.1 Dynamic Player Display

- Displays player information in an HTML table.
- Shows Player ID, Player Name, Age, Playing Position, Jersey Number, and Team ID.
- Dynamically generates Update and Remove buttons for each player.
- Displays the total number of players.

### 5.2 Add Player

- Accepts new player information through the form.
- Validates mandatory fields.
- Checks for duplicate Player IDs.
- Prevents duplicate jersey numbers within the same team.
- Adds valid player records dynamically to the table.

### 5.3 Update Player

- Retrieves the selected player using Player ID.
- Displays existing player information in the form.
- Allows modification of player details.
- Validates updated information.
- Prevents duplicate jersey numbers during updates.
- Updates the player record and refreshes the table.

### 5.4 Remove Player

- Identifies the selected player using Player ID.
- Displays a confirmation dialog before removal.
- Removes the player only when the user confirms.
- Retains the player record when the user cancels.
- Updates the player table and total player count.

### 5.5 Duplicate Jersey Number Validation

The application checks whether a jersey number is already assigned to another player in the same team.

The same jersey number can be used by players belonging to different teams.

### 5.6 Event Delegation

Event delegation is implemented by attaching a single click event listener to the player table body.

The application identifies whether the clicked button represents an Update or Remove operation using `event.target`, `closest()`, and custom data attributes.

This approach handles dynamically generated buttons without attaching individual event listeners to every button.

## 6. Test Cases and Results

The following test cases were executed to verify the player management application.

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC01 | Display initial player records | Nine players displayed | PASS |
| TC02 | Add a new player P110 | Player added successfully | PASS |
| TC03 | Update player P110 details | Updated information displayed | PASS |
| TC04 | Remove player P110 and confirm | Player removed successfully | PASS |
| TC05 | Cancel player removal | Player retained in the table | PASS |
| TC06 | Enter an existing Player ID | Duplicate Player ID rejected | PASS |
| TC07 | Enter a jersey number already assigned within the same team | Duplicate jersey number rejected | PASS |
| TC08 | Use an existing jersey number in a different team | Registration permitted | PASS |
| TC09 | Verify total player count after adding and removing a player | Total count updated correctly | PASS |
| TC10 | Use Update and Remove buttons generated dynamically | Event delegation handles both operations | PASS |

### Test Summary

- Total Test Cases: 10
- Passed: 10
- Failed: 0

## 7. Execution Procedure

1. Open the project folder in Visual Studio Code.
2. Navigate to the `Sprint-02` folder.
3. Open `activity-06-dynamic-player-management.html` in a web browser.
4. Verify the initial player records and total count.
5. Enter player details and add a new player.
6. Use the Update button to modify player information.
7. Use the Remove button and verify the confirmation dialog.
8. Test both confirmation and cancellation.
9. Verify duplicate Player ID and jersey number validation.
10. Check whether the total player count is updated correctly.

## 8. Outcome

The Dynamic Player Management application was successfully developed and tested.

The activity demonstrates DOM manipulation, JavaScript event handling, event bubbling, event delegation, array methods, object updates, and confirmation dialogs.

All ten test cases passed, confirming the expected functionality of the application.