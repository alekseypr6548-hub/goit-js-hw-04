/*
  Функция проверяет, хватит ли места в контейнере для всех переданных товаров.
  @param {Object} products - Объект формата { названиеТовара: количество }
  @param {Number} containerSize - Максимальная вместимость контейнера
  @returns {Boolean} - true, если товары помещаются, иначе false
 */

// Объявляем функцию, которая принимает объект с товарами и вместимость контейнера
function isEnoughCapacity(products, containerSize) {
  // 1. Инициализируем счетчик. Используем let, так как значение будет меняться в цикле.
  // На старте в контейнере 0 товаров.
  let totalProducts = 0;

  // 2. Метод Object.values(products) извлекает из объекта только значения (числа)
  // и складывает их в обычный массив.
  // Например, из { apples: 2, grapes: 3, carrots: 1 } получится массив.
  const quantities = Object.values(products);

  // 3. Цикл for...of по очереди берет каждое число из массива quantities
  // и на каждом шаге (итерации) записывает его в константу quantity.
  for (const quantity of quantities) {
    // Прибавляем текущее количество товара к общей сумме.
    // Запись += эквивалентна записи: totalProducts = totalProducts + quantity
    totalProducts += quantity;
  }

  // 4. Сравниваем итоговую сумму с размером контейнера.
  // Оператор <= (меньше или равно) автоматически возвращает логическое значение:
  // true (если сумма меньше или равна вместимости) или false (если сумма больше).
  return totalProducts <= containerSize;
}

// --- БЛОК ПРОВЕРКИ ---

// Сумма: 2 + 3 + 1 = 6. 6 <= 8 -> true (поместится)
console.log(
  isEnoughCapacity({ apples: 2, grapes: 3, carrots: 1 }, 8)
); // true

// Сумма: 4 + 6 + 16 = 26. 26 <= 12 -> false (не поместится)
console.log(
  isEnoughCapacity({ apples: 4, grapes: 6, lime: 16 }, 12)
); // false

// Сумма: 1 + 5 + 3 = 9. 9 <= 14 -> true (поместится)
console.log(
  isEnoughCapacity({ apples: 1, lime: 5, tomatos: 3 }, 14)
); // true

// Сумма: 18 + 5 + 2 = 25. 25 <= 7 -> false (не поместится)
console.log(
  isEnoughCapacity({ apples: 18, potatos: 5, oranges: 2 }, 7)
); // false
