// document.getElementById("navbar").style.display = "none";
// document.getElementById("faq").style.display = "none";
// document.getElementById("learn-vocab").style.display = "none";
document.getElementById("cards-container").style.display = "none";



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
const vocabButton= ()=> {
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
    <button onclick="wordsCard(${btn.id})" id="btn-${btn.id}" class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open mt-[5px]"></i>${btn.lessonName}</button>
    `;
    //---- append the element-----
    btnContainer.append(btnDiv);
  }
};
// loadBtn()



// ----------load words when clicked lesson btn--------
const words=()=>{
  fetch(`https://openapi.programming-hero.com/api/level/`)
  .then((res)=>res.json())
  .then((data)=>console.log(data.data))
  .catch((error) => console.log("error:", error));
  
}
const wordsCard=(cards)=>{
  const carsContainer= document.getElementById('cards-container');
  for(let card of cards){

    const cardsDiv=document.createElement("div");
    cardsDiv.innerHTML=`
    <div id="card${card.id}" class="card w-96 bg-base-100 card-xl">
        <div class="card-body">
          <div class="hover:bg-[#1A91FF1A] p-5 rounded-lg">
            <div class="flex flex-col gap-3 items-center mb-7">
              <h2 class="card-title">Xlarge Card</h2>
            <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
            <h2 class="card-title">Xlarge Card</h2>
            </div>
            <div class="justify-between  card-actions">
              <i id="info" class="fa-solid fa-circle-info p-2 bg-[#1A91FF1A] rounded-lg cursor-pointer"></i>
              <i class="fa-solid fa-volume-high p-2 bg-[#1A91FF1A] rounded-lg cursor-pointer"></i>
            </div>
          </div>
        </div>
     </div>
    `;
carsContainer.append(cardsDiv)
    // console.log(card)
  }
}
words()

vocabButton();
// words()