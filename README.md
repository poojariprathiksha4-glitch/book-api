
# 📚 Book Management REST API

A simple REST API built using **Node.js** and **Express.js** to perform CRUD (Create, Read, Update, Delete) operations on a list of books. The data is stored in memory (no database).

## 🚀 Features

- View all books
- Add a new book
- Update an existing book
- Delete a book
- JSON request and response handling
- RESTful API endpoints

## 🛠️ Technologies Used

- Node.js
- Express.js
- JavaScript
- Thunder Client / Postman
- VS Code

## 📂 Project Structure

```
book-api/
│── server.js
│── package.json
│── package-lock.json
│── README.md
└── node_modules/
```

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://github.com/poojariprathiksha4-glitch/book-api.git
```

2. Navigate to the project folder:

```bash
cd book-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

The server will run at:

```
http://localhost:3000
```

## 📌 API Endpoints

### 1. Get All Books

- **Method:** GET
- **Endpoint:**

```
/books
```

### 2. Add a Book

- **Method:** POST
- **Endpoint:**

```
/books
```

**Sample Request Body**

```json
{
  "id": 3,
  "title": "Node.js",
  "author": "Ryan Dahl"
}
```

### 3. Update a Book

- **Method:** PUT
- **Endpoint:**

```
/books/:id
```

**Sample Request Body**

```json
{
  "id": 3,
  "title": "Express.js",
  "author": "Ryan Dahl"
}
```

### 4. Delete a Book

- **Method:** DELETE
- **Endpoint:**

```
/books/:id
```

## 🧪 Testing

The API was tested using **Thunder Client** (VS Code extension).

## 📖 Key Concepts

- REST API
- CRUD Operations
- Express Routing
- HTTP Methods
- JSON Handling
- Middleware

## 👩‍💻 Author

**Prathiksha Poojari**

GitHub: https://github.com/poojariprathiksha4-glitch
