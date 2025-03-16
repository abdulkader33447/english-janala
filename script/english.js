// document.getElementById("navbar").style.display = "none";
// document.getElementById("faq").style.display = "none";
// document.getElementById("learn-vocab").style.display = "none";



// --------login--------
document.getElementById("login-btn").addEventListener("click", () => {
  const accountName = document.getElementById("input-name").value;
  const pin = document.getElementById("pin").value.trim();
  const convertedPin = parseInt(pin);
  if (!accountName) {
    alert("enter your name");
    return;
  }
  if (convertedPin === 123456) {
    alert("login successful");
    document.getElementById("banner").style.display = "none";
    document.getElementById("navbar").style.display = "block";
    document.getElementById("faq").style.display = "block";
    document.getElementById("learn-vocab").style.display = "block";

    // console.log("hello");
  } else {
    alert("enter valid pin");
  }
});

// -------faq--------
document.getElementById("btn-faq").addEventListener("click", () => {
  document.getElementById("faq").scrollIntoView({ behavior: "smooth" });
});
// ---------vocab------------
document.getElementById("btn-learn").addEventListener("click", () => {
  document.getElementById("learn-vocab").scrollIntoView({ behavior: "smooth" });
});

//-------------- dynamic btn-------------
function vocabButton() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => loadBtn(data.data))
    .catch((error) => console.log("error:", error));
}


const loadBtn = (lessonName) => {
  // console.log(lessonName)
  const btnContainer = document.getElementById("btn-container");

  for (let btn of lessonName) {
    // console.log(btn)
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
    <button id="btn-${btn.id}" class="btn btn-outline btn-primary">${btn.lessonName}</button>
    `;
    //---- append the element-----
    btnContainer.append(btnDiv);
  }
};
// loadBtn()
vocabButton();
