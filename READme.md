# Country API & React Frontend

## Overview

This project is a full-stack application built using FastAPI and React that allows users to browse countries, view country flags, and display country details including capital city and population.

The application follows modern software engineering practices including:

* FastAPI REST API
* React + TypeScript Frontend
* OpenAPI 3.0 / Swagger Documentation
* Layered / Clean Architecture
* Dependency Injection
* Service Layer Pattern
* Unit Testing
* Integration Testing
* GitHub Actions CI/CD

---

# Features

## Backend

### API Endpoints

#### Get All Countries

```http
GET /countries
```

Response

```json
[
  {
    "name": "South Africa",
    "flag": "https://flagcdn.com/za.svg"
  }
]
```

#### Get Country Details

```http
GET /countries/{countryName}
```

Example

```http
GET /countries/South Africa
```

Response

```json
{
  "name": "South Africa",
  "population": 59308690,
  "capital": "Pretoria",
  "flag": "https://flagcdn.com/za.svg"
}
```

### Swagger Documentation

```text
http://localhost:8000/docs
```

---

## Frontend

### Home Screen

Displays:

* Country Flags
* Country Names
* Responsive Grid Layout

### Country Details Screen

Displays:

* Country Name
* Capital City
* Population
* Country Flag

### Navigation

Users can click a country card to navigate to the details page.

---

# Architecture

## Backend

```text
backend/
│
├── app/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── data/
│   └── main.py
│
├── tests/
├── requirements.txt
└── pytest.ini
```

### Layers

#### Controllers

Responsible for:

* HTTP Routing
* Request Handling
* Response Handling

#### Services

Responsible for:

* Business Logic
* Data Processing

#### Models

Responsible for:

* Validation
* API Contracts

#### Data

Responsible for:

* Country Dataset

---

## Frontend

```text
frontend/
│
├── src/
│   ├── api/
│   ├── components/
│   ├── pages/
│   ├── tests/
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── vite.config.ts
└── vitest.config.ts
```

---

# Technology Stack

## Backend

* Python 3.12
* FastAPI
* Pydantic
* Uvicorn
* Pytest

## Frontend

* React
* TypeScript
* Vite
* Axios
* React Router

## Testing

### Backend

* Pytest
* FastAPI TestClient

### Frontend

* Vitest
* React Testing Library
* User Event

---

# Prerequisites

Install:

* Python 3.12+
* Node.js 20+
* Git

Verify:

```bash
python --version
node --version
git --version
```

---

# Running the Backend

Navigate to backend:

```bash
cd backend
```

Create virtual environment:

### Windows

```powershell
python -m venv venv

venv\Scripts\activate
```

### Linux / Mac

```bash
python -m venv venv

source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run:

```bash
uvicorn app.main:app --reload
```

Open Swagger:

```text
http://localhost:8000/docs
```

---

# Running the Frontend

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# Running Backend Tests

Navigate to backend:

```bash
cd backend
```

Run:

```bash
pytest
```

Verbose:

```bash
pytest -v
```

Coverage:

```bash
pytest --cov=app
```

---

# Running Frontend Tests

Navigate to frontend:

```bash
cd frontend
```

Run:

```bash
npm test
```

Watch mode:

```bash
npm run test:watch
```

Coverage:

```bash
npm run coverage
```


The build must pass before code is considered valid.


# Author

Developed as part of a Software Engineering Technical Assessment using FastAPI, React, TypeScript, Testing, and CI/CD best practices.
