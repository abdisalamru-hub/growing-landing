const profileName = document.querySelector("#profile-name");

if (profileName) {
  const name = "Чынгыз";
  const job = "Веб-разработчик";
  const city = "Бишкек";
  let age = 18;
  const isStudent = true;

  console.log("Имя:", name);
  console.log("Профессия:", job);
  console.log("Возраст:", age);
  console.log("Студент:", isStudent);

  profileName.textContent = name;
  document.querySelector("#profile-job").textContent = job;
  document.querySelector("#profile-city").textContent = "Город: " + city;
  document.querySelector("#profile-about").textContent =
    "Мне " + age + " лет, я учусь и осваиваю веб-разработку.";

  const doneProjects = 3;
  const newProjects = 2;
  const months = 4;

  const totalProjects = doneProjects + newProjects;
  const leftToGoal = 10 - totalProjects;
  const hours = months * 40;
  const average = totalProjects / months;
  const rest = totalProjects % 2;

  console.log("Завершено проектов:", doneProjects);
  console.log("Добавлено новых:", newProjects);
  console.log("Всего проектов:", totalProjects);
  console.log("Осталось до цели:", leftToGoal);
  console.log("Часов обучения:", hours);
  console.log("Среднее за", months, "месяцев:", average);
  console.log("Остаток от деления", totalProjects, "на 2:", rest);

  let counter = 5;
  console.log("Начало:", counter);
  counter += 2;
  console.log("После += 2:", counter);
  counter -= 1;
  console.log("После -= 1:", counter);
  counter++;
  console.log("После ++:", counter);
  counter--;
  console.log("После --:", counter);

  const strFive = "5";
  const numFromStr = Number(strFive);
  const strFromNum = String(totalProjects);
  console.log("Number('5') + 2:", numFromStr + 2);
  console.log("String(totalProjects):", strFromNum, typeof strFromNum);

  document.querySelector("#stat-done").textContent = doneProjects;
  document.querySelector("#stat-total").textContent = totalProjects;
  document.querySelector("#stat-average").textContent = average;
  document.querySelector("#stat-hours").textContent = hours;
  document.querySelector("#stat-rest").textContent = rest;

  const projectName = "Growing Landing";

  console.log("Длина имени:", name.length);
  console.log("Название проекта:", projectName.toUpperCase());
  console.log("Профессия:", job.toLowerCase());

  const sentence1 = "Меня зовут " + name + ". Я " + job.toLowerCase() + ".";
  const sentence2 = `Я ${name}, работаю над проектом ${projectName} в городе ${city}.`;
  console.log("Конкатенация:", sentence1);
  console.log("Шаблонная строка:", sentence2);

  const concatEl = document.querySelector("#sentence-concat");
  console.log("Текст до изменения:", concatEl.textContent);
  concatEl.textContent = sentence1;
  document.querySelector("#sentence-template").textContent = sentence2;

  console.log("typeof имени:", typeof name);
  console.log("typeof возраста:", typeof age);
  console.log("typeof статуса:", typeof isStudent);
  console.log("'5' + 2:", "5" + 2);
}

//7 lab
const projectTypeSelect = document.querySelector("#projectType");

if (projectTypeSelect) {
  let developerName = "Чынгыз";
  let age = 20;
  let projectsCount = 5;
  let experience = 8;
  let userRole = "student";
  let isRegistered = true;
  let basePrice = 10000;

  let level;
  if (projectsCount < 0) {
    level = "Некорректное количество проектов!";
  } else if (projectsCount === 0) {
    level = "Нет проектов";
  } else if (projectsCount <= 2) {
    level = "Новичок";
  } else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
  } else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
  } else {
    level = "Опытный разработчик";
  }

  let adultText;
  if (age >= 18) {
    adultText = "Совершеннолетний";
  } else {
    adultText = "Несовершеннолетний";
  }

  let canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
  let juniorText;
  if (projectsCount < 0) {
    juniorText = "Невозможно определить (ошибка данных)";
  } else if (canBeJunior) {
    juniorText = "Может претендовать на Junior";
  } else {
    juniorText = "Пока не может претендовать на Junior";
  }

  document.querySelector("#l1-projects").textContent = projectsCount;
  document.querySelector("#l1-experience").textContent = experience;
  document.querySelector("#l1-age").textContent = age;
  document.querySelector("#l1-level").textContent = level;
  document.querySelector("#l1-adult").textContent = adultText;
  document.querySelector("#l1-junior").textContent = juniorText;

  let hasAccess =
    isRegistered &&
    age >= 18 &&
    (userRole === "student" || userRole === "teacher");
  let accessText;
  if (!isRegistered) {
    accessText = "Доступ запрещён: сначала зарегистрируйтесь!";
  } else if (age < 18) {
    accessText = "Доступ запрещён: только с 18 лет!";
  } else if (hasAccess) {
    accessText = "Доступ к проектам разрешён";
  } else {
    accessText = "Доступ запрещён: нужен статус student или teacher";
  }

  let discountPercent;
  if (userRole === "student") {
    discountPercent = 30;
  } else if (userRole === "teacher") {
    discountPercent = 20;
  } else {
    discountPercent = 0;
  }

  let basePriceText;
  let discountPercentText;
  let discountSumText;
  let discountFullText;
  let finalPriceText;
  if (basePrice < 0) {
    basePriceText = "Некорректная стоимость!";
    discountPercentText = "—";
    discountSumText = "—";
    discountFullText = "—";
    finalPriceText = "—";
  } else {
    let discountSum = (basePrice * discountPercent) / 100;
    let finalPrice = basePrice - discountSum;
    basePriceText = basePrice + " сом";
    discountPercentText = discountPercent + "%";
    discountSumText = discountSum + " сом";
    discountFullText = discountPercent + "% (" + discountSum + " сом)";
    finalPriceText = finalPrice + " сом";
  }

  let isRegisteredText = isRegistered ? "Да" : "Нет";

  document.querySelector("#l2-role").textContent = userRole;
  document.querySelector("#l2-registered").textContent = isRegisteredText;
  document.querySelector("#l2-age").textContent = age;
  document.querySelector("#l2-price").textContent = basePriceText;
  document.querySelector("#l2-access").textContent = accessText;
  document.querySelector("#l2-percent").textContent = discountPercentText;
  document.querySelector("#l2-sum").textContent = discountSumText;
  document.querySelector("#l2-final").textContent = finalPriceText;

  let projectType = projectTypeSelect.value;
  let categoryName;
  let categoryDescription;
  let categoryExample;

  switch (projectType) {
    case "web":
      categoryName = "Веб-сайт";
      categoryDescription = "Создание сайтов и веб-приложений";
      categoryExample = "Интернет-магазин";
      break;
    case "mobile":
      categoryName = "Мобильное приложение";
      categoryDescription = "Приложения для смартфонов";
      categoryExample = "Приложение доставки";
      break;
    case "game":
      categoryName = "Игра";
      categoryDescription = "Разработка компьютерных игр";
      categoryExample = "2D-платформер";
      break;
    case "design":
      categoryName = "UX/UI дизайн";
      categoryDescription = "Дизайн интерфейсов";
      categoryExample = "Макет в Figma";
      break;
    case "other":
      categoryName = "Другое";
      categoryDescription = "Другие цифровые проекты";
      categoryExample = "Собственный проект";
      break;
    default:
      categoryName = "Категория не найдена";
      categoryDescription = "—";
      categoryExample = "—";
  }

  document.querySelector("#l3-name").textContent = categoryName;
  document.querySelector("#l3-description").textContent = categoryDescription;
  document.querySelector("#l3-example").textContent = categoryExample;

  let projectStatus = projectsCount >= 5 ? "Завершён" : "В разработке";

  document.querySelector("#c-name").textContent = developerName;
  document.querySelector("#c-age").textContent =
    age + " лет (" + adultText.toLowerCase() + ")";
  document.querySelector("#c-adult").textContent = adultText;
  document.querySelector("#c-projects").textContent = projectsCount;
  document.querySelector("#c-level").textContent = level;
  document.querySelector("#c-experience").textContent = experience + " мес.";
  document.querySelector("#c-junior").textContent = juniorText;
  document.querySelector("#c-category").textContent = categoryName;
  document.querySelector("#c-description").textContent = categoryDescription;
  document.querySelector("#c-example").textContent = categoryExample;
  document.querySelector("#c-access").textContent = accessText;
  document.querySelector("#c-price").textContent = basePriceText;
  document.querySelector("#c-discount").textContent = discountFullText;
  document.querySelector("#c-final").textContent = finalPriceText;
  document.querySelector("#c-status").textContent = projectStatus;
}
