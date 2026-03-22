let time = 1500;
let timerInterval;

function updateTimer() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  document.getElementById("timer").innerText =
    `${minutes}:${seconds<10?'0':''}${seconds}`;
}

function startTimer() {
  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
}

function resetTimer() {
  time = 1500;
  updateTimer();
}

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function addHabit() {
  let input = document.getElementById("habitInput");
  if (!input.value) return;
  habits.push({ name: input.value, done: false });
  input.value = "";
  save();
  renderHabits();
}

function renderHabits() {
  let list = document.getElementById("habitList");
  list.innerHTML = "";

  habits.forEach((h,i)=>{
    let li = document.createElement("li");
    li.innerHTML =
      `${h.name} <button onclick="toggleHabit(${i})">✔</button>`;
    list.appendChild(li);
  });

  updateScore();
}

function toggleHabit(i) {
  habits[i].done = !habits[i].done;
  save();
  renderHabits();
}

function save() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function updateScore() {
  let done = habits.filter(h=>h.done).length;
  let total = habits.length;
  let score = total ? (done/total)*100 : 0;
  document.getElementById("score").innerText =
    Math.round(score) + "%";
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

updateTimer();
renderHabits();
