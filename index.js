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
    document.querySelector("tbody").innerHTML = "";
    const row = document.createElement("tr");

    const idCell = document.createElement("th");
    const nameCell = document.createElement("th");
    const authorCell = document.createElement("th");
    const yearCell = document.createElement("th");

    idCell.innerText = "ID";
    nameCell.innerText = "Name";
    authorCell.innerText = "Author";
    yearCell.innerText = "Year Written";

    document.querySelector("tbody").appendChild(row);
    row.appendChild(idCell);
    row.appendChild(nameCell);
    row.appendChild(authorCell);
    row.appendChild(yearCell);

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

function getData(e) {
    e.preventDefault();

    let one = document.querySelectorAll('input[name="id"]')[0].value;
    let two = document.querySelectorAll('input[name="name"]')[0].value;
    let three = document.querySelectorAll('input[name="author"]')[0].value;
    let four = document.querySelectorAll('input[name="year"]')[0].value;

    addBookToLibrary(one, two, three, four);
    updateBooks();

    document.querySelector('input[name="id"]').value = "";
    document.querySelector('input[name="name"]').value = "";
    document.querySelector('input[name="author"]').value = "";
    document.querySelector('input[name="year"]').value = "";



}