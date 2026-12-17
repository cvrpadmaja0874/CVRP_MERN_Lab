# Activity 4 – Dynamic Tournament Dashboard Using DOM Manipulation

## 1. Objective

To develop a dynamic tournament management dashboard using JavaScript DOM manipulation techniques. The dashboard displays tournament information dynamically and supports adding, modifying, and removing tournament records.

## 2. Technologies and Concepts Covered

The following JavaScript DOM methods and properties are implemented:

1. **getElementById():** Used to select HTML elements using their unique IDs.
2. **querySelector():** Used to select individual HTML elements.
3. **querySelectorAll():** Used to select multiple elements matching a CSS selector.
4. **innerHTML:** Used to dynamically update the HTML content of the dashboard.
5. **textContent:** Used to update tournament information and messages.
6. **createElement():** Used to create tournament cards dynamically.
7. **appendChild():** Used to add dynamically created tournament cards to the dashboard.
8. **remove():** Used to remove HTML elements where required.
9. **setAttribute():** Used to assign tournament IDs as HTML attributes.
10. **getAttribute():** Used to retrieve tournament IDs from dashboard cards.
11. **classList:** Used to add CSS classes for highlighting registration status.
12. **style:** Used to apply dynamic styling to messages and dashboard elements.
13. **addEventListener():** Used to handle user interactions and form submission.
14. **Event Delegation:** Used to handle Modify and Remove button clicks through a common event listener on the tournament container.

## 3. Functionalities Implemented

- Display tournament information using dynamically generated cards.
- Display the total number of available tournaments.
- Highlight tournaments accepting registrations in green.
- Highlight tournaments with closed registrations in red.
- Display an empty-state message when no tournament records are available.
- Add new tournament records through an HTML form.
- Prevent duplicate tournament IDs.
- Modify existing tournament venue and registration fee.
- Remove selected tournament records.
- Refresh the dashboard automatically after adding, modifying, or removing tournament records.
- Reset the form after successful tournament addition.

## 4. Tournament Information

The dashboard initially displays the following five tournament records:

| Tournament ID | Tournament Name | Sport Category | Registration Fee |
|---|---|---|---:|
| T101 | Inter College Cricket Championship | Cricket | Rs. 2000 |
| T102 | University Football League | Football | Rs. 1500 |
| T103 | State Level Basketball Tournament | Basketball | Rs. 1800 |
| T104 | Inter College Volleyball Tournament | Volleyball | Rs. 1200 |
| T105 | District Level Cricket Tournament | Cricket | Rs. 2500 |

## 5. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all tournaments | Five tournament cards are displayed. | PASS |
| TC02 | Display tournament count | Count displays 5. | PASS |
| TC03 | Highlight open registrations | Open tournaments are highlighted in green. | PASS |
| TC04 | Highlight closed registrations | Closed tournaments are highlighted in red. | PASS |
| TC05 | Add a new tournament T106 | New tournament card is displayed and count becomes 6. | PASS |
| TC06 | Add duplicate tournament ID T106 | Duplicate tournament ID error message is displayed. | PASS |
| TC07 | Modify tournament T101 | Updated venue and registration fee are displayed. | PENDING |
| TC08 | Remove tournament T105 | Tournament is removed and count becomes 5. | PENDING |
| TC09 | Remove all tournaments | Empty-state message is displayed. | PENDING |
| TC10 | Add a tournament after empty state | New tournament card is displayed and count becomes 1. | PENDING |

## 6. Execution Procedure

This activity uses HTML and JavaScript DOM manipulation and must be executed in a web browser.

1. Save the HTML and JavaScript files inside the `Sprint-02` folder.
2. Open the following HTML file in a web browser:

   `activity-04-dynamic-tournament-dashboard.html`

3. View the initial tournament dashboard.
4. Use the Add Tournament form to add new tournament records.
5. Use the Modify button to update tournament information.
6. Use the Remove button to delete tournament records.
7. Verify the tournament count and empty-state message after performing operations.

## 7. Files Used

- `activity-04-dynamic-tournament-dashboard.html`
- `activity-04-dynamic-tournament-dashboard.js`

## 8. Conclusion

The activity demonstrates the use of JavaScript DOM manipulation and event handling to develop an interactive tournament dashboard. It supports dynamic display, addition, modification, and removal of tournament records. The implementation provides the foundation for interactive forms, player management, and the integrated tournament management dashboard in subsequent activities.