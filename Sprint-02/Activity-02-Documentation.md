# Activity 2 – Tournament Search and Filtering Using Array Methods

## 1. Objective

To implement tournament searching, filtering, sorting, data validation, and revenue calculation using JavaScript array methods.

## 2. Concepts Covered

The following JavaScript array methods are implemented:

1. **forEach():** Used to iterate through and display all tournament records.
2. **map():** Used to extract tournament names from tournament objects.
3. **filter():** Used to filter tournaments based on sport category, registration fee range, and available team slots.
4. **find():** Used to retrieve a tournament using its unique tournament ID.
5. **findIndex():** Used to identify the array position of a tournament.
6. **reduce():** Used to calculate the total registration revenue from all tournaments.
7. **some():** Used to check whether at least one tournament is accepting registrations.
8. **every():** Used to validate whether all tournament records contain valid information.
9. **sort():** Used to arrange tournaments in ascending order of registration fee.

## 3. Tournament Information

The program maintains the following five tournament records:

| Tournament ID | Tournament Name | Sport Category | Registration Fee |
|---|---|---|---:|
| T101 | Inter College Cricket Championship | Cricket | Rs. 2000 |
| T102 | University Football League | Football | Rs. 1500 |
| T103 | State Level Basketball Tournament | Basketball | Rs. 1800 |
| T104 | Inter College Volleyball Tournament | Volleyball | Rs. 1200 |
| T105 | District Level Cricket Tournament | Cricket | Rs. 2500 |

Each tournament record also maintains maximum team capacity, registered teams, and registration status.

## 4. Functionalities Implemented

- Display all tournament records using `forEach()`.
- Extract tournament names using `map()`.
- Filter tournaments by sport category using `filter()`.
- Filter tournaments within a specified registration fee range.
- Identify tournaments having available registration slots.
- Retrieve tournament information using `find()`.
- Identify tournament positions using `findIndex()`.
- Calculate total registration revenue using `reduce()`.
- Check registration availability using `some()`.
- Validate tournament records using `every()`.
- Sort tournaments by registration fee using `sort()`.

The sorting operation uses the spread operator to create a copy of the tournament array, preserving the original array order.

## 5. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all tournament records | All five tournaments are displayed. | PASS |
| TC02 | Extract tournament names using `map()` | All five tournament names are displayed. | PASS |
| TC03 | Filter tournaments by Cricket | T101 and T105 are displayed. | PASS |
| TC04 | Filter tournaments with fees between Rs. 1500 and Rs. 2000 | T101, T102 and T103 are displayed. | PASS |
| TC05 | Filter tournaments with available registration slots | T101, T103 and T104 are displayed. | PASS |
| TC06 | Search using valid tournament ID T103 | Basketball tournament details are displayed. | PASS |
| TC07 | Search using invalid tournament ID T999 | Tournament ID T999 – NOT FOUND is displayed. | PASS |
| TC08 | Find the position of tournament T104 | Array position 3 is displayed. | PASS |
| TC09 | Calculate total registration revenue | Rs. 101500 is displayed. | PASS |
| TC10 | Check whether any tournament accepts registration | YES is displayed. | PASS |
| TC11 | Validate all tournament records | YES is displayed. | PASS |
| TC12 | Sort tournaments by registration fee | T104, T102, T103, T101 and T105 are displayed in ascending fee order. | PASS |

## 6. Execution Command

Run the following command from the repository root directory:

```bash
node Sprint-02/activity-02-tournament-search-and-filtering.js
```

## 7. Conclusion

The activity successfully demonstrates the use of JavaScript array methods for searching, filtering, sorting, validating, and processing tournament records. These operations provide the required foundation for dynamic tournament management and dashboard development in the subsequent activities.