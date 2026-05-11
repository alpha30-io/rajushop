const nameInput = document.getElementById("nameInput");
const greetingText = document.getElementById("greetingText");

nameInput.addEventListener("input", () => {
  const name = nameInput.value.trim();

  if (name.length === 0) {
    greetingText.textContent = "Hi, how are you?";
  } else {
    greetingText.textContent = `Hi ${name}, how are you?`;
  }
});
