const formEl = document.getElementById("form");

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputEl = document.getElementById("name").value;
  const inputE2 = document.getElementById("age").value;

  const userName = `Your Username: ${inputEl}_${inputE2}`;

  const rootEl = document.getElementById("root");
  rootEl.textContent = userName;
});
