const express = require("express");

const app = express();

app.use(express.json());

let books = [
  {
    id: 1,
    title: "Java Basics",
    author: "James"
  },
  {
    id: 2,
    title: "Python",
    author: "Guido"
  }
];

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST a new book
app.post("/books", (req, res) => {
  const newBook = req.body;
  books.push(newBook);
  res.status(201).json({
    message: "Book Added",
    book: newBook
  });
});

// PUT update a book
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = books.findIndex(book => book.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  books[index] = req.body;

  res.json({
    message: "Book Updated",
    book: books[index]
  });
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);

  books = books.filter(book => book.id !== id);

  res.json({
    message: "Book Deleted"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});