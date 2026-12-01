const express = require("express");
const app = express();

app.use(express.json());

const books = [
  { id: 1, title: "Web dev", author: "Mo Q", year: 1999, available: true },
  { id: 2, title: "Computer Networks", author: "Ahmed K", year: 2010, available: true }, 
  { id: 3, title: "OS", author: "Ali D", year: 2007, available: true }
  ]; 

 let nextid = 4;

app.get("/books", function (req, res) {
  res.json(books); });

app.get("/books/:id", function (req, res) {
  const id = Number(req.params.id);
  let foundBook = null;

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      foundBook = books[i];
    }
  }

  if (foundBook === null) {
    return res.status(404).json({ message: "Book not found" });
  }

  res.json(foundBook);
});

app.post("/books", function (req, res) {
  if (!req.body || !req.body.title || !req.body.author) {
    return res.status(400).json({ message: "title and author are required" });
  }
  const newBook = {
    id: nextid,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
    available: true
  };
  nextid = nextid + 1;
  books.push(newBook);

  res.status(201).json(newBook);
});

app.delete("/books/:id", function (req, res) {
  const id = Number(req.params.id);
  let tempId = -1;

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      tempId = i;
    }
  }
  if (tempId === -1) {
    return res.status(404).json({ message: "Book not found" });
  }
  books.splice(tempId, 1);

  res.json({ message: "Book deleted" });
});

app.listen(5000, function () {
  console.log("Server on port 5000");
});