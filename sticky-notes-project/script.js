let count = 0;

const textarea = document.querySelector("textarea");
const addButton = document.querySelector('#ad-button');
const notes = document.querySelector(".notes");

addButton.onclick = function () {
    let text = textarea.value;

    if (text.trim() === "") return;

    let note = document.createElement("div");
    note.className = "note";

    note.style.backgroundColor =
        count % 2 === 0 ? "#fefffe" : "#d1e1ff" ;

    let close = document.createElement("button");
    close.innerText = "X";

    close.onclick = function () {
        note.remove();
    };

    let p = document.createElement("p");
    p.innerText = text;

    note.appendChild(close);
    note.appendChild(p);

    notes.appendChild(note);

    count++;
    textarea.value = "";
};