# Activity 1 – Dynamic Tournament Information Display Using ES6+

## 1. Objective

To develop a JavaScript program that maintains and displays multiple tournament records using modern JavaScript ES6+ features.

## 2. Concepts Covered

The following ES6+ concepts are implemented:

1. **Arrow Functions:** Used to retrieve tournament records and perform reusable operations.
2. **Template Literals:** Used to display tournament information in a formatted manner.
3. **Object Destructuring:** Used to extract specific properties from tournament objects.
4. **Spread Operator:** Used to create updated tournament objects by combining existing and additional information.
5. **Rest Parameters:** Used to accept and display multiple tournament names.
6. **Default Parameters:** Used to assign default values when creating a new tournament.
7. **Enhanced Object Literals:** Used to create tournament objects with property shorthand notation.
8. **Array Methods:** The `find()` method is used to retrieve tournament information based on its ID.
9. **Array Iteration:** The `forEach()` method is used to display all tournament records.

## 3. Tournament Information

The program maintains the following sample tournament records:

| Tournament ID | Tournament Name | Sport |
|---|---|---|
| T101 | Inter College Cricket Championship | Cricket |
| T102 | University Football League | Football |
| T103 | State Level Basketball Tournament | Basketball |
| T104 | Inter College Volleyball Tournament | Volleyball |
| T105 | District Level Cricket Tournament | Cricket |

Each tournament record contains its ID, name, sport category, venue, registration fee, start date, and maximum team capacity.

## 4. Functionalities Implemented

- Display all registered tournament records.
- Retrieve tournament information using a tournament ID.
- Display a message containing the searched ID when a tournament is not found.
- Display a summary of tournament information.
- Update tournament details using the spread operator.
- Display multiple tournament names using rest parameters.
- Create new tournament records using default parameters.
- Generate tournament objects using enhanced object literals.

## 5. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all tournament records | All five tournament records are displayed. | PASS |
| TC02 | Retrieve tournament using valid ID T103 | Basketball tournament details are displayed. | PASS |
| TC03 | Retrieve tournament using invalid ID T999 | Tournament ID T999 and NOT FOUND status are displayed. | PASS |
| TC04 | Display tournament summary | Selected tournament summary is displayed. | PASS |
| TC05 | Update tournament venue and registration fee | Updated tournament information is displayed. | PASS |
| TC06 | Display tournament names using rest parameters | All supplied tournament names are displayed. | PASS |
| TC07 | Create a tournament using default parameters | Default values are assigned to optional properties. | PASS |
| TC08 | Generate a tournament using enhanced object literals | New tournament information is displayed. | PASS |

## 6. Execution Command

Run the following command from the repository root directory:

```bash
node Sprint-02/activity-01-dynamic-tournament-information-display.js
```

## 7. Conclusion

The activity successfully demonstrates the use of modern JavaScript ES6+ features for maintaining, retrieving, updating, and displaying tournament information. The implementation provides a foundation for developing dynamic tournament management functionalities in the subsequent activities.