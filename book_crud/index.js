    let books = [];
    let editIndex = null;

    function addBook() {
      const title = document.getElementById("title").value;
      const author = document.getElementById("author").value;
      const year = document.getElementById("year").value;

      if (title === "" || author === "" || year === "") {
        alert("Please fill all fields");
        return;
      }

      if (editIndex === null) {
        // CREATE
        books.push({ title, author, year });
      } else {
        // UPDATE
        books[editIndex] = { title, author, year };
        editIndex = null;
        document.querySelector("button").innerText = "Add Book";
      }

      clearForm();
      displayBooks();
    }

    function displayBooks() {
      const table = document.getElementById("bookTable");
      table.innerHTML = "";

      books.forEach((book, index) => {
        table.innerHTML += `
          <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.year}</td>
            <td>
              <button class="action-btn edit" onclick="editBook(${index})">Edit</button>
              <button class="action-btn delete" onclick="deleteBook(${index})">Delete</button>
            </td>
          </tr>
        `;
      });
    }

    function editBook(index) {
      document.getElementById("title").value = books[index].title;
      document.getElementById("author").value = books[index].author;
      document.getElementById("year").value = books[index].year;

      editIndex = index;
      document.querySelector("button").innerText = "Update Book";
    }

    function deleteBook(index) {
      books.splice(index, 1);
      displayBooks();
    }

    function clearForm() {
      document.getElementById("title").value = "";
      document.getElementById("author").value = "";
      document.getElementById("year").value = "";
    }