let bookForm = document.getElementById("book-form");
let bookBudget = document.getElementById("book-budget");
let bookBudgetOutput = document.getElementById("book-budget-output");


function renderBudget(){
    bookBudgetOutput.textContent = "€" + bookBudget.value;
}

bookBudget.addEventListener("input", renderBudget);

bookForm.addEventListener("reset", function(){
    setTimeout(renderBudget);
});

bookForm.addEventListener("submit", function(event){
    event.preventDefault();
    let firstName = new FormData(bookForm).get("name").trim().split(" ")[0];
    showNotice("Request sent", "Thank you, " + firstName + "!", "We will confirm your table by email", true);
    bookForm.reset();
});
