# GitHub Profile Analyzer API

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub REST API

## Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd github-profile-analyzer
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=github_analyzer
```

### 4. Create Database

```sql
CREATE DATABASE github_analyzer;
```

Import the provided SQL file:

```bash
mysql -u root -p github_analyzer < github_analyzer.sql
```

### 5. Run Application

```bash
npm run dev
```

Server will start at:

```text
http://localhost:5000
```

## API Endpoints

### Analyze GitHub Profile

```http
POST /api/github/analyze/:username
```

Example:

```http
POST /api/github/analyze/octocat
```

### Get All Profiles

```http
GET /api/github/profiles
```

### Get Single Profile

```http
GET /api/github/profiles/:username
```

Example:

```http
GET /api/github/profiles/octocat
```
