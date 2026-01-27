const myLibrary = [];

//dev branch
//Book constructor
class Book {
    constructor(id, name, author, year, read) {
        this.id = id;
        this.name = name;
        this.author = author;
        this.year = year;
        this.read = read;
    }


    toggle = function () {
        this.read == true ? this.read = false : this.read = true;
    }
}

//Book object creation function
function addBookToLibrary(id, name, author, year, read) {
    let book = new Book(id, name, author, year, read);
    myLibrary.push(book);
}

//Builds the table structure from ground up with the updated book library array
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

    var elements = document.getElementsByTagName("input");
    for (var i = 0; i < elements.length; i++) {
        if (elements[i].type == "text" || elements[i].type == "number") {
            elements[i].value = "";
        }
    }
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
}


//Toggles the read status of a book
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

    if (val == "read") {
        event.target.innerText = "not read";
    }
    else {
        event.target.innerText = "read";
    }
}

addBookToLibrary(0, "Test book", "Test author", 2020, true);
addBookToLibrary(3922, "The Hobbit", "J.R.R Tolkien", 1937, true);
addBookToLibrary(8435, "1984", "George Orwell", 1949, false);
addBookToLibrary(2234, "Dune", "Frank Herbert", 1965, true);
addBookToLibrary(2794, "The Catcher in the Rye", "J.D. Salinger", 1951, false);
addBookToLibrary(8494, "The Pragmatic Programmer", "Andrew Hunt", 1999, false);

updateBooks();