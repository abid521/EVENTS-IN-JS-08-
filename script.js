// let btn = document.querySelector("#myBtn");

// btn.onmouseover = () => {
//   console.log("i was hovered");
// };

// btn.onclick = () => {
//   console.log("i was clicked");
// };

// btn.ondblclick = () => {
//   console.log("i was dbl clicked");
// };

// btn.onclick = (e) => {
//   console.log(e);
// };

// let btn = document.querySelector("#myBtn");

// btn.addEventListener("click", (evt) => {
//   console.log("i was clicked");
//   console.log(evt);

// });

// let btn = document.querySelector("#myBtn");

// let func = (evt) => {
//   console.log("i was clicked");
// };

// btn.addEventListener("click", func);

// btn.removeEventListener("click", func);

// by one method

// let btn = document.querySelector("#myBtn");

// let currMode = "light";

// btn.addEventListener("click", () => {

//   if (currMode === "light") {

//     currMode = "dark";

//     document.body.style.backgroundColor = "black";

//   } else {

//     currMode = "light";

//     document.body.style.backgroundColor = "white";
//   }
//   console.log(currMode);
// });

// by some changes

let btn = document.querySelector("#myBtn");

let currMode = "light";

let body = document.querySelector("body");

btn.addEventListener("click", () => {
  if (currMode === "light") {
    currMode = "dark";

    body.classList.add("dark");
    body.classList.remove("light");
  } else {
    currMode = "light";

    body.classList.add("light");
    body.classList.remove("dark");
  }
  console.log(currMode);
});
