# Week 2 - API Notes

## HTTP Methods

### GET
- Gets data from the server.
- Does not change anything.

**Example:**
```
GET /users
```

---

### POST
- Creates new data on the server.

**Example:**
```
POST /users
```

---

### PUT
- Replaces all of an existing resource.

**Example:**
```
PUT /users/1
```

---

### PATCH
- Updates only part of an existing resource.

**Example:**
```
PATCH /users/1
```

---

### DELETE
- Removes data from the server.

**Example:**
```
DELETE /users/1
```

---

# Common Status Codes

### 200 OK
The request worked.

### 201 Created
A new resource was created.

### 400 Bad Request
The request is invalid or missing information.

### 401 Unauthorized
You are not logged in or your token is invalid.

### 403 Forbidden
You are logged in, but you do not have permission.

**Difference:**
- **401** = Not authenticated.
- **403** = Authenticated, but not allowed.

### 404 Not Found
The requested resource does not exist.

### 409 Conflict
The request conflicts with existing data (for example, an email already exists).

### 500 Internal Server Error
Something went wrong on the server.

---

# Request Headers

Request headers give the server extra information.

Common headers:

- `Content-Type: application/json` → Tells the server the data is JSON.
- `Accept: application/json` → Requests a JSON response.
- `Authorization: Bearer <token>` → Sends your login token.

---

# Bearer Tokens

A bearer token is a special key that proves you are logged in.

It is sent in the request header like this:

```
Authorization: Bearer <token>
```

If the token is missing or invalid, the server usually returns **401 Unauthorized**.

---

# Why Postman is Useful

Postman helps you test APIs without writing code.

You can:
- Send GET, POST, PUT, PATCH, and DELETE requests.
- View responses and status codes.
- Add headers and bearer tokens.
- Save requests in collections.
- Write simple tests for your API.

---

# Summary

| Method | Purpose |
|--------|---------|
| GET | Get data |
| POST | Create data |
| PUT | Replace data |
| PATCH | Update part of the data |
| DELETE | Delete data |

| Status | Meaning |
|--------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Not logged in |
| 403 | No permission |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Server Error |