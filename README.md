# Personal Portfolio Management System

## Description
A RESTful API built with Node.js and Express.js for managing personal portfolio profiles.

The application supports CRUD operations: Create, Read, Update, and Delete profiles.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman

## Project Structure

```text
portfolio-management/
├── controllers/
│   └── profileController.js
├── models/
│   └── Profile.js
├── routes/
│   └── profileRoutes.js
├── middleware/
│   └── validateProfile.js
├── screenshots/
│   ├── 0111.png
│   ├── 0222.png
│   ├── 0333.png
│   ├── 0444.png
│   ├── 0555.png
│   ├── 0666.png
│   ├── 0777.png
│   ├── 0888.png
│   └── 0999.png
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
node app.js
```

Server runs at: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get profile by ID |
| POST | /api/profiles | Create a profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |

## Validation
- All profile fields are required.
- Email must have a valid format.
- Invalid input returns HTTP 400.
- Missing profiles return HTTP 404.
- Unknown routes return HTTP 404.

## Error Handling
The application uses centralized error-handling middleware.

## Testing
All API endpoints are tested using Postman, including successful requests and error cases.

## Screenshots

This section contains screenshots demonstrating the functionality of the Personal Portfolio Management System API.

### 1. Get All Profiles
![Get All Profiles](screenshots/0111.png)

### 2. Get Profile by ID
![Get Profile by ID](screenshots/0222.png)

### 3. Create a New Profile
![Create Profile](screenshots/0333.png)

### 4. Update Profile
![Update Profile](screenshots/0444.png)

### 5. Delete Profile
![Delete Profile](screenshots/0555.png)

### 6. Invalid Email Validation
![Invalid Email](screenshots/0666.png)

### 7. Missing Required Fields
![Missing Required Fields](screenshots/0777.png)

### 8. Profile Not Found
![Profile Not Found](screenshots/0888.png)

### 9. Unknown Route
![Unknown Route](screenshots/0999.png)