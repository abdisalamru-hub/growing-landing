const developer = {
  name: "Chyngyz",
  position: "Middle developer",
  profess: "Frontend Developer",
  age: 18,
  projectCount: 7,
  monthsLearning: 6,
  isAvailable: true,
  status: "Учусь и работаю",
  middleName: "Silvestor",
  tempNote: "Some information",
  skills: ["HTML", "CSS", "Javascript", "Figma"],
  contacts: {
    email: "chyngyzorunbaev@gmail.com",
    city: "Bishkek",
    phone: "+996 667 676 676",
  },
};

const fff = "name";

developer.fff = "Bakyt";

console.log(developer);
console.log(developer.name, developer.profess, developer.status);

console.log(
  typeof developer.name,
  typeof developer.age,
  typeof developer.projectCount,
  typeof developer.isAvailable,
);

console.log(
  developer.contacts.email,
  developer.contacts.city,
  developer.contacts.phone,
  developer.contacts.telegram,
);

console.log(developer["name"], developer["contacts"]["city"]);
let newProfess = (developer.profess = "Javascript Developer");
let newProjectCount = (developer.projectCount += 1);
let newMonths = (developer["monthsLearning"] = 2);

console.log(
  `Измененная профессия:${newProfess}, Количество проектов:${newProjectCount}, :Измененный месяц обучения${newMonths}`,
);

console.log("portfolioUrl" in developer);
console.log("contacts" in developer);
console.log("email" in developer);
console.log(fff in developer);

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log(developer.middleName === developer.contacts.telegram);

console.log(developer.tempNote);
delete developer.tempNote;
console.log(developer.tempNote, typeof developer.tempNote);

let devName = document.querySelector("#developer-name");
let devPosition = document.querySelector("#developer-position");
let devCity = document.querySelector("#developer-city");
let devEmail = document.querySelector("#developer-email");

let statProjects = document.querySelector("#stat-projects");
let statMonths = document.querySelector("#stat-experience");
let aboutAvailable = document.querySelector("#developer-availability");

devName.textContent = `${developer.name} 👋`;
devPosition.textContent = `${developer.position}`;
devCity.textContent = `Город: ${developer.contacts.city}`;
devEmail.textContent = `Email: ${developer.contacts.email}`;

statProjects.textContent = `${developer.projectCount}`;
statMonths.textContent = `${developer.monthsLearning}`;

if (developer.isAvailable === true) {
  aboutAvailable.textContent = "Открыт к новым проектам";
} else {
  aboutAvailable.textContent = `Сейчас не принимаю проекты`;
}

// 9
console.log(developer.skills);
console.log(typeof developer.skills);

console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);
console.log(developer.skills[3]); //

let oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log("Было:", oldSkill, "Стало:", developer.skills[2]);
developer.skills[2] = oldSkill;

let newLength = developer.skills.push("React");
console.log("Новая длина:", newLength, "Добавлен:", "React");

let removedSkill = developer.skills.pop();
console.log("Удалён:", removedSkill, "Длина:", developer.skills.length);

for (let i = 0; i < developer.skills.length; i++) {
  console.log(i, developer.skills[i]);
}

let w = 0;
while (w < developer.skills.length) {
  console.log("while:", w, developer.skills[w]);
  w++;
}

for (const skill of developer.skills) {
  console.log("for...of:", skill);
}

developer.services = [
  {
    icon: "◈",
    title: "Лендинги",
    description: "Современные одностраничные сайты с понятной структурой.",
  },
  {
    icon: "▦",
    title: "Адаптивная вёрстка",
    description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
  },
  {
    icon: "⌘",
    title: "Интерактивность",
    description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
  },
];
console.log(developer.services[0].title, developer.services.length);

developer.services.push({
  icon: "⚙",
  title: "Веб-приложения",
  description: "Разработка интерактивных веб-приложений.",
});
console.log(developer.services.length);

let statSkills = document.querySelector("#stat-skills");

devName.textContent = `${developer.name} 👋`;
devPosition.textContent = `${developer.position}`;
devCity.textContent = `Город: ${developer.contacts.city}`;
devEmail.textContent = `Email: ${developer.contacts.email}`;

statProjects.textContent = `${developer.projectCount}`;
statMonths.textContent = `${developer.monthsLearning}`;
statSkills.textContent = `${developer.skills.length}`;

if (developer.isAvailable === true) {
  aboutAvailable.textContent = "Открыт к новым проектам";
} else {
  aboutAvailable.textContent = `Сейчас не принимаю проекты`;
}

let skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;

let skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
  const span = document.createElement("span");
  span.textContent = developer.skills[i];
  span.classList.add("skill");
  skillsList.appendChild(span);
}

let servicesList = document.querySelector("#services-list");
for (let i = 0; i < developer.services.length; i++) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = developer.services[i].icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(i + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = developer.services[i].title;

  const description = document.createElement("p");
  description.textContent = developer.services[i].description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗️";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  servicesList.appendChild(card);
}

//10
function sayHello() {
  console.log("Привет, Growing Landing!");
}

sayHello();
sayHello();

// 02. Параметр и аргумент: greet(name)
function greet(name) {
  console.log("Привет, " + name + "!");
}

greet("Айбек");
greet("Алина");

// 03. Несколько параметров: calculateTotal()
function calculateTotal(price, quantity) {
  return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);

// 04. Возврат значения: calculateDiscount()
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// 05. console.log() против return
function printNumber() {
  console.log(10);
}

function returnNumber() {
  return 10;
}

const a = printNumber();
const b = returnNumber();
console.log(a);
console.log(b);

// 06. Область видимости: getDeveloperInfo()
function getDeveloperInfo() {
  const info = "Разработчик: " + developer.name;
  return info;
}

console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined

// 07. Function Expression: getProjectCount
const getProjectCount = function () {
  return developer.projectCount;
};

console.log(getProjectCount());

// 08. Arrow Function: getExperience
const getExperience = () => developer.monthsLearning;

console.log(getExperience());

// 09. Сравнение трёх способов
function first() {
  return "JavaScript";
}

const second = function () {
  return "JavaScript";
};

const third = () => "JavaScript";

console.log(first(), second(), third());
// Function Declaration поднимается (hoisting): JS регистрирует её до выполнения кода,
// поэтому её можно вызвать выше строки объявления. Переменная const до строки
// инициализации находится в "временной мёртвой зоне", и вызов вызовет ReferenceError.

// 10. showSkills(skills): массив как аргумент
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}

showSkills(developer.skills);

// 11. createSkillTag(skill): один HTML-элемент
function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

// 12. renderSkills(skills): вывод навыков
function renderSkills(skills) {
  const container = document.querySelector("#skills-list");
  container.replaceChildren();

  for (let i = 0; i < skills.length; i++) {
    const tag = createSkillTag(skills[i]);
    container.appendChild(tag);
  }
}

// 13. createServiceCard(service, index)
function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("service-card");

  const icon = document.createElement("span");
  icon.classList.add("service-icon");
  icon.textContent = service.icon;

  const number = document.createElement("span");
  number.classList.add("card-number");
  number.textContent = String(index + 1).padStart(2, "0");

  const title = document.createElement("h3");
  title.textContent = service.title;

  const description = document.createElement("p");
  description.textContent = service.description;

  const arrow = document.createElement("span");
  arrow.classList.add("card-arrow");
  arrow.textContent = "↗";

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);

  return card;
}

// 14. renderServices(services): список карточек
function renderServices(services) {
  const container = document.querySelector("#services-list");
  container.replaceChildren();

  for (let i = 0; i < services.length; i++) {
    const card = createServiceCard(services[i], i);
    container.appendChild(card);
  }
}

// 15. Проверка проекта
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[2].title = "Интерактивные интерфейсы";
renderServices(developer.services);

//  Лабораторная №11------------------------------------------------------------------------------------------------------

// 02. Находим кнопку темы
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

// 03-05. Переключение темы, иконка и aria-атрибуты
themeBtn.addEventListener("click", (event) => {
  console.log(event.type, event.target);

  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");

  themeBtn.textContent = isDark ? "☀" : "☾";
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Включить светлую тему" : "Включить тёмную тему",
  );
  themeBtn.setAttribute("aria-pressed", String(isDark));
});

// 06. Исследуем FAQ
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("Вопросов FAQ:", faqQuestions.length);

for (const question of faqQuestions) {
  console.log(question.textContent.trim());
}

// 08-10. Аккордеон: один открытый вопрос, значки + / −, aria-expanded
for (const button of faqQuestions) {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const wasOpen = item.classList.contains("active");

    const allItems = document.querySelectorAll(".faq-item");
    for (const other of allItems) {
      const otherButton = other.querySelector(".faq-question");
      other.classList.remove("active");
      otherButton.setAttribute("aria-expanded", "false");
      otherButton.querySelector("span").textContent = "+";
    }

    if (!wasOpen) {
      item.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector("span").textContent = "−";
    }
  });
}

// 11. Массив отзывов
const reviews = [
  {
    text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
    author: "Алина М.",
    rating: 5,
  },
  {
    text: "Понятная структура и аккуратный код. Видно, что проект развивается шаг за шагом.",
    author: "Эрлан Т.",
    rating: 4,
  },
  {
    text: "Удобная навигация и приятные карточки услуг. Хороший учебный результат!",
    author: "Айгерим К.",
    rating: 5,
  },
];

let currentIndex = 0;
console.log(reviews[currentIndex]);

// 12. renderSlide()
const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewStars = document.querySelector(".review-stars");
const reviewCounter = document.querySelector("#review-counter");

function renderSlide() {
  const review = reviews[currentIndex];

  reviewText.textContent = "«" + review.text + "»";
  reviewAuthor.textContent = review.author;
  reviewStars.textContent =
    "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewStars.setAttribute("aria-label", "Оценка: " + review.rating + " из 5");
  reviewCounter.textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(reviews.length).padStart(2, "0");
}

// 13. nextSlide()
function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// 14. prevSlide()
function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// 15. Подключение кнопок и первый рендер
const prevReviewBtn = document.querySelector("#prev-review");
const nextReviewBtn = document.querySelector("#next-review");

prevReviewBtn.addEventListener("click", prevSlide);
nextReviewBtn.addEventListener("click", nextSlide);

renderSlide();

// ===== Лабораторная №12. Методы массивов и динамическое портфолио --------------------------------------------------------

// 01. Массив проектов
const projects = [
  {
    id: 1,
    title: "Creative Studio",
    description: "Лендинг креативной студии с крупным первым экраном.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2024,
    image: "images/projects/project-01.svg",
  },
  {
    id: 2,
    title: "Digital Space",
    description: "Одностраничный сайт цифрового агентства с анимациями.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: "images/projects/project-02.svg",
  },
  {
    id: 3,
    title: "Travel Landing",
    description: "Лендинг турагентства с блоками направлений и отзывами.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: "images/projects/project-03.svg",
  },
  {
    id: 4,
    title: "Fitness Club",
    description: "Сайт фитнес-клуба с расписанием и формой записи.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2026,
    image: "images/projects/project-04.svg",
  },
  {
    id: 5,
    title: "Coffee Shop",
    description: "Интернет-магазин кофе с каталогом и корзиной.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: "images/projects/project-05.svg",
  },
  {
    id: 6,
    title: "Book Store",
    description: "Каталог книг с карточками товаров и подборками.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2024,
    image: "images/projects/project-06.svg",
  },
  {
    id: 7,
    title: "Sneaker Market",
    description: "Магазин кроссовок с фильтрами по размеру и цене.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 3,
    year: 2026,
    image: "images/projects/project-07.svg",
  },
  {
    id: 8,
    title: "Flower Boutique",
    description: "Витрина цветочного бутика с аккуратной вёрсткой.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 5,
    year: 2023,
    image: "images/projects/project-08.svg",
  },
  {
    id: 9,
    title: "Todo Planner",
    description: "Планировщик задач с отметками выполнения.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: "images/projects/project-09.svg",
  },
  {
    id: 10,
    title: "Weather Now",
    description: "Приложение погоды с прогнозом на несколько дней.",
    category: "app",
    technologies: ["JavaScript", "React"],
    rating: 5,
    year: 2025,
    image: "images/projects/project-10.svg",
  },
  {
    id: 11,
    title: "Finance Tracker",
    description: "Учёт доходов и расходов с итоговой статистикой.",
    category: "app",
    technologies: ["CSS", "JavaScript", "React"],
    rating: 4,
    year: 2026,
    image: "images/projects/project-11.svg",
  },
  {
    id: 12,
    title: "Recipe Book",
    description: "Книга рецептов с категориями и избранным.",
    category: "app",
    technologies: ["HTML", "JavaScript", "React"],
    rating: 3,
    year: 2025,
    image: "images/projects/project-12.svg",
  },
];

console.log(projects.length);

// 04. Названия проектов
const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);
console.log(projectTitles.length === projects.length);

// 05. Проект по ID
const foundProject = projects.find((project) => project.id === 5);
console.log(foundProject);

const missingProject = projects.find((project) => project.id === 999);
console.log(missingProject);
// find() вернул undefined: у undefined нет свойств, поэтому missingProject.title вызвал бы TypeError.

// 06. Проверка технологии
const hasReact = projects.some((project) =>
  project.technologies.includes("React"),
);
const hasPython = projects.some((project) =>
  project.technologies.includes("Python"),
);
console.log(hasReact, hasPython);

// 02. Элементы страницы
const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countElement = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");

// 15. Единое состояние
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

// 07. Создание карточки
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const image = document.createElement("img");
  image.classList.add("project-image");
  image.src = project.image;
  image.alt = "Превью проекта " + project.title;
  image.loading = "lazy";

  const body = document.createElement("div");
  body.classList.add("project-body");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const tags = document.createElement("div");
  tags.classList.add("project-tags");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = tech;
    tags.appendChild(tag);
  });

  const info = document.createElement("div");
  info.classList.add("project-info");

  const rating = document.createElement("span");
  rating.classList.add("project-rating");
  rating.textContent =
    "★".repeat(project.rating) + "☆".repeat(5 - project.rating);
  rating.setAttribute("aria-label", "Рейтинг: " + project.rating + " из 5");

  const year = document.createElement("span");
  year.textContent = project.year;

  info.appendChild(rating);
  info.appendChild(year);

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tags);
  body.appendChild(info);

  card.appendChild(image);
  card.appendChild(body);

  return card;
}

// 08. Динамический вывод
function renderProjects(projectsToShow, limit = 4) {
  projectsList.textContent = "";

  projectsToShow.slice(0, limit).forEach((project) => {
    const card = createProjectCard(project);
    projectsList.appendChild(card);
  });
}

// 09. Фильтр по категории
function filterProjects(projectsToFilter, category = "all") {
  if (category === "all") {
    return projectsToFilter;
  }
  return projectsToFilter.filter((project) => project.category === category);
}

// 10. Фильтр по технологии
function filterByTechnology(projectsToFilter, technology = "all") {
  if (technology === "all") {
    return projectsToFilter;
  }
  return projectsToFilter.filter((project) =>
    project.technologies.includes(technology),
  );
}

// 11. Сортировка (на копии массива)
function sortProjects(projectsToSort, sortBy = "default") {
  const sorted = [...projectsToSort]; //<-- Spread (...) копирует элементы projectsToSort в новый массив sorted

  if (sortBy === "title-asc") {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "title-desc") {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  } else if (sortBy === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "year") {
    sorted.sort((a, b) => b.year - a.year);
  }

  return sorted;
}

// 12. Счётчик
function updateCounter(count) {
  const shown = Math.min(count, limit);
  countElement.textContent =
    "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}

// 14. Empty State и кнопка «Показать ещё»
function updateEmptyState(projectsToCheck) {
  emptyState.classList.toggle("hidden", projectsToCheck.length > 0);
  showMoreButton.classList.toggle("hidden", limit >= projectsToCheck.length);
}

// 15. Единое обновление интерфейса
function updateProjects() {
  const byCategory = filterProjects(projects, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTechnology, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// 13. Показать ещё
function showMore() {
  limit += 4;
  updateProjects();
}

// Обработчики событий
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    category = button.dataset.category;
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreButton.addEventListener("click", showMore);

updateProjects();

// lab 13 =================================================================================================

// 03-04. Поиск по названию, описанию и технологиям
function searchProjects(projectsToSearch, query = "") {
  const text = query.trim().toLowerCase();

  return projectsToSearch.filter(
    (project) =>
      project.title.toLowerCase().includes(text) ||
      project.description.toLowerCase().includes(text) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(text)),
  );
}

// 02. Поле поиска и кнопка очистки
const searchInput = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

// 05. Поиск в едином обновлении
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = 4;
  updateProjects();
});

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = 4;
  updateProjects();
  searchInput.focus();
});

updateProjects();

// 06. Элементы формы
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#contact-email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#contact-phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#contact-service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");
const messageCounter = document.querySelector("#message-counter");
const agreementInput = document.querySelector("#contact-agreement");
const agreementError = document.querySelector("#agreement-error");
const formFeedback = document.querySelector("#form-feedback");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// 08. Имя
function validateName() {
  const value = nameInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Введите имя";
  } else if (value.length < 2 || value.length > 50) {
    message = "Имя должно содержать от 2 до 50 символов";
  } else if (!nameRe.test(value)) {
    message = "Имя может содержать только буквы, пробел и дефис";
  }

  return showResult(nameInput, nameError, message);
}

// 09. Email
function validateEmail() {
  const value = emailInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Введите email";
  } else if (!emailRe.test(value)) {
    message = "Введите корректный email, например student@example.com";
  }

  return showResult(emailInput, emailError, message);
}

// 10. Телефон
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  let message = "";

  if (phone === "") {
    message = "Введите номер телефона";
  } else if (!phoneRe.test(phone)) {
    message = "Номер должен быть в формате +996 и 9 цифр";
  }

  return showResult(phoneInput, phoneError, message);
}

// 12. Услуга, сообщение, согласие
function validateService() {
  const message = serviceSelect.value === "" ? "Выберите услугу" : "";
  return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let message = "";

  if (length < 10) {
    message = "Сообщение должно содержать минимум 10 символов";
  } else if (length > 500) {
    message = "Сообщение не должно быть длиннее 500 символов";
  }

  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  const message = agreementInput.checked
    ? ""
    : "Необходимо согласие на обработку данных";
  return showResult(agreementInput, agreementError, message);
}

// 11. Маска телефона
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "");

  if (digits.startsWith("996")) {
    digits = digits.slice(3);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 9);

  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

  phoneInput.value = result;
});

// 12. Счётчик сообщения
messageInput.addEventListener("input", () => {
  messageCounter.textContent = messageInput.value.length + " / 500";
});

// Проверка при уходе с поля
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
serviceSelect.addEventListener("change", validateService);
agreementInput.addEventListener("change", validateAgreement);

function clearFormState() {
  const fields = [
    nameInput,
    emailInput,
    phoneInput,
    serviceSelect,
    messageInput,
    agreementInput,
  ];
  const errors = [
    nameError,
    emailError,
    phoneError,
    serviceError,
    messageError,
    agreementError,
  ];

  fields.forEach((field) => {
    field.classList.remove("valid", "invalid");
    field.removeAttribute("aria-invalid");
  });
  errors.forEach((error) => {
    error.textContent = "";
  });
  messageCounter.textContent = "0 / 500";
}

// 07 и 13. Отправка формы
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPhoneValid = validatePhone();
  const isServiceValid = validateService();
  const isMessageValid = validateMessage();
  const isAgreementValid = validateAgreement();

  const isFormValid =
    isNameValid &&
    isEmailValid &&
    isPhoneValid &&
    isServiceValid &&
    isMessageValid &&
    isAgreementValid;

  if (!isFormValid) {
    formFeedback.classList.remove("success");
    formFeedback.classList.add("error");
    formFeedback.textContent = "Исправьте ошибки в форме и попробуйте снова.";
    return;
  }

  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  console.log(data);
  console.log("Согласие:", formData.get("agreement"));

  formFeedback.classList.remove("error");
  formFeedback.classList.add("success");
  formFeedback.textContent =
    "Спасибо, " +
    data.name +
    "! Сообщение обработано локально, без отправки на сервер.";

  contactForm.reset();
  clearFormState();
});

// 14. Кнопка «Заказать» выбирает услугу в форме
function orderService(serviceValue) {
  serviceSelect.value = serviceValue;
  contactForm.scrollIntoView({ behavior: "smooth", block: "start" });
  nameInput.focus({ preventScroll: true });
}
