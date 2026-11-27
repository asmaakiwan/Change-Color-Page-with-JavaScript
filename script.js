let colorB = document.getElementById("colorB");
let colorP = document.getElementById("colorP");
colorB.addEventListener("input", function () {
  document.body.style.backgroundColor = colorB.value;
});

colorP.addEventListener("input", function () {
  const paragraph = document.querySelector(".MyParagrph p");
  if (paragraph) {
    paragraph.style.backgroundColor = colorP.value;
  }
});
