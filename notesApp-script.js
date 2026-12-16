// Get the elements from the page
const form = document.getElementById("note-form");
const titleInput = document.getElementById("note-title");
const bodyInput = document.getElementById("note-body");
const notesDiv = document.getElementById("notes");
const emptyMessage = document.getElementById("empty");
const countText = document.getElementById("count");
const searchBox = document.getElementById("search");

// This list holds all our notes (it resets when the page is refreshed)
let notes = [];

// Show all notes on the page
function showNotes() {
  notesDiv.innerHTML = ""; // clear the old notes
  const searchText = searchBox.value.toLowerCase();

  for (let i = 0; i < notes.length; i++) {
    const note = notes[i];

    // skip notes that do not match the search
    const text = (note.title + " " + note.body).toLowerCase();
    if (!text.includes(searchText)) continue;

    // create the note card
    const card = document.createElement("div");
    card.className = "note";

    const title = document.createElement("h2");
    title.textContent = note.title;

    const body = document.createElement("p");
    body.textContent = note.body;

    const buttons = document.createElement("div");
    buttons.className = "actions";

    // Edit button: makes the text editable, then saves it
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.onclick = function () {
      if (editButton.textContent === "Edit") {
        title.contentEditable = true;
        body.contentEditable = true;
        editButton.textContent = "Save";
      } else {
        note.title = title.textContent;
        note.body = body.textContent;
        title.contentEditable = false;
        body.contentEditable = false;
        editButton.textContent = "Edit and save";
      }
    };

    // Delete button: removes this note from the list
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.onclick = function () {
      notes.splice(i, 1);
      showNotes();
    };

    buttons.append(editButton, deleteButton);
    card.append(title, body, buttons);
    notesDiv.append(card);
  }

  // Update the counter and the empty message
  countText.textContent = notes.length + " notes";
  emptyMessage.hidden = notes.length > 0;
}

// When the form is submitted, add a new note
form.onsubmit = function (event) {
  event.preventDefault(); // stop the page from reloading
  notes.unshift({ title: titleInput.value, body: bodyInput.value });
  form.reset();
  showNotes();
};

// Update the list while typing in the search box
searchBox.oninput = showNotes;

showNotes();
