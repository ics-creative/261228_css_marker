const addBranch = document.querySelector("#add-branch");
const extraBranch = document.querySelector("#extra-branch");
const bikeSteps = document.querySelector(".bike-share .branch");
const initialBikeSteps = bikeSteps.cloneNode(true);

function updateBikeSteps() {
  const list = initialBikeSteps.cloneNode(true);
  if (addBranch.checked) {
    const unlockStep = list.children[1];
    unlockStep.before(extraBranch.content.cloneNode(true));
  }
  bikeSteps.replaceChildren(...list.childNodes);
}

addBranch.addEventListener("change", updateBikeSteps);
updateBikeSteps();
