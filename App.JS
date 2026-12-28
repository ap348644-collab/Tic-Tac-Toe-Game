const boxes = document.querySelectorAll(".box");
const reset_btn = document.querySelector(".reset_btn");
const new_game = document.querySelector(".new-game");
const msg = document.querySelector(".msg");
const msg_container = document.querySelector(".msg-container");
let want = prompt("Enter 1 if you want 'X' or Enter 0 if you want 'O':");
let reset_want = want;
let count = 0;

const winPattern = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    count++;
    if (want == 1) {
      box.style.color = "#03045e";
      box.innerText = "X";
      want = 0;
    } else {
      box.style.color = "brown";
      box.innerText = "O";
      want = 1;
    }
    box.disabled = true;
    if (count === 9) {
      msg.innerText = `Game Draw`;
      msg_container.classList.remove("hide");
    }
    check_winner();
  });
});

const check_winner = () => {
  for (let pattern of winPattern) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showwinner(pos1val);
        disable_btn();
      }
    }
  }
};

const showwinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msg_container.classList.remove("hide");
};

const disable_btn = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enable_clear_btn = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

reset_btn.addEventListener("click", () => {
  count = 0;
  want = reset_want;
  msg_container.classList.add("hide");
  enable_clear_btn();
});
new_game.addEventListener("click", () => {
  count = 0;
  msg_container.classList.add("hide");
  enable_clear_btn();
  want = prompt("Enter 1 if you want 'X' or Enter 0 if you want 'O':");
});
