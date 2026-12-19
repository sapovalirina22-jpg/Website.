// Скрипт для сайту

// 1. Привітання залежно від часу доби
var greeting = document.getElementById("greeting");
if (greeting) {
  var hour = new Date().getHours();
  var text;
  if (hour < 6) {
    text = "Доброї ночі!";
  } else if (hour < 12) {
    text = "Доброго ранку!";
  } else if (hour < 18) {
    text = "Доброго дня!";
  } else {
    text = "Доброго вечора!";
  }
  greeting.innerHTML = text + " Рада бачити тебе на моєму сайті.";
}

// 2. Скільки днів до нового року
var countdown = document.getElementById("countdown");
if (countdown) {
  var now = new Date();
  var newYear = new Date(now.getFullYear() + 1, 0, 1);
  var days = Math.ceil((newYear - now) / (1000 * 60 * 60 * 24));
  countdown.innerHTML = "До нового року залишилось днів: " + days +
    ". Саме час ставити нові цілі!";
}

// 3. Цитата дня
var quoteBtn = document.getElementById("quote-btn");
if (quoteBtn) {
  var quotes = [
    "Шлях у тисячу миль починається з першого кроку.",
    "Мрії здійснюються у тих, хто за них працює.",
    "Не бійся йти повільно, бійся стояти на місці.",
    "Ти сильніша, ніж думаєш."
  ];
  quoteBtn.onclick = function () {
    var i = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote-text").innerHTML = quotes[i];
  };
}

// 4. Перевірка форми відгуку
var form = document.getElementById("review-form");
if (form) {
  form.onsubmit = function (e) {
    e.preventDefault();
    var name = document.getElementById("user-name").value;
    var mail = document.getElementById("user-mail").value;
    var result = document.getElementById("form-result");

    if (name == "") {
      result.innerHTML = "Будь ласка, введіть ім'я.";
      return;
    }
    if (mail.indexOf("@") == -1) {
      result.innerHTML = "Введіть коректний e-mail.";
      return;
    }
    result.innerHTML = "Дякую за відгук, " + name + "!";
    form.reset();
  };
}