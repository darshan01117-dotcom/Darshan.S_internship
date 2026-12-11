const welcomeMessage = document.querySelector("#welcome-message");
const changeButton = document.querySelector("#change-button");

changeButton.addEventListener("click", () => {
  welcomeMessage.textContent =
    "JavaScript changed this text successfully using the DOM!";
});
