# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a Node.js and Express.js backend application that analyzes GitHub user profiles using the GitHub Public API and stores useful insights in a MySQL database.

---

## Features

- Analyze any GitHub profile using username
- Fetch data from GitHub Public API
- Store profile insights in MySQL database
- Retrieve all analyzed profiles
- Retrieve a single analyzed profile
- RESTful API design
- Deployed on Render

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- GitHub REST API
- Render

---

## Live API URL

https://github-profile-analyzer-api-hqa2.onrender.com

---

## GitHub Repository

https://github.com/Swathikala2004/GitHub-Profile-Analyzer-API

---

## API Endpoints

### 1. Analyze GitHub Profile

**POST**

```http
/api/github/analyze/:username
```

Example:

```http
POST /api/github/analyze/octocat
```

Response:

```json
{
  "success": true,
  "message": "Profile analyzed and saved successfully"
}
```

---

### 2. Get All Analyzed Profiles

**GET**

```http
/api/github/profiles
```

Example:

```http
GET /api/github/profiles
```

---

### 3. Get Single Profile

**GET**

```http
/api/github/profiles/:username
```

Example:

```http
GET /api/github/profiles/octocat
```

---

## Database Schema

### Table: github_profiles

| Column | Type |
|----------|----------|
| id | INT AUTO_INCREMENT PRIMARY KEY |
| username | VARCHAR(255) UNIQUE |
| name | VARCHAR(255) |
| bio | TEXT |
| public_repos | INT |
| followers | INT |
| following | INT |
| public_gists | INT |
| profile_url | VARCHAR(500) |
| avatar_url | VARCHAR(500) |
| account_created_at | TIMESTAMP |
| analyzed_at | TIMESTAMP |

---

## Setup Instructions

### Clone Repository

```bash
git clone https://github.com/Swathikala2004/GitHub-Profile-Analyzer-API.git
```

```bash
cd GitHub-Profile-Analyzer-API
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env

PORT=5000

DB_HOST=sql12.freesqldatabase.com
DB_USER=sql12829007
DB_PASSWORD=5kXnGUFcLn
DB_NAME=sql12829007
DB_PORT=3306
```

### Run Application

```bash
npm start
```

Server runs on:

```http
http://localhost:5000
```

---

## Sample Tested User

```text
octocat
```

---

## Author

Swathikala