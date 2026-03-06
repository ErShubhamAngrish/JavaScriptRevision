const transactions = [
  { id: 1, category: "food", amount: 100 },
  { id: 2, category: "travel", amount: 200 },
  { id: 3, category: "food", amount: 150 },
  { id: 4, category: "shopping", amount: 300 },
  { id: 5, category: "travel", amount: 100 },
];

const result = {};

for (const transaction of transactions) {
  const category = transaction.category;
  const amount = transaction.amount;
  if (result[category]) {
    result[category] += amount;
  } else {
    result[category] = amount;
  }
}

console.log(result);
