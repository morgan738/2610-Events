const button = document.querySelector("button");
const div = document.querySelector("div");

div.addEventListener("click", () => {
  console.log("hello world");
});

//this is state
const fourOrMoreWords = [];
const threeOrLessWords = [];
//const wordBank = document.querySelector("#wordBank");
const fourOrMore = document.querySelector("#fourOrMore");
const lessThanFour = document.querySelector("#lessThanFour");

const render = () => {
  /* const html = words.map((ele) => {
    return `<li>${ele}</li>`;
  });
  wordBank.innerHTML = html.join(""); */
  const fourHtml = fourOrMoreWords.map((ele) => {
    return `<li>${ele}</li>`;
  });
  fourOrMore.innerHTML = fourHtml.join("");

  const threeHtml = threeOrLessWords.map((ele) => {
    return `<li>${ele}</li>`;
  });
  lessThanFour.innerHTML = threeHtml.join("");
};

const form = document.querySelector("#wordBankForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const word = data.get("word");
  if (word.length > 3) {
    fourOrMoreWords.push(word);
  } else {
    threeOrLessWords.push(word);
  }
  //console.log("Word bank --> ", words);
  form.reset();
  render();
});

const darkModeCheck = document.querySelector("#darkModeCheck");
darkModeCheck.addEventListener("click", () => {
  const darkModeOn = darkModeCheck.checked;
  const body = document.querySelector("body");

  if (darkModeOn) {
    body.classList.add("darkMode");
    body.classList.remove("lightMode");
  } else {
    body.classList.add("lightMode");
    body.classList.remove("darkMode");
  }
});
