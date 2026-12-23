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
├── app.js
├── package.json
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