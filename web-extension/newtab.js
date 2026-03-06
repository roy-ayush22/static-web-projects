// clock part
const updateClock = () => {
  const time = new Date();

  const hours = String(time.getHours());
  const minutes = String(time.getMinutes());
  document.getElementById("clock").innerText = `${hours}:${minutes}`;

  const data = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  document.getElementById("Date").textContent = data;
};

updateClock();
setInterval(updateClock, 1000);

// quotes part
let currentQuote = null;

const showQuote = (quote) => {
  currentQuote = quote;

  const block = document.getElementById("quote-block");

  block.style.animation = "none";
  block.offsetHeight;
  block.style.animation = "";

  document.getElementById("quote-text").textContent = `${quote.text}`;
  document.getElementById("quoto-author").textContent = `${quote.author}`;
};

showQuote(() => {
  showQuote(getRandomQuote());
});

// refresh button
document.getElementById("refresh-btn").addEventListener("click", showQuote);

showQuote();