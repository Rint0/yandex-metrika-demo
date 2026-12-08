// ---------- Карточки направлений ----------
const destinations = [
  { id: 1, title: "Байкал, Россия", img: "images/baikal.jpg", text: "Самое глубокое озеро планеты: лёд-зеркало зимой и тёплые бухты летом." },
  { id: 2, title: "Санторини, Греция", img: "images/santorini.jpg", text: "Белоснежные домики на вулканических утёсах и лучшие закаты Эгейского моря." },
  { id: 3, title: "Камчатка, Россия", img: "images/kamchatka.jpg", text: "Долина гейзеров, медведи и виды, от которых перехватывает дыхание." },
  { id: 4, title: "Прага, Чехия", img: "images/prague.jpg", text: "Готические башни, узкие улочки старого города и легендарный Карлов мост." }
];

const cardsEl = document.getElementById("cards");
const FAV_KEY = "travel_favorites";

// восстанавливаем избранное из localStorage
let favorites = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");

function renderCards() {
  cardsEl.innerHTML = "";
  destinations.forEach(d => {
    const isFav = favorites.includes(d.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${d.img}" alt="${d.title}">
      <div class="card__body">
        <h3>${d.title}</h3>
        <p>${d.text}</p>
        <div class="card__footer">
          <a href="#subscribe" class="btn">Спланировать</a>
          <button class="btn btn--fav ${isFav ? "active" : ""}" data-id="${d.id}">
            ${isFav ? "❤ В избранном" : "♡ В избранное"}
          </button>
        </div>
      </div>`;
    cardsEl.appendChild(card);
  });
}

cardsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn--fav");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  favorites = favorites.includes(id)
    ? favorites.filter(f => f !== id)
    : [...favorites, id];
  localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
  renderCards();
});

renderCards();

// ---------- Бургер-меню ----------
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  nav.classList.toggle("open");
});

// закрываем меню после клика по ссылке
nav.querySelectorAll(".nav__link").forEach(link =>
  link.addEventListener("click", () => {
    burger.classList.remove("open");
    nav.classList.remove("open");
  })
);

// ---------- Кнопка «Узнать больше» ----------
document.getElementById("aboutBtn").addEventListener("click", () => {
  document.getElementById("aboutMore").classList.toggle("hidden");
});

// ---------- Форма подписки ----------
const form = document.getElementById("subscribeForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (valid) {
    msg.textContent = "Готово! Проверьте почту — там уже первое письмо.";
    msg.className = "subscribe__msg ok";
    form.reset();
  } else {
    msg.textContent = "Похоже, в адресе опечатка. Попробуйте ещё раз.";
    msg.className = "subscribe__msg err";
  }
});

// ---------- Кнопка «наверх» ----------
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("show", window.scrollY > 500);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
