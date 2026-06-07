const noteModal = document.querySelector("#noteModal");
const openModalButton = document.querySelector("#openModal");
const closeModalButton = document.querySelector("#closeModal");
const cancelNoteButton = document.querySelector("#cancelNote");
const noteForm = document.querySelector("#formNote");
const titleInput = document.querySelector("#titleNote");
const textInput = document.querySelector("#textNote");
const notesContainer = document.querySelector("#freeContainer");
const emptyState = document.querySelector("#emptyState");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function renderNotes() {
    notesContainer.replaceChildren();
    emptyState.hidden = notes.length > 0;

    notes.forEach((note) => {
        const card = document.createElement("article");
        const title = document.createElement("h2");
        const text = document.createElement("p");

        card.className = "noteCard";
        title.textContent = note.title;
        text.textContent = note.text;

        card.append(title, text);
        notesContainer.append(card);
    });
}

function closeModal() {
    noteModal.close();
}

openModalButton.addEventListener("click", () => {
    noteModal.showModal();
    titleInput.focus();
});

closeModalButton.addEventListener("click", closeModal);
cancelNoteButton.addEventListener("click", closeModal);
noteModal.addEventListener("close", () => noteForm.reset());

noteModal.addEventListener("click", (event) => {
    if (event.target === noteModal) {
        closeModal();
    }
});

noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const note = {
        title: titleInput.value.trim(),
        text: textInput.value.trim(),
    };

    notes.unshift(note);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes();
    closeModal();
});

renderNotes();
