function countAddressChars(event) {
    var component = event.getSource();

    // Read the current text entered by the user
    var value = component.getSubmittedValue();

    if (value == null) {
        value = "";
    }

    var count = value.length;

    // Update the counter
    var counter = document.querySelector(".address-counter-normal");

    if (counter != null) {
        counter.textContent = count + " / 100";

        if (count >= 100) {
            counter.style.color = "red";
        } else {
            counter.style.color = "green";
        }
    }
}