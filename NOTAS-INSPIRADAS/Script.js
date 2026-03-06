let notes = [];

// ELEMENTOS
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addNote");
const notesList = document.getElementById("notesList");

const totalSpan = document.getElementById("total");
const importantSpan = document.getElementById("important");
const normalSpan = document.getElementById("normal");

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuote");


// Agregar una frase: 
async function getQuote(){

try{

const res = await fetch("https://dummyjson.com/quotes/random");
const data = await res.json();

quoteText.textContent = `"${data.quote}"`;
quoteAuthor.textContent = `- ${data.author}`;

}catch(error){
quoteText.textContent = "No se pudo cargar la frase";
}

}


// Añadir una nota: 
function addNote(){

const text = noteInput.value.trim();

if(text === ""){
alert("No puedes agregar notas vacías");
return;
}

const note = {
id: Date.now(),
text: text,
important:false
};

notes.push(note);

noteInput.value = "";

saveNotes();

renderNotes();

}


// Renderizar las notas importantes o no importantes:
function renderNotes(){

notesList.innerHTML="";

notes.sort((a,b)=> b.important - a.important);

notes.forEach(note=>{

const li = document.createElement("li");

if(note.important){
li.classList.add("important");
}

li.innerHTML = `
<span>${note.text}</span>

<div>
<button class="star">⭐</button>
<button class="delete">🗑</button>
</div>
`;


// Notas importantes: 
li.querySelector(".star").addEventListener("click",()=>{
toggleImportant(note.id);
});


// eliminamos notas:
li.querySelector(".delete").addEventListener("click",()=>{

li.classList.add("fade-out");

setTimeout(()=>{
deleteNote(note.id);
},400);

});

notesList.appendChild(li);

});

updateStats();

}


// MARCAR IMPORTANTE
function toggleImportant(id){

notes = notes.map(note=>{

if(note.id === id){
note.important = !note.important;
}

return note;

});

saveNotes();
renderNotes();

}


// ELIMINAR NOTA
function deleteNote(id){

notes = notes.filter(note => note.id !== id);

saveNotes();
renderNotes();

}


// ESTADISTICAS
function updateStats(){

const total = notes.length;
const important = notes.filter(n=>n.important).length;

totalSpan.textContent = total;
importantSpan.textContent = important;
normalSpan.textContent = total - important;

}


// GUARDAR
function saveNotes(){
localStorage.setItem("notes", JSON.stringify(notes));
}


// CARGAR
function loadNotes(){

const data = localStorage.getItem("notes");

if(data){
notes = JSON.parse(data);
}

renderNotes();

}


// EVENTOS
addBtn.addEventListener("click", addNote);

newQuoteBtn.addEventListener("click", getQuote);


// INICIO
getQuote();
loadNotes();