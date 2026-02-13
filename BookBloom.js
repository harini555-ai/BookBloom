let books = JSON.parse(localStorage.getItem("books")) || [];

function saveToLocal() {
  localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;
  let description = document.getElementById("description").value;

  if (title === "" || author === "") {
    alert("Please enter title and author!");
    return;
  }

  let book = {
    id: Date.now(),
    title: title,
    author: author,
    description: description,
    completed: false,
  };

  books.push(book);
  saveToLocal();
  displayBooks();

  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("description").value = "";
}

function displayBooks() {
  let bookList = document.getElementById("bookList");
  bookList.innerHTML = "";

  books.forEach((book) => {
    let div = document.createElement("div");
    div.className = "book";

    if (book.completed) {
      div.classList.add("completed");
    }

    div.innerHTML = `
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${book.author}</p>
            <p>${book.description}</p>
            <button onclick="markComplete(${book.id})">Complete</button>
            <button onclick="deleteBook(${book.id})">Delete</button>
        `;

    bookList.appendChild(div);
  });
}

function markComplete(id) {
  books = books.map((book) => {
    if (book.id === id) {
      book.completed = true;
      showPopup();
    }
    return book;
  });

  saveToLocal();
  displayBooks();
}

function deleteBook(id) {
  books = books.filter((book) => book.id !== id);
  saveToLocal();
  displayBooks();
}

function showPopup() {
  document.getElementById("popup").style.display = "block";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

displayBooks();
