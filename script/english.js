document.getElementById("navbar").style.display = "none";
document.getElementById("faq").style.display = "none";

// --------login--------
document.getElementById("login-btn").addEventListener("click", () => {
  const accountName = document.getElementById("input-name").value;
  const pin = document.getElementById("pin").value;
  const convertedPin = parseInt(pin);
  if (accountName === "") {
    alert("enter your name");
  }

  if (convertedPin === 123456) {
    // console.log("hello");
  } else {
    alert("enter valid pin");
  }
  document.getElementById('banner').style.display='none';
  document.getElementById("navbar").style.display = "block";
  alert('login successful')
});
