let checkoutState = [];

const form =
document.getElementById("checkout-form");

const tableBody =
document.getElementById("tableBody");

document.addEventListener(
"DOMContentLoaded",
() => {

checkoutState =
JSON.parse(
localStorage.getItem("library_logs")
) || [];

renderTable();

}
);

form.addEventListener(
"submit",
(e) => {

e.preventDefault();

const bookTitle =
document.getElementById("bookTitle").value;

const patronId =
document.getElementById("patronId").value;

const checkoutRecord = {

id: Date.now(),

bookTitle,

patronId

};

checkoutState.push(
checkoutRecord
);

localStorage.setItem(
"library_logs",
JSON.stringify(checkoutState)
);

renderTable();

form.reset();

}
);

function renderTable(){

tableBody.innerHTML = "";

checkoutState.forEach(
(record) => {

const row =
document.createElement("tr");

row.innerHTML = `

<td>${record.bookTitle}</td>

<td>${record.patronId}</td>

<td>

<button
class="delete-btn"
data-id="${record.id}">
Delete
</button>

</td>

`;

tableBody.appendChild(row);

}
);

}

document
.getElementById("log-table")
.addEventListener(
"click",
(e) => {

if(
e.target.classList.contains(
"delete-btn"
)
){

const id =
Number(
e.target.dataset.id
);

checkoutState =
checkoutState.filter(
(record) =>
record.id !== id
);

localStorage.setItem(
"library_logs",
JSON.stringify(checkoutState)
);

renderTable();

}

}
);