const buttons = document.querySelectorAll("button");
const inputBox = document.getElementById("custom-color");

buttons.forEach((button) => {
  button.style.backgroundColor = button.innerText
    .toLowerCase()
    .replace(/\s+/g, "");
});

const changeColor = () => {
  for (let i = 0; i < buttons.length; i++) {
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const color = button.innerText.toLowerCase();
        document.body.style.backgroundColor = color;
      });
    });
  }
};

buttons.forEach((button) => {
  button.addEventListener("click", changeColor);
});

inputBox.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    const color = inputBox.value.toLowerCase().replace(/\s+/g, "");
    document.body.style.backgroundColor = color;
    inputBox.value = "";
  }
});
