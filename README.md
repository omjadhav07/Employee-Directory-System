# Employee Directory

## Description

Employee CRUD application using React, Node.js, Express and MongoDB.

## Features

- View Employees
- Add Employee
- Update Employee
- Delete Employee
- Search Employee
- Filter by Department

## Backend

```bash
node index.js
```

## Frontend

```bash
npm run dev
```

---

## Technologies

- React
- Express
- MongoDB
- Mongoose


## API Routes

### GET All

```http
GET /employees
```

Response

```json
[
  {
    "_id":"123",
    "name":"Om"
  }
]
```

---

### GET by ID

```http
GET /employees/:id
```

---

### POST

```http
POST /employees
```

Body

```json
{
"name":"Om",
"role":"Developer",
"department":"IT"
}
```

---

### PUT

```http
PUT /employees/:id
```

---

### PATCH

```http
PATCH /employees/:id
```

---

### DELETE

```http
DELETE /employees/:id
```

