const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

const api = "https://api.exchangerate-api.com/v4/latest/USD";

// Load currency options
fetch(api)
  .then(res => res.json())
  .then(data => {
    const currencies = Object.keys(data.rates);
    currencies.forEach(currency => {
      let option1 = document.createElement("option");
      let option2 = document.createElement("option");
      option1.value = option2.value = currency;
      option1.text = option2.text = currency;
      fromCurrency.add(option1);
      toCurrency.add(option2);
    });
    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  });

// Convert function
convertBtn.addEventListener("click", () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = parseFloat(amount.value);

  if (isNaN(amt) || amt <= 0) {
    result.innerText = "Please enter a valid amount!";
    return;
  }

  fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.rates[to];
      const converted = (amt * rate).toFixed(2);
      result.innerText = `${amt} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.innerText = "Error fetching rates!";
    });
});
