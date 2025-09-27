const rootelm = document.querySelector("ul");
const btn = document.querySelector("span");

btn.addEventListener("click", (e) => {
  let value = e.target.previousElementSibling.value;
  createUI(value);
  e.target.previousElementSibling.value = "";
});

function createUI(val) {
  if (val === "") {
    alert("Please Add something");
  } else {
    let li = document.createElement("li");
    li.classList.add("card");
    li.draggable = true;
    li.innerText = val;

    rootelm.append(li);

    li.addEventListener("dragstart", handleDragStart);
    li.addEventListener("dragend", handleDragEnd);
    li.addEventListener("dragenter", handleDragEnter);
    li.addEventListener("dragleave", handleDragLeave);
    li.addEventListener("drop", handleDrop);
    li.addEventListener("dragover", handleDragOver);

    function handleDragStart(e) {
      e.target.style.opacity = 0.4;
      dragelm = this;

      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/html", this.innerText);
    }

    function handleDragEnd(e) {
      e.target.style.opacity = "";
    }

    function handleDragEnter(e) {
      this.classList.add("over");
    }

    function handleDragLeave(e) {
      this.classList.remove("over");
    }

    function handleDrop(e) {
      if (dragelm !== this) {
        dragelm.innerHTML = this.innerHTML;
        this.innerHTML = e.dataTransfer.getData("text/html");
      }
    }

    function handleDragOver(e) {
      if (e.preventDefault) {
        e.preventDefault();
      }
    }
  }
}
