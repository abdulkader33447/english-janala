document.getElementById("footer").style.display = "block";

document.getElementById("navbar").style.display = "none";

document.getElementById("faq").style.display = "none";

document.getElementById("learn-vocab").style.display = "none";

document.getElementById("cards-container").style.display = "none";

document.getElementById("no-words").style.display = "none";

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

    document.getElementById("footer").style.display = "block";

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
const vocabButton = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => loadBtn(data.data))
    .catch((error) => console.log("error:", error));
};

const loadBtn = (lessonName) => {
  const btnContainer = document.getElementById("btn-container");

  btnContainer.innerHTML = "";

  lessonName.forEach((btn) => {
    const button = document.createElement("button");
    button.id = `btn-${btn.id}`;

    button.innerHTML = `<i class="fa-solid fa-book-open mt-[5px]"></i> Lesson-${btn.level_no}`;
    button.classList.add("btn", "btn-outline", "btn-primary");

    button.addEventListener("click", function () {
      loadWords(btn.level_no);
    }); 

    btnContainer.appendChild(button);

    document.getElementById("cards-container").style.display = "block";
  });
};

// loadBtn()

//------load words when clicked lesson btn--------
const loadWords = (level) => {
  fetch(`https://openapi.programming-hero.com/api/level/${level}`)
    .then((res) => res.json())
    .then((data) => {
      const clickedBtn=document.getElementById(`btn-${level}`)
      console.log(clickedBtn)
      displayWords(data.data)
    })
    .catch((error) => console.log("error:", error));
};

const displayWords = (words) => {
  const cardsContainer = document.getElementById("cards-container");

  cardsContainer.innerHTML = "";

  if (words.length == 0) {
    // console.log("hello");
    displayWords.innerHTML = `
<div class="">
        <img src="assets/alert-error.png" alt="">
        <p class=" text-[10px] text-[#79716B] mb-3">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h3 class=" text-xl font-semibold">নেক্সট Lesson এ যান</h3>
      </div>
`;
    return;
  }

  cardsContainer.className = "grid grid-cols-3 gap-4 p-4";

  document.getElementById("initial-text").style.display = "none";

  words.forEach((word) => {
    // console.log(word);

    const cardsDiv = document.createElement("div");

    cardsDiv.innerHTML = `
   <div class="grid grid-cols-2">
    <div id="" class="p-5  rounded-lg w-96 h-56 bg-base-100 card-xl">
        <div class="">
          <div class="hover:bg-[#1A91FF1A] p-2 rounded-lg">
            <div class="flex flex-col gap-3 items-center mb-7">
              <h2 class="card-title">${word.word}</h2>
            <p>mining/pronunciation</p>
            <h2 class="card-title text-base">${word.meaning}/${word.pronunciation}</h2>
            </div>
            <div class="justify-between  card-actions">
              <i id="info" class="fa-solid fa-circle-info p-2 bg-[#1A91FF1A] rounded-lg cursor-pointer"></i>
              <i class="fa-solid fa-volume-high p-2 bg-[#1A91FF1A] rounded-lg cursor-pointer"></i>
            </div>
          </div>
        </div>
     </div>
   </div>
    `;

    cardsContainer.appendChild(cardsDiv);
  });
};
const loadLessonWord = () => {
  console.log("level");
};

vocabButton();
// displayWords();

// words()
