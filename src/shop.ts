// ==========================================
// Крок 1: Створення типів товарів
// ==========================================

// Базовий тип для товару
type BaseProduct = {
    id: number;
    name: string;
    price: number;
    description?: string; // Опціональне поле
};

// Специфічний тип: Електроніка
type Electronics = BaseProduct & {
    category: 'electronics';
    warrantyPeriod: number; // у місяцях
    brand: string;
};

// Специфічний тип: Одяг
type Clothing = BaseProduct & {
    category: 'clothing';
    size: 'S' | 'M' | 'L' | 'XL';
    material: string;
};

// Специфічний тип: Книги (додано для демонстрації гнучкості)
type Book = BaseProduct & {
    category: 'book';
    author: string;
    pages: number;
};

// ==========================================
// Крок 2: Створення функцій для пошуку та фільтрації
// ==========================================

/**
 * Функція пошуку товару за ID.
 * Використовує Generic T, що розширює BaseProduct.
 * Це дозволяє повертати конкретний тип товару, а не просто BaseProduct.
 */
const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
    return products.find(product => product.id === id);
};

/**
 * Функція фільтрації товарів за максимальною ціною.
 */
const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
    return products.filter(product => product.price <= maxPrice);
};

// ==========================================
// Крок 3: Створення кошика
// ==========================================

// Тип елемента кошика (Generic)
type CartItem<T> = {
    product: T;
    quantity: number;
};

/**
 * Додавання товару в кошик.
 * Якщо товар вже є, збільшуємо кількість. Якщо немає - додаємо новий запис.
 */
const addToCart = <T extends BaseProduct>(
    cart: CartItem<T>[],
    product: T,
    quantity: number
): CartItem<T>[] => {
    // Перевірка на коректність вхідних даних
    if (quantity <= 0) {
        console.error("Кількість товару повинна бути більше 0");
        return cart;
    }

    // Перевіряємо, чи є вже такий товар у кошику
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);

    if (existingItemIndex !== -1) {
        // Якщо товар є, створюємо новий масив з оновленою кількістю (імутабельність)
        return cart.map((item, index) => 
            index === existingItemIndex 
                ? { ...item, quantity: item.quantity + quantity }
                : item
        );
    }

    // Якщо товару немає, додаємо його в кінець масиву
    return [...cart, { product, quantity }];
};

/**
 * Підрахунок загальної вартості кошика.
 */
const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
};

// ==========================================
// Крок 4: Використання функцій (Демонстрація)
// ==========================================

console.log("--- Створення тестових даних ---");

// Масив електроніки
const phones: Electronics[] = [
    { id: 1, name: "iPhone 15", price: 40000, category: 'electronics', warrantyPeriod: 12, brand: "Apple" },
    { id: 2, name: "Samsung S24", price: 38000, category: 'electronics', warrantyPeriod: 24, brand: "Samsung" },
    { id: 3, name: "Xiaomi Note", price: 10000, category: 'electronics', warrantyPeriod: 12, brand: "Xiaomi" }
];

// Масив одягу
const tshirts: Clothing[] = [
    { id: 10, name: "T-Shirt Basic", price: 500, category: 'clothing', size: "M", material: "Cotton" },
    { id: 11, name: "Jeans", price: 1500, category: 'clothing', size: "L", material: "Denim" }
];

console.log("\n--- Тестування пошуку (Generics) ---");
// TypeScript автоматично розуміє, що foundPhone - це Electronics | undefined
const foundPhone = findProduct(phones, 2); 
console.log("Знайдений телефон:", foundPhone?.name); // Виведе: Samsung S24

// А тут він розуміє, що foundShirt - це Clothing | undefined
const foundShirt = findProduct(tshirts, 10);
console.log("Знайдена футболка:", foundShirt?.material); // Виведе: Cotton

console.log("\n--- Тестування фільтрації ---");
const cheapPhones = filterByPrice(phones, 30000);
console.log("Телефони дешевше 30000:", cheapPhones.map(p => p.name)); // Xiaomi Note

console.log("\n--- Тестування кошика ---");
// Створюємо кошик для змішаних товарів (використовуємо BaseProduct або Union Type)
// Щоб покласти в один кошик і одяг, і телефони, типізуємо його як BaseProduct
let myCart: CartItem<BaseProduct>[] = [];

// Додаємо товари (використовуємо ! assertion, бо ми знаємо, що товари знайдені для тесту)
if (foundPhone) {
    myCart = addToCart(myCart, foundPhone, 1);
    console.log(`Додано: ${foundPhone.name}`);
}

if (foundShirt) {
    myCart = addToCart(myCart, foundShirt, 2); // 2 футболки
    console.log(`Додано: ${foundShirt.name} (2 шт)`);
}

// Спроба додати ще один такий самий телефон (перевірка групування)
if (foundPhone) {
    myCart = addToCart(myCart, foundPhone, 1);
    console.log(`Додано ще один: ${foundPhone.name}`);
}

console.log("\nВміст кошика:");
console.log(JSON.stringify(myCart, null, 2));

const total = calculateTotal(myCart);
console.log(`\nЗагальна вартість: ${total} грн`);