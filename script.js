function selectEvent(eventName) {

  document.getElementById("event").value = eventName;

  document.getElementById("register").scrollIntoView({
    behavior: "smooth"
  });

}


document.getElementById("registrationForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
      document.getElementById("name").value.trim();

    const email =
      document.getElementById("email").value.trim();

    const selectedEvent =
      document.getElementById("event").value;

    const message =
      document.getElementById("message");


    if (
      name === "" ||
      email === "" ||
      selectedEvent === ""
    ) {

      message.textContent =
        "Please fill in all fields.";

      return;
    }


    message.textContent =
      "Registration successful! " +
      name +
      ", you registered for " +
      selectedEvent +
      ".";


    this.reset();

});