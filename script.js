let myLibrary = [
  {
    author: `J. R. R. Tolkien`,
    title: `The Lord of the Rings`,
    status: `Not read`,
    id: crypto.randomUUID(),
  },
  {
    author: `George R. R. Martin`,
    title: `A Game of Thrones`,
    status: `Read`,
    id: crypto.randomUUID(),
  },
  {
    author: `Andrzej Sapkowski`,
    title: `The Last Wish`,
    status: `Read`,
    id: crypto.randomUUID(),
  }
];

const tbody = document.querySelector(`tbody`);

const dialog = document.querySelector(`dialog`);
const addButton = document.querySelector(`.add-book`);
const closeButton = document.querySelector(`.cancel`);
const confirmButton = document.querySelector(`.confirm`);
const form = document.querySelector("form");

addButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});

drawTable();

function drawTable() {
  tbody.innerHTML = ``;
  for (const book of myLibrary) {
    const trow = document.createElement(`tr`);
    tbody.appendChild(trow);
    for (const property in book) {
      const td = document.createElement(`td`);
      td.textContent = book[property];
      trow.appendChild(td);
      if (property === `id`) {
        td.textContent = ``;
        td.classList.add(`delete-cell`);
        const deleteIcon = document.createElement(`img`);
        deleteIcon.src = `./images/trash.png`;
        deleteIcon.classList.add(`delete-icon`);
        deleteIcon.setAttribute(`data-id`, `${book[property]}`);
        deleteIcon.addEventListener(`click`, removeBookFromLibrary)
        td.appendChild(deleteIcon);
        continue;
        }
    }
  }
}

function Book(author, title, status) {
  this.author = author;
  this.title = title;
  this.status = status;
  this.id = crypto.randomUUID();
}

confirmButton.addEventListener(`click`, addBookToLibrary);

function addBookToLibrary(event) {
  const keys = [`author`, `title`, `status`];
  const values = keys.map(key => form.elements[key].value);
  myLibrary.push(new Book(...values))
  dialog.close();
  drawTable();
}

function removeBookFromLibrary(event) {
  myLibrary = myLibrary.filter(book => book.id !== event.target.dataset.id);
  drawTable();
}
