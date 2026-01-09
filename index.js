const myLibrary = [];


function Book(id, name, author, year) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.year = year;
}

function addBookToLibrary(id, name, author, year) {
    let book = new Book(id, name, author, year);
    myLibrary.push(book);
}

function updateBooks() {
    myLibrary.map(x => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        const nameCell = document.createElement("td");
        const authorCell = document.createElement("td");
        const yearCell = document.createElement("td");

        idCell.innerText = x.id;
        nameCell.innerText = x.name;
        authorCell.innerText = x.author;
        yearCell.innerText = x.year;

        document.querySelector("tbody").appendChild(row);
        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(authorCell);
        row.appendChild(yearCell);
    });
}

addBookToLibrary(0, "Test book", "Test author", 2020);
addBookToLibrary(1, "Hobbits", "J.R.R Tolkien", 2023);
updateBooks();
