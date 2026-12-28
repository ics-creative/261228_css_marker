const pickupOption = document.querySelector("#add-branch");
const steps = document.querySelector(".branch");
const pickup = document.querySelector("#pickup").content.firstElementChild.cloneNode(true);
const regularSteps = [...steps.children];
const checkIn = regularSteps[0];
const movementTiming = { duration: 280, easing: "ease-out" };
let animations = [];
let highlightTimer;

/**
 * チェックボックスの状態に応じて送迎項目を追加・削除する。
 * @param {boolean} [highlight=false] - 既存の項目と枠をアニメーションさせ、番号を強調するかどうか。
 */
function updatePickupStep(highlight = false) {
  const previousHeight = highlight ? steps.getBoundingClientRect().height : 0;
  const previousTops = highlight
    ? regularSteps.map((step) => step.getBoundingClientRect().top)
    : [];

  // 連続操作では画面上の位置を取得してから、前のアニメーションを解除する。
  animations.forEach((animation) => animation.cancel());
  regularSteps.forEach((step) => step.classList.remove("shifting"));
  animations = [];
  clearTimeout(highlightTimer);
  checkIn.classList.remove("renumbered");

  // 送迎項目を出し入れすると、親子の番号はブラウザーが振り直す。
  if (pickupOption.checked) {
    steps.prepend(pickup);
  } else {
    pickup.remove();
  }

  if (highlight) {
    const nextHeight = steps.getBoundingClientRect().height;
    const offsets = regularSteps.map((step, index) =>
      previousTops[index] - step.getBoundingClientRect().top
    );
    animations.push(steps.animate(
      [{ height: `${previousHeight}px` }, { height: `${nextHeight}px` }],
      movementTiming,
    ));

    regularSteps.forEach((step, index) => {
      step.classList.add("shifting");
      const movement = step.animate(
        [{ transform: `translateY(${offsets[index]}px)` }, { transform: "translateY(0)" }],
        movementTiming,
      );
      movement.onfinish = () => step.classList.remove("shifting");
      animations.push(movement);
    });

    // チェックインと最初の小項目に注目してもらう。
    checkIn.classList.add("renumbered");
    highlightTimer = setTimeout(() => checkIn.classList.remove("renumbered"), 1000);
  }
}

pickupOption.addEventListener("change", () => updatePickupStep(true));
updatePickupStep();
