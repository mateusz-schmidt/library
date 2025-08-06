const myLibrary = [
  {
    author: `J. R. R. Tolkien`,
    title: `The Lord of the Rings`,
    status: `❌`,
  },
  {
    author: `George R. R. Martin`,
    title: `A Game of Thrones`,
    status: `✅`,
  },
  {
    author: `Andrzej Sapkowski`,
    title: `The Last Wish`,
    status: `✅`,
  }
];

const tbody = document.querySelector(`tbody`);

drawTable();



function drawTable() {
  for (const book of myLibrary) {
    const trow = document.createElement(`tr`);
    tbody.appendChild(trow);
    for (const property in book) {
      const td = document.createElement(`td`);
      td.textContent = book[property];
      trow.appendChild(td);
    }
  }
}

function Book() {
  // the constructor...
}

function addBookToLibrary() {
  
}