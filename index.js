const myLibrary = [];


function Book(id, name, author, year, read) {
    this.id = id;
    this.name = name;
    this.author = author;
    this.year = year;
    this.read = read;

    this.toggle = function () {
        this.read == true ? this.read = false : this.read = true;
    }
}

function addBookToLibrary(id, name, author, year, read) {
    let book = new Book(id, name, author, year, read);
    myLibrary.push(book);
}

function updateBooks() {
    document.querySelector("tbody").innerHTML = "";

    myLibrary.map(x => {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        const nameCell = document.createElement("td");
        nameCell.addEventListener("click", clicked);
        const authorCell = document.createElement("td");
        const yearCell = document.createElement("td");
        const readCell = document.createElement("td");
        readCell.addEventListener("click", toggleRead);

        idCell.innerText = x.id;
        nameCell.innerText = x.name;
        authorCell.innerText = x.author;
        yearCell.innerText = x.year;
        x.read ? readCell.innerText = "read" : readCell.innerText = "not read";

        document.querySelector("tbody").appendChild(row);
        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(authorCell);
        row.appendChild(yearCell);
        row.appendChild(readCell);
    });
}

//Gets the event that triggered the function and removes the corresponding node
function clicked() {
    const rem = event.target.parentElement;
    rem.remove();

    //remove the book from the array myLibrary
    const val = parseInt(event.target.parentElement.cells[0].innerText);

    //Finds the index position within the array
    let index;
    myLibrary.reduce((accumulator, x, i, array) => {
        if (x.id == val) {
            index = i;
        }
    }, [0]);

    if (index > -1) { // only splice array when item is found
        myLibrary.splice(index, 1); // 2nd parameter means remove one item only
    }
}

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


function toggleRead() {
    const val = event.target.innerText;
    const id = parseInt(event.target.parentElement.cells[0].innerText);
    let res;
    myLibrary.reduce((accumulator, x, i, array) => {
        if (x.id == id) {
            res = i;
        }
    }, [0]);

    myLibrary[res].toggle();
    //myLibrary[res].read == true ? myLibrary[res].read = false : myLibrary[res].read = true;

    if (val == "read") {
        event.target.innerText = "not read";
    }
    else {
        event.target.innerText = "read";
    }
}

addBookToLibrary(0, "Test book", "Test author", 2020, true);
addBookToLibrary(1, "Hobbits", "J.R.R Tolkien", 2023, true);
addBookToLibrary(2, "1984", "George Orwell", 1949, false);
addBookToLibrary(3, "Dune", "Frank Herbert", 1965, true);
addBookToLibrary(4, "The Catcher in the Rye", "J.D. Salinger", 1951, false);
addBookToLibrary(5, "The Pragmatic Programmer", "Andrew Hunt", 1999, false);

updateBooks();