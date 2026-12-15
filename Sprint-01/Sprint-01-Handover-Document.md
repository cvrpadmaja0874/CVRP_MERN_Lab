# SPRINT 1 – HANDOVER DOCUMENT

## Smart Sports Tournament Management System

**Project:** CVRP MERN Lab  
**Sprint:** 01  
**Sprint Title:** Web Application Development and JavaScript Essentials  
**Application:** Smart Sports Tournament Management System  
**Repository:** https://github.com/cvrpadmaja0874/CVRP_MERN_Lab

---

## 1. Sprint Overview

Sprint 1 focused on revising web application development fundamentals, understanding the MERN stack architecture, and strengthening JavaScript programming concepts.

As part of this sprint, students developed the initial version of the Smart Sports Tournament Management System using JavaScript.

The application maintains tournament, team, and player information locally using JavaScript variables, objects, arrays, and functions.

The seven activities were progressively developed to introduce individual functionalities and finally integrate them into a single application module.

## 2. Learning Objectives

The following learning objectives were addressed during Sprint 1:

1. Explain web application architecture and client-server communication.
2. Identify the responsibilities of MongoDB, Express.js, React.js, and Node.js.
3. Apply JavaScript variables, data types, and operators.
4. Develop JavaScript functions for application-specific operations.
5. Represent real-world entities using JavaScript objects.
6. Manage multiple records using arrays and arrays of objects.
7. Implement basic business logic for sports tournament management.

## 3. Topics Covered

### A. Web Application Development

- Introduction to web application development.
- Static websites and dynamic web applications.
- Frontend and backend development.
- Client-server architecture.
- HTTP request-response cycle.
- Introduction to full-stack development.

### B. Introduction to MERN Stack

- Overview of MERN stack architecture.
- MongoDB and its role in database management.
- Express.js and its role in backend development.
- React.js and its role in frontend development.
- Node.js and its role in server-side execution.
- Interaction among MERN components.

### C. JavaScript Fundamentals

- Variables: `var`, `let`, and `const`.
- JavaScript data types.
- Operators and expressions.
- Conditional statements and loops.
- Functions, parameters, and return values.
- Function scope, block scope, and global scope.
- JavaScript objects and properties.
- Arrays and arrays of objects.

## 4. Activities Completed

### Activity 01 – Tournament Information Management

**File:** `activity-01-tournament-information-management.js`

**Documentation:** `Activity-01-Documentation.md`

Functionalities implemented:

- Maintain tournament information.
- Store tournament ID, name, sport, venue, date, and registration fee.
- Maintain maximum team capacity.
- Display tournament details.
- Calculate total registration fees.
- Check team registration limits.

**Concepts:** Variables, constants, data types, arithmetic operators, relational operators, and conditional statements.

### Activity 02 – Team Registration Eligibility Management

**File:** `activity-02-team-registration-eligibility.js`

**Documentation:** `Activity-02-Documentation.md`

Functionalities implemented:

- Accept team details.
- Verify sport compatibility.
- Check minimum player requirements.
- Check available registration slots.
- Determine team registration eligibility.
- Display registration status and rejection reasons.

**Concepts:** Variables, relational and logical operators, conditional statements, nested if-else, and switch statements.

### Activity 03 – Tournament Registration Fee Calculator

**File:** `activity-03-tournament-registration-fee-calculator.js`

**Documentation:** `Activity-03-Documentation.md`

Functionalities implemented:

- Accept tournament name and registration fee.
- Accept the number of participating teams.
- Calculate the total registration amount.
- Apply a discount based on the specified team-count condition.
- Calculate the final payable amount.
- Generate a fee summary.

**Concepts:** Function declarations, function expressions, parameters, return values, arithmetic operations, conditional statements, and scope.

### Activity 04 – Player Profile Management

**File:** `activity-04-player-profile-management.js`

**Documentation:** `Activity-04-Documentation.md`

Functionalities implemented:

- Create player profiles.
- Maintain player identification and personal details.
- Store sport, position, jersey number, and team information.
- Display player profiles.
- Update player details.
- Manage nested team information.

**Concepts:** JavaScript objects, properties, methods, nested objects, `this`, and object property updates.

### Activity 05 – Team and Player Information Management

**File:** `activity-05-team-and-player-information-management.js`

**Documentation:** `Activity-05-Documentation.md`

Functionalities implemented:

- Maintain multiple team records.
- Associate players with their respective teams.
- Display all registered teams.
- Retrieve players belonging to a selected team.
- Search teams based on sport category.
- Display total team and player counts.

**Concepts:** Arrays, arrays of objects, object properties, iteration, functions, `find()`, and `filter()`.

### Activity 06 – Tournament Participation and Status Management

**File:** `activity-06-tournament-participation-and-status-management.js`

**Documentation:** `Activity-06-Documentation.md`

Functionalities implemented:

- Maintain multiple tournaments.
- Display available tournaments.
- Maintain registered team details.
- Register teams for selected tournaments.
- Update registered team counts.
- Calculate available slots.
- Prevent registration after reaching maximum capacity.
- Display tournament registration status.

**Concepts:** Objects, arrays, functions, conditional statements, arithmetic operators, logical operators, and array methods.

### Activity 07 – Integrated Sports Tournament Management Module

**File:** `activity-07-integrated-sports-tournament-management.js`

**Documentation:** `Activity-07-Documentation.md`

Functionalities integrated:

- Tournament information management.
- Team registration and eligibility verification.
- Player information management.
- Registration fee calculation.
- Tournament search by sport.
- Player jersey number updates.
- Tournament participation tracking.
- Available slot calculation.
- Overall tournament participation summary.

**Concepts:** Variables, data types, operators, conditional statements, functions, objects, arrays, iteration, and array methods.

**Integrated Test Cases:** TC01–TC10.

## 5. Sprint 1 File Structure

The following structure represents the Sprint 1 deliverables.

```text
CVRP_MERN_Lab/
│
├── README.md
│
└── Sprint-01/
    │
    ├── activity-01-tournament-information-management.js
    ├── Activity-01-Documentation.md
    │
    ├── activity-02-team-registration-eligibility.js
    ├── Activity-02-Documentation.md
    │
    ├── activity-03-tournament-registration-fee-calculator.js
    ├── Activity-03-Documentation.md
    │
    ├── activity-04-player-profile-management.js
    ├── Activity-04-Documentation.md
    │
    ├── activity-05-team-and-player-information-management.js
    ├── Activity-05-Documentation.md
    │
    ├── activity-06-tournament-participation-and-status-management.js
    ├── Activity-06-Documentation.md
    │
    ├── activity-07-integrated-sports-tournament-management.js
    ├── Activity-07-Documentation.md
    │
    └── Sprint-01-Handover-Document.md
```

## 6. Testing and Verification Summary

All seven activities were developed and tested using Node.js.

The following table summarizes the verification status.

| Activity | Verification Summary |
|---|---|
| Activity 01 | Tournament details, fee calculation, and team limit validation tested. |
| Activity 02 | Eligible and ineligible team registration scenarios tested. |
| Activity 03 | Fee calculation, discount conditions, and boundary cases tested. |
| Activity 04 | Player creation, display, and profile updates tested. |
| Activity 05 | Team listing, player retrieval, sport search, and summary tested. |
| Activity 06 | Team registration, capacity validation, and status tracking tested. |
| Activity 07 | Integrated test cases TC01–TC10 passed. |

**Integrated Activity 7 Result:** 10 out of 10 test cases passed.

Execution screenshots should be maintained as supporting evidence for the laboratory submission.

## 7. Tools and Development Environment

| Tool | Purpose |
|---|---|
| Visual Studio Code | Source code development |
| Node.js | JavaScript execution |
| Git | Version control |
| GitHub | Source code repository |
| Git Bash / VS Code Terminal | Command execution |

The JavaScript programs were executed using Node.js from the repository root directory.

Example:

```bash
node Sprint-01/activity-07-integrated-sports-tournament-management.js
```

## 8. GitHub Repository and Version Control

**GitHub Repository:**

https://github.com/cvrpadmaja0874/CVRP_MERN_Lab

The project is maintained in the `main` branch.

The initial project README and Sprint 1 activity files have been prepared and committed during development.

Confirmed GitHub milestones:

- Initial project README committed and pushed.
- Activity 01 and Activity 02 files committed and pushed.
- Activity 07 JavaScript program and documentation committed and pushed.

The GitHub history should be checked to verify the individual push status of Activities 03–06.

## 9. MERN Architecture – Understanding from Sprint 1

The Smart Sports Tournament Management System is planned as a MERN stack application.

The four technologies have the following responsibilities:

| Technology | Responsibility | Application Usage |
|---|---|---|
| MongoDB | Database | Stores tournament, team, player, and match information. |
| Express.js | Backend framework | Handles HTTP requests and provides REST APIs. |
| React.js | Frontend library | Develops the interactive user interface. |
| Node.js | JavaScript runtime | Executes server-side JavaScript code. |

### Planned Application Flow

1. Users interact with the application through the React frontend.
2. React sends requests to the Express.js backend.
3. Express.js processes requests and communicates with MongoDB.
4. MongoDB stores or retrieves the required information.
5. Express.js sends the response to React.
6. React updates the user interface based on the response.

In Sprint 1, the application logic was implemented using local JavaScript data. In subsequent sprints, these operations will progressively move towards a database-driven web application.

## 10. Pending and Future Enhancements

The following enhancements are planned for subsequent sprints:

- Use modern JavaScript ES6+ features.
- Implement dynamic HTML content using DOM manipulation.
- Handle user interactions using JavaScript events.
- Introduce asynchronous JavaScript programming.
- Process JSON data and HTTP requests.
- Establish a MongoDB database.
- Connect JavaScript applications to MongoDB.
- Develop backend services using Node.js and Express.js.
- Build the frontend using React.js.
- Integrate the complete MERN application.

## 11. Next Sprint – Sprint 2

**Sprint Title:** JavaScript ES6+, DOM Manipulation and Event Handling

Sprint 2 will extend the existing Smart Sports Tournament Management System using modern JavaScript features and browser-based interactions.

### Major Topics

1. ES6+ JavaScript features:
   - Arrow functions.
   - Template literals.
   - Array and object destructuring.
   - Spread operator.
   - Rest parameters.
   - Default parameters.
   - Enhanced object literals.

2. Advanced JavaScript array methods:
   - `forEach()`
   - `map()`
   - `filter()`
   - `find()`
   - `findIndex()`
   - `reduce()`
   - `some()`
   - `every()`
   - `sort()`

3. DOM manipulation:
   - DOM tree structure.
   - Selecting HTML elements.
   - Modifying HTML content and attributes.
   - Creating and removing HTML elements.
   - Dynamic HTML generation.
   - Manipulating CSS classes and styles.

4. JavaScript event handling:
   - Mouse events.
   - Keyboard events.
   - Form events.
   - Event listeners.
   - Event object.
   - Event bubbling and event delegation.
   - Form validation.

### Planned Development Direction

The application will be extended from console-based JavaScript programs into an interactive web application.

Students will dynamically display tournament details, manage teams, search for players, and interact with application elements through HTML, CSS, and JavaScript.

The detailed Activity 1–7 implementation will follow the Sprint 2 syllabus.