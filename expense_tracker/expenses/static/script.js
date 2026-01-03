/*const expenses = [];
function addExpense(Amt, Cat){
    const expense = {
        amount : Amt, Category: Cat
    };
    expenses.push(expense);
    //showExpenses();
};

function showExpenses() {
    const listDiv = document.getElementById("expenseList");
    //Clears previous list
    listDiv.innerHTML = "";

    for (let i = 0; i < expenses.length; i++) {
        listDiv.innerHTML +=
          `${i + 1}) ${expenses[i].Category} - Rs.${expenses[i].amount}
          <button onclick="deleteExpense(${i})">Delete</button><br>`;
    }

    document.getElementById("total").innerText = "Rs." + getTotal();
}

function deleteExpense(index){
    //Array.splice( index, remove_count, item_list );
    expenses.splice(index,1);
    showExpenses();
};

function getTotal() {
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total += expenses[i].amount;
  }
  return total;
}
*/
function handleAddExpense() {
    //For <input> elements, the user-entered data lives in the .value property.
    //.value always returns string "50"
    const amt = Number(document.getElementById("amount").value);
    const cat = document.getElementById("category").value;

    if (!amt || cat === "") {
        //Alert = popup message
        alert("Please enter amount and category");
        return;
    }
    fetch("http://127.0.0.1:8000/add-expense/", {
           method: "POST",
           headers: {
               "Content-Type": "application/json"
           },
           body: JSON.stringify({
               amount: amt,
               category: cat
           })
       })
    .then(response => response.json())
    .then(data => {
        alert("Expense added");
        document.getElementById("amount").value = "";
        document.getElementById("category").value = "";
        loadExpenses();
    });
}

function loadExpenses() {
    fetch("http://127.0.0.1:8000/expenses/")
        .then(res => res.json())
        .then(data => {
            const listDiv = document.getElementById("expenseList");
            const totalDiv = document.getElementById("total");

            listDiv.innerHTML = "";
            let total = 0;

            data.forEach(exp => {
                total += exp.amount;
                listDiv.innerHTML += `
                    ${exp.category} - Rs.${exp.amount}
                    <button onclick="deleteExpense(${exp.id})">Delete</button><br>
                `;
            });

            totalDiv.innerText = "Rs." + total;
        });
}
function deleteExpense(id) {
    fetch(`http://127.0.0.1:8000/delete-expense/${id}/`, {
        method: "POST"
    })
    .then(res => res.json())
    .then(() => {
        loadExpenses(); // refresh list
    });
}
window.onload = function () {
    loadExpenses();
};

