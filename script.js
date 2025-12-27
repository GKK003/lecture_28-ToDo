let day = document.querySelector(".day");
let hour = document.querySelector(".hour");
let form = document.getElementById("form");
let input = document.getElementById("input");
let btn = document.getElementById("btn");
let newList = document.getElementById("newList");

function getCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(1, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  return `Today At ${hours}:${minutes}`;
}

form.addEventListener("submit", (el) => {
  el.preventDefault();
  if (input.value.trim() === "") return;

  let div2 = document.createElement("div");
  div2.classList.add("div_2");

  let div3 = document.createElement("div");
  div3.classList.add("div_3");

  const p = document.createElement("p");
  p.textContent = input.value;

  const p1 = document.createElement("p");
  p1.textContent = getCurrentTime();

  p1.classList.add("p1");
  p.classList.add("p2");

  div3.appendChild(p);
  div3.appendChild(p1);

  const checkbox = document.createElement("img");
  checkbox.classList.add("check_box");
  checkbox.src = "./images/akar-icons_circle (1).png";

  let isChecked = false;

  checkbox.addEventListener("click", () => {
    isChecked = !isChecked;

    if (isChecked) {
      checkbox.src = "./images/akar-icons_circle.png";
    } else {
      checkbox.src = "./images/akar-icons_circle (1).png";
    }
  });

  const removeBtn = document.createElement("button");
  removeBtn.classList.add("remove_btn");

  const img = document.createElement("img");
  img.src = "./images/akar-icons_trash-can.png";
  removeBtn.appendChild(img);

  removeBtn.addEventListener("click", () => {
    div2.remove();
  });

  let div4 = document.createElement("div");
  div4.style.display = "flex";
  div4.style.alignItems = "center";
  div4.style.gap = "10px";

  div4.appendChild(checkbox);
  div4.appendChild(removeBtn);

  div2.appendChild(div3);
  div2.appendChild(div4);
  newList.appendChild(div2);

  input.value = "";
});
