# Activity 3 – Team and Player Data Transformation

## 1. Objective

To develop a JavaScript program for maintaining team and player information and performing data retrieval, extraction, updating, filtering, combining, and summarization using ES6+ features and array methods.

## 2. Concepts Covered

The following JavaScript concepts are implemented:

1. **Object Destructuring:** Used to extract team and player properties.
2. **Spread Operator:** Used to create updated team and player records without modifying the original data.
3. **Rest Parameters:** Used to accept multiple player groups for combining player records.
4. **Arrow Functions:** Used to implement reusable functions.
5. **Template Literals:** Used to display formatted team and player information.
6. **find():** Used to retrieve a team using its unique team ID.
7. **map():** Used to extract player names and jersey numbers.
8. **filter():** Used to filter players based on sport category.
9. **reduce():** Used to generate team summaries and calculate the total player count.
10. **some():** Used to check whether a player exists during the update operation.

## 3. Team and Player Information

The program maintains three sample teams:

| Team ID | Team Name | Sport Category | Number of Players |
|---|---|---|---:|
| TM101 | Falcons | Cricket | 3 |
| TM102 | Thunderbolts | Cricket | 3 |
| TM103 | Warriors | Football | 3 |

Each team contains player details such as player ID, player name, age, jersey number, and playing position.

## 4. Functionalities Implemented

- Display all registered teams and their players.
- Retrieve team information using team ID.
- Extract player names using `map()`.
- Extract player names and jersey numbers.
- Update player information using the spread operator.
- Filter players based on sport category.
- Combine player records from multiple teams using rest parameters.
- Generate individual team player summaries.
- Calculate the total number of registered players.

## 5. Test Cases and Results

| Test Case | Description | Expected Result | Status |
|---|---|---|---|
| TC01 | Display all registered teams | All three teams and their player details are displayed. | PASS |
| TC02 | Retrieve team using TM102 | Thunderbolts team details are displayed. | PASS |
| TC03 | Search using invalid team ID TM999 | Team ID TM999 – NOT FOUND is displayed. | PASS |
| TC04 | Extract player names using `map()` | Falcons player names are displayed. | PASS |
| TC05 | Extract player names and jersey numbers | Thunderbolts player details are displayed. | PASS |
| TC06 | Update player P101 information | Player name updated to Rahul Kumar and jersey number to 25 in the returned team record. | PASS |
| TC07 | Filter players by Cricket | Six players from the two Cricket teams are displayed. | PASS |
| TC08 | Combine players from two teams | Six combined player records are displayed. | PASS |
| TC09 | Generate team player summaries | Three players are displayed for each team. | PASS |
| TC10 | Calculate total player count | Total registered players: 9. | PASS |

## 6. Execution Command

Run the following command from the repository root directory:

```bash
node Sprint-02/activity-03-team-and-player-data-transformation.js
```

## 7. Conclusion

The activity successfully demonstrates JavaScript ES6+ features and array methods for managing and transforming team and player records. The implementation provides a foundation for dynamic player management and team-related operations in subsequent activities.