const form = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalEl = document.getElementById('total');

let expenses = [];
let total = 0;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const date = document.getElementById('date').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const category = document.getElementById('category').value;
  const description = document.getElementById('description').value;

  const expense = { date, amount, category, description };
  expenses.push(expense);

  total += amount;
  totalEl.textContent = total.toFixed(2);

  const li = document.createElement('li');
  li.textContent = `${date} - $${amount} - ${category} - ${description}`;
  expenseList.appendChild(li);

  form.reset();
});
