function createAccount() {

    let fullName = document.getElementById("fullname").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let email = document.getElementById("email").value.trim();
    let address = document.getElementById("address").value.trim();
    let deposit = document.getElementById("deposit").value.trim();
    let pin = document.getElementById("pin").value.trim();
    let confirmPin = document.getElementById("confirmPin").value.trim();

    if (
        fullName === "" ||
        mobile === "" ||
        email === "" ||
        address === "" ||
        deposit === "" ||
        pin === "" ||
        confirmPin === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    if (mobile.length !== 10) {
        alert("Mobile number must be 10 digits.");
        return;
    }

    if (pin.length !== 4) {
        alert("PIN must be exactly 4 digits.");
        return;
    }

    if (pin !== confirmPin) {
        alert("PIN does not match.");
        return;
    }

    alert("Account Created Successfully!");

    window.location.href = "dashboard.html";
}