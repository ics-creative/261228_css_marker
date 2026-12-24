const pickupOption = document.querySelector("#add-branch");
const steps = document.querySelector(".branch");
const pickupStep = document.querySelector("#pickup").content;
const regularSteps = [...steps.children];

function updatePickupStep() {
  const items = regularSteps.map((step) => step.cloneNode(true));
  if (pickupOption.checked) {
    items.unshift(pickupStep.cloneNode(true));
  }
  steps.replaceChildren(...items);
}

pickupOption.addEventListener("change", updatePickupStep);
updatePickupStep();
