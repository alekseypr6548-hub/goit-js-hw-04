/**
 * Объект profile описывает профиль игрока на платформе
 * и содержит методы для управления его данными.
 */
const profile = {
  // Свойства объекта (исходные данные игрока)
  username: "Jacob",
  playTime: 300,

  /**
   * 1. Метод изменяет имя пользователя в профиле.
   * @param {String} newName - Новое имя игрока
   */
  changeUsername(newName) {
    // Используем ключевое слово this, чтобы обратиться к свойству username
    // именно этого объекта (profile), и перезаписываем его значением newName.
    // По условию метод ничего не возвращает (нет оператора return).
    this.username = newName;
  },

  /**
   * 2. Метод увеличивает общее время, проведенное в игре.
   * @param {Number} hours - Количество часов, которое нужно добавить
   */
  updatePlayTime(hours) {
    // Обращаемся к свойству playTime текущего объекта через this
    // и прибавляем к нему переданное число hours (аналог this.playTime = this.playTime + hours).
    // По условию метод ничего не возвращает.
    this.playTime += hours;
  },

  /**
   * 3. Метод формирует и возвращает информационную строку о профиле.
   * @returns {String} - Строка формата "<Username> has <amount> active hours!"
   */
  getInfo() {
    // Используем шаблонную строку (обратные кавычки ``) и интерполяцию ${...},
    // чтобы подставить актуальные значения this.username и this.playTime в текст.
    return `${this.username} has ${this.playTime} active hours!`;
  },
};

// --- БЛОК ПРОВЕРКИ ---

// Выводим исходную информацию о профиле
console.log(profile.getInfo()); // "Jacob has 300 active hours!"

// Меняем имя пользователя на "Marco" и проверяем результат
profile.changeUsername("Marco");
console.log(profile.getInfo()); // "Marco has 300 active hours!"

// Добавляем 20 часов к игровому времени (300 + 20 = 320) и проверяем результат
profile.updatePlayTime(20);
console.log(profile.getInfo()); // "Marco has 320 active hours!"
