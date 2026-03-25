# Smart Orientation Platform

Decision Support System for academic and professional orientation.

## Requirements

* Node.js (v20+)
* PostgreSQL

## Installation

```bash
git remote add origin https://github.com/Riahisamed/smart-orientation-platform.git
cd smart-orientation-platform
npm install
```

## Database

Create a PostgreSQL database named:

```
orientation_db
```

Then create a `.env` file in the root directory:

```
DATABASE_URL="postgresql://postgres:1234@localhost:5432/orientation_db"
```

## Run the project

```
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

## Test API

### Add student

POST /student

Body (JSON):

```
{
  "name": "Test Student",
  "bacAverage": 14.5,
  "interests": "AI"
}
```

### Get students

GET /student
