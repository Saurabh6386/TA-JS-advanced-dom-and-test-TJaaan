let additembtn = document.querySelector("form");
let rootelm = document.querySelector("ul");

let cardsArray = [
  //   { title: "Sport", content: "Play basketball"},
  //   { title: "Study", content: "Learn HTML" },
];

function createUI() {
  cardsArray.forEach((card, index) => {
    let li = document.createElement("li");
    li.setAttribute("id", index);
    let title = document.createElement("input");
    title.name = "title";
    let content = document.createElement("input");
    content.name = "content";
    title.value = card.title;
    content.value = card.content;

    li.addEventListener("keyup", (e) => {
      if (e.keyCode === 13) {
        let ind = e.target.parentElement.id;
        console.dir(e.target);
        let s = e.target;
        let n = e.target.name;
        cardsArray[ind][n] = s.value;
      }
    });

    li.append(title, content);
    rootelm.append(li);
  });
}

createUI();

function handleAddItem(event) {
  rootelm.innerHTML = "";
  event.preventDefault();
  let root = event.target.elements;
  let t = root.title.value;
  let c = root.content.value;
  cardsArray.push({ title: t, content: c });
  createUI();
}

additembtn.addEventListener("submit", handleAddItem);
