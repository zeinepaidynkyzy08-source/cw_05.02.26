const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const error = document.getElementById("error");

let total = 0;

addBtn.addEventListener("click", function (){
    const name = nameInput.value;
    const amount = amountInput.value;

    if(name === "" || amount === ""){
        error.textContent = "Please fill out all fields";
        return;
    }

    error.textContent = "";

    const li = document.createElement("li");
    li.innerHTML = `
    ${name} - ${amount} ₸ 
    <span class="delete">❌</span>`;

    list.appendChild(li);

    total += Number(amount);
    totalEl.textContent = total;
    
    li.querySelector(".delete").addEventListener("click", function(){
        total -= Number(amount);
        totalEl.textContent = total;
        li.remove();
    });

    nameInput.value = "";
    amountInput.value = "";
});