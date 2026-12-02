/*
 Функция вычисляет среднесуточное количество потребленных калорий.
 @param {Array} days - Массив объектов формата { day: "monday", calories: 3010 }
 @returns {Number} - Среднее количество калорий или 0, если массив пуст
 */

function calcAverageCalories(days) {
  // 1. Проверяем, не пустой ли массив нам передали.
  // Если длина массива (days.length) равна 0, сразу возвращаем 0,
  // чтобы избежать деления на ноль (в JavaScript 0 / 0 вернет NaN).
  if (days.length === 0) {
    return 0;
  }

  // 2. Создаем переменную-счетчик для накопления общей суммы калорий за все дни.
  let totalCalories = 0;

  // 3. Перебираем массив объектов days с помощью цикла for...of.
  // На каждой итерации в переменную day записывается один объект (например, { day: "monday", calories: 3010 }).
  for (const day of days) {
    // Обращаемся к свойству calories текущего объекта через точку (day.calories)
    // и прибавляем его значение к общей сумме.
    totalCalories += day.calories;
  }

  // 4. Вычисляем среднее значение: делим общую сумму калорий на количество дней (длину массива)
  // и возвращаем результат.
  return totalCalories / days.length;
}

// --- БЛОК ПРОВЕРКИ ---

// Сумма: 22260 / 7 дней = 3180
console.log(
  calcAverageCalories([
    { day: "monday", calories: 3010 },
    { day: "tuesday", calories: 3200 },
    { day: "wednesday", calories: 3120 },
    { day: "thursday", calories: 2900 },
    { day: "friday", calories: 3450 },
    { day: "saturday", calories: 3280 },
    { day: "sunday", calories: 3300 }
  ])
); // 3180

// Сумма: 15890 / 7 дней = 2270
console.log(
  calcAverageCalories([
    { day: "monday", calories: 2040 },
    { day: "tuesday", calories: 2270 },
    { day: "wednesday", calories: 2420 },
    { day: "thursday", calories: 1900 },
    { day: "friday", calories: 2370 },
    { day: "saturday", calories: 2280 },
    { day: "sunday", calories: 2610 }
  ])
); // 2270

// Массив пустой (длина 0) -> срабатывает условие if и возвращается 0
console.log(
  calcAverageCalories([])
); // 0
