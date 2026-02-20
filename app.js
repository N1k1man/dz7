const orders = [
  {
    id: 1,

    customer: "Jhon",

    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },

      { name: "Мышь", price: 1500, quantity: 2 },
    ],
  },

  {
    id: 2,

    customer: "Alan",

    items: [
      { name: "Телефон", price: 30000, quantity: 1 },

      { name: "Чехол", price: 1000, quantity: 3 },
    ],
  },

  {
    id: 3,

    customer: "Jane",

    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },

      { name: "Монитор", price: 12000, quantity: 1 },
    ],
  },
];

var totalIncome = 0;
var maxSum = 0;
var topCustomer = "";
var products = {};

for (var order of orders) {
  var sum = 0;

  for (var index in order.items) {
    var item = order.items[index];
    sum += item.price * item.quantity;

    if (products[item.name]) {
      products[item.name] += item.quantity;
    } else {
      products[item.name] = item.quantity;
    }
  }

  totalIncome += sum;

  if (sum > maxSum) {
    maxSum = sum;
    topCustomer = order.customer;
  }

  console.log("Клиент " + order.customer + " купил товар на сумму: " + sum);
}

console.log("Общий доход магазина: " + totalIncome);
console.log("Самая большая покупка у клиента " + topCustomer + ": " + maxSum);

console.log("Список проданных товаров и их количество:");
for (var productName in products) {
  console.log(productName + ": " + products[productName]);
}

var maxQuantity = 0;
var popularProduct = "";

for (var productName in products) {
  if (products[productName] > maxQuantity) {
    maxQuantity = products[productName];
    popularProduct = productName;
  }
}

console.log(
  "Самый популярный товар: " +
    popularProduct +
    " (количество: " +
    maxQuantity +
    ")"
);


