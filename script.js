const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const listEl = document.getElementById("list");
const form = document.getElementById("transaction-form");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateUI() {
  let income = 0, expense = 0;

  listEl.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${t.desc} <span>${t.amount > 0 ? "+" : "-"}₹${Math.abs(t.amount)}</span>`;
    listEl.appendChild(li);

    if (t.amount > 0) income += t.amount;
    else expense += Math.abs(t.amount);
  });

  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${expense}`;
  balanceEl.textContent = `₹${income - expense}`;

  localStorage.setItem("transactions", JSON.stringify(transactions));
  drawChart();
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const desc = document.getElementById("desc").value;
  const amount = +document.getElementById("amount").value;
  const category = document.getElementById("category").value;

  transactions.push({ desc, amount, category });
  form.reset();
  updateUI();
});

function drawChart() {
  const ctx = document.getElementById("chart").getContext("2d");
  ctx.clearRect(0, 0, 400, 200);

  const categories = {};
  transactions.forEach(t => {
    if (t.amount < 0) {
      categories[t.category] = (categories[t.category] || 0) + Math.abs(t.amount);
    }
  });

  const keys = Object.keys(categories);
  const values = Object.values(categories);

  let total = values.reduce((a,b) => a+b, 0);
  let startAngle = 0;

  values.forEach((val, i) => {
    let sliceAngle = (val / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(200,100);
    ctx.arc(200,100,80,startAngle,startAngle+sliceAngle);
    startAngle += sliceAngle;
    ctx.fillStyle = ["#ff6384","#36a2eb","#ffce56","#4caf50","#9c27b0"][i % 5];
    ctx.fill();
  });
}

updateUI();
