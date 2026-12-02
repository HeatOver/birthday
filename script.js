
const cat = document.getElementById("cat");

const catPositions = [
  { left: "70%", top: "45%", size: "90px" },
  { left: "52%", top: "49%", size: "110px" },
  { left: "30%", top: "53%", size: "160px" }
];

const scene2CatPositions = [
  { left: "25%", top: "75%", size: "180px" },
  { left: "20%", top: "65%", size: "120px" },
  { left: "63%", top: "63%", size: "120px" },
];

const scene3CatPositions = [
  { left: "65%", top: "60%", size: "100px" },
  { left: "66%", top: "50%", size: "90px" }
];

const scene3ArrivalPositions = [
  { left: "23%", top: "85%", size: "125px" },
  { left: "25%", top: "67%", size: "135px" }
];

const scene4CatPositions = [
  { left: "23%", top: "72%", size: "135px" },
  { left: "30%", top: "50%", size: "100px" }
];

let currentPosition = 0;

function teleportCat() {
  // Fade out the walking cat
  cat.style.opacity = "0";

  setTimeout(() => {
    if (currentPosition < catPositions.length - 1) {
      currentPosition++;

      cat.style.left = catPositions[currentPosition].left;
      cat.style.top = catPositions[currentPosition].top;
      cat.style.width = catPositions[currentPosition].size;

      cat.style.opacity = "1";

      setTimeout(teleportCat, 3000);
    } else {
      // Change walking cat to sitting cat
      cat.src = "assets/characters/catsit.png";

      // Sitting cat position and size
      cat.style.left = "20%";
      cat.style.top = "53%";
      cat.style.width = "200px";

      cat.style.opacity = "1";

      // Show dialogue after 2 seconds
      setTimeout(() => {
        document.getElementById("dialogBox").style.display = "flex";
      }, 2000);
    }
  }, 500);
}

function startGame() {
  const board = document.getElementById("welcomeBoard");
  const button = document.getElementById("startButton");

  board.classList.add("exit");
  button.classList.add("exit");

  board.addEventListener("animationend", function() {
    board.style.display = "none";
    button.style.display = "none";

    cat.style.display = "block";
    cat.style.left = catPositions[0].left;
    cat.style.top = catPositions[0].top;
    cat.style.width = catPositions[0].size;
    cat.style.opacity = "1";

    setTimeout(teleportCat, 3000);
  }, { once: true });
}

let dialogueIndex = 0;
let currentDialogues = dialogues;


function nextDialog() {
  if (dialogueIndex < currentDialogues.length - 1) {
    dialogueIndex++;

    document.getElementById("dialogName").textContent =
      currentDialogues[dialogueIndex].name;

    document.getElementById("dialogText").textContent =
      currentDialogues[dialogueIndex].text;

  } else {
    if (currentDialogues === scene2Dialogues) {
      finishScene2Dialogue();

    } else if (currentDialogues === scene3Dialogues) {
      finishScene3Dialogue();

    } else if (currentDialogues === scene3SittingDialogues) {
  const dialogBox = document.getElementById("dialogBox");
  
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";
    showParcelPuzzle();
  }, 500);

    } else if (currentDialogues === parcelUnlockedDialogues) {
  const dialogBox = document.getElementById("dialogBox");
  const scene = document.querySelector(".welcome");

  // 1. Fade out dialogue and sitting cat
  dialogBox.style.opacity = "0";
  cat.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // 2. Fade out the entire scene
    scene.style.opacity = "0";

    setTimeout(() => {

      // 3. Hide the sitting cat
      cat.style.display = "none";

      // 4. Change background to Scene 4
      scene.style.backgroundImage =
        'url("assets/backgrounds/scene4.png")';

      // 5. Fade in Scene 4
      scene.style.opacity = "1";

      setTimeout(() => {
  startScene4Sequence();
        }, 1000);

    }, 1000);

  }, 500);

  } else if (currentDialogues === scene4Dialogues) {
  startScene4Ending();
  
  } else if (currentDialogues === startingDialogues) {
  const dialogBox = document.getElementById("dialogBox");

  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    const button = document.getElementById("continueButton");

    button.style.display = "block";

    setTimeout(() => {
      button.style.opacity = "1";
    }, 50);

  }, 500);

  } else if (currentDialogues === memoryEndingDialogues) {
  startScene5();

  } else if (currentDialogues === scene5Dialogues) {
  startScene6();

  } else if (currentDialogues === scene6Dialogues) {
  startScene6Ending();

  } else if (currentDialogues === scene6EndingDialogues) {
  startScene6Standing();

  } else if (currentDialogues === scene6StandingDialogues) {
  startScene6Cake();

  } else if (currentDialogues === scene6CakeDialogues) {
  startGameEnding();

    } else {
      transitionToNextScene();
    }
  }
}

function transitionToNextScene() {
  const dialogBox = document.getElementById("dialogBox");
  const scene = document.querySelector(".welcome");
  const snake = document.getElementById("snake");

  // 1. Hide the first dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // 2. Fade out Scene 1
    scene.style.opacity = "0";

    setTimeout(() => {

      // 3. Load Scene 2 background
      scene.style.backgroundImage =
        'url("assets/backgrounds/scene2.png")';

      // 4. Prepare walking cat
      currentPosition = 0;

      cat.src = "assets/characters/catwalking.png";
      cat.style.left = scene2CatPositions[0].left;
      cat.style.top = scene2CatPositions[0].top;
      cat.style.display = "block";
      cat.style.width = scene2CatPositions[0].size;
      cat.style.opacity = "1";

      // Hide snake
      snake.style.display = "none";
      snake.style.opacity = "0";

      // 5. Show Scene 2
      scene.style.opacity = "1";

      // 6. Cat walks to its second position
      setTimeout(() => {
        cat.style.left = scene2CatPositions[1].left;
        cat.style.top = scene2CatPositions[1].top;

        // 7. Wait 3 seconds after cat reaches its position
        setTimeout(() => {

          // 8. Snake appears
          snake.style.display = "block";

          setTimeout(() => {
            snake.style.opacity = "1";

            // 9. Show dialogue after snake appears
            setTimeout(() => {
              dialogueIndex = 0;
              currentDialogues = scene2Dialogues;

              document.getElementById("dialogName").textContent =
                scene2Dialogues[0].name;

              document.getElementById("dialogText").textContent =
                scene2Dialogues[0].text;

              dialogBox.style.opacity = "0";
              dialogBox.style.display = "flex";

              setTimeout(() => {
                dialogBox.style.opacity = "1";
              }, 50);

            }, 1200);

          }, 50);

        }, 3000);

      }, 1000);

    }, 1000);

  }, 500);
}

function finishScene2Dialogue() {
  const dialogBox = document.getElementById("dialogBox");

  // Fade out dialogue box
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Start cat movement AFTER dialogue disappears
    moveCatToNextPosition(2);

  }, 500);
}

function moveCatToNextPosition(positionIndex) {

  // Stop when there are no more positions
  if (positionIndex >= scene2CatPositions.length) {
  // Wait 3 seconds after the cat reaches its final position
  setTimeout(() => {
    // Fade out the snake
    const snake = document.getElementById("snake");
    snake.style.opacity = "0";
    // Wait for snake fade-out, then hide it
    setTimeout(() => {
      snake.style.display = "none";
      // Change cat to sitting image
      cat.src = "assets/characters/catsit.png";

// Sitting cat's independent position and size
cat.style.left = "60%";
cat.style.top = "60%";
cat.style.width = "100px";

// Show new dialogue after sitting cat appears
setTimeout(() => {
  dialogueIndex = 0;
  currentDialogues = scene3Dialogues;

  document.getElementById("dialogName").textContent =
    currentDialogues[0].name;

  document.getElementById("dialogText").textContent =
    currentDialogues[0].text;

  const dialogBox = document.getElementById("dialogBox");
  dialogBox.style.opacity = "0";
  dialogBox.style.display = "flex";

  setTimeout(() => {
    dialogBox.style.opacity = "1";
  }, 50);

}, 1000);

    }, 800);
  }, 3000);

  return;
}

  const position = scene2CatPositions[positionIndex];

  cat.style.left = position.left;
  cat.style.top = position.top;
  cat.style.width = position.size;

  // Wait for movement to finish, then move to the next position
  setTimeout(() => {
    moveCatToNextPosition(positionIndex + 1);
  }, 1500);
}

function showScene3SittingDialogue() {
  setTimeout(() => {

    dialogueIndex = 0;
    currentDialogues = scene3SittingDialogues;

    const dialogBox = document.getElementById("dialogBox");
    const dialogName = document.getElementById("dialogName");
    const dialogText = document.getElementById("dialogText");

    dialogName.textContent = currentDialogues[0].name;
    dialogText.textContent = currentDialogues[0].text;

    dialogBox.style.display = "flex";
    dialogBox.style.opacity = "0";

    setTimeout(() => {
      dialogBox.style.opacity = "1";
    }, 50);

  }, 1000);
}

function finishScene3Dialogue() {
  const dialogBox = document.getElementById("dialogBox");

  // 1. Fade out dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // 2. Prepare walking cat at first position
    cat.src = "assets/characters/catwalking.png";

    cat.style.transition = "none";

    cat.style.left = scene3CatPositions[0].left;
    cat.style.top = scene3CatPositions[0].top;
    cat.style.width = scene3CatPositions[0].size;

    cat.style.display = "block";
    cat.style.opacity = "0";

    // 3. Fade in cat
    setTimeout(() => {
      cat.style.transition = "opacity 0.5s ease";
      cat.style.opacity = "1";

      // 4. Wait 2 seconds before moving
      setTimeout(() => {

        // 5. Move to second position
        cat.style.transition =
          "left 1s ease, top 1s ease, width 1s ease, opacity 0.5s ease";

        cat.style.left = scene3CatPositions[1].left;
        cat.style.top = scene3CatPositions[1].top;
        cat.style.width = scene3CatPositions[1].size;

        // 6. Wait until movement finishes
        setTimeout(() => {

         // 7. Fade out cat
cat.style.opacity = "0";

// 8. Wait for cat to disappear
setTimeout(() => {

  // 9. Fade out current background
  const scene = document.querySelector(".welcome");
  scene.style.opacity = "0";

  setTimeout(() => {

    // 10. Change background to Scene 3
    scene.style.backgroundImage =
      'url("assets/backgrounds/scene3.png")';

    // 11. Fade in new background
    scene.style.opacity = "1";

    // 12. Wait for the new background to appear
setTimeout(() => {

  // 13. Prepare walking cat at first position
  cat.src = "assets/characters/catwalking.png";

  cat.style.transition = "none";

  cat.style.left = scene3ArrivalPositions[0].left;
  cat.style.top = scene3ArrivalPositions[0].top;
  cat.style.width = scene3ArrivalPositions[0].size;

  cat.style.display = "block";
  cat.style.opacity = "0";

  // 14. Fade in walking cat
  setTimeout(() => {

    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "1";

    // 15. Wait 2 seconds at first position
    setTimeout(() => {

      // 16. Fade out at first position
cat.style.opacity = "0";

setTimeout(() => {

  // 17. Instantly change to second position
  cat.style.transition = "none";

  cat.style.left = scene3ArrivalPositions[1].left;
  cat.style.top = scene3ArrivalPositions[1].top;
  cat.style.width = scene3ArrivalPositions[1].size;

  // 18. Fade back in at second position
  setTimeout(() => {
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "1";
  }, 50);

}, 500);

    // Wait 1 second at second position
setTimeout(() => {

  // Fade out walking cat
  cat.style.opacity = "0";

  // Change to sitting cat after fade-out
  setTimeout(() => {

    cat.src = "assets/characters/catsit.png";

    // Sitting cat's independent position and size
    cat.style.left = "25%";
    cat.style.top = "60%";
    cat.style.width = "130px";

    // Fade in sitting cat
    cat.style.transition = "opacity 0.5s ease";

    setTimeout(() => {
      cat.style.opacity = "1";
      showScene3SittingDialogue();
    }, 50);

  }, 500);

}, 2000);

    }, 2000);

  }, 100);

}, 1000);

  }, 1000);

}, 500);

        }, 2000);

      }, 2000);

    }, 100);

  }, 500);
}


// Show the parcel PIN puzzle
function showParcelPuzzle() {
  const puzzle = document.getElementById("parcelPuzzle");
  const inputs = document.querySelectorAll(".pin-digit");

  inputs.forEach(input => {
    input.value = "";
  });

  document.getElementById("pinMessage").textContent = "";

  puzzle.style.display = "flex";

  // Let the player tap the first box to open the mobile keyboard.
}

// Automatically move between PIN boxes
const pinInputs = document.querySelectorAll(".pin-digit");

pinInputs.forEach((input, index) => {

  input.addEventListener("input", () => {
    input.value = input.value.replace(/[^0-9]/g, "").slice(-1);

    if (input.value && index < pinInputs.length - 1) {
      pinInputs[index + 1].focus();
    }
  });

  input.addEventListener("keydown", (event) => {

    if (event.key === "Backspace" && !input.value && index > 0) {
      pinInputs[index - 1].focus();
    }

    if (event.key === "Enter") {
      checkParcelPin();
    }

  });

});

// Check the parcel PIN
function checkParcelPin() {
  let enteredPin = "";

  pinInputs.forEach(input => {
    enteredPin += input.value;
  });

  const message = document.getElementById("pinMessage");

  if (enteredPin.length !== 4) {
    message.textContent = "Enter all 4 digits!";
    return;
  }

  if (enteredPin === "0319") {

  // Hide the PIN puzzle
  document.getElementById("parcelPuzzle").style.display = "none";

  // Load the new dialogues
  currentDialogues = parcelUnlockedDialogues;
  dialogueIndex = 0;

  const dialogBox = document.getElementById("dialogBox");
  const dialogName = document.getElementById("dialogName");
  const dialogText = document.getElementById("dialogText");

  dialogName.textContent = currentDialogues[0].name;
  dialogText.textContent = currentDialogues[0].text;

  // Show the dialogue box
  dialogBox.style.display = "flex";
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.opacity = "1";
  }, 50);

  } else {
    message.textContent = "Wrong PIN! Try again.";

    pinInputs.forEach(input => {
      input.value = "";
    });

    pinInputs[0].focus();
  }
}

function startScene4Sequence() {
  const scene = document.querySelector(".welcome");

  // Prepare walking cat at position 1
  cat.src = "assets/characters/catwalking.png";

  cat.style.transition = "none";
  cat.style.left = scene4CatPositions[0].left;
  cat.style.top = scene4CatPositions[0].top;
  cat.style.width = scene4CatPositions[0].size;

  cat.style.display = "block";
  cat.style.opacity = "0";

  // Fade in at position 1
  setTimeout(() => {
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "1";

    // Wait 2 seconds at position 1
    setTimeout(() => {

      // Fade out
      cat.style.opacity = "0";

      setTimeout(() => {

        // Teleport to position 2
        cat.style.transition = "none";
        cat.style.left = scene4CatPositions[1].left;
        cat.style.top = scene4CatPositions[1].top;
        cat.style.width = scene4CatPositions[1].size;

        // Fade back in
        setTimeout(() => {
          cat.style.transition = "opacity 0.5s ease";
          cat.style.opacity = "1";

          // Stay at position 2 for 2 seconds
          setTimeout(() => {

            // Shake the entire scene
            scene.classList.add("scene-shake");

            // Shake for exactly 2 seconds
            setTimeout(() => {

              scene.classList.remove("scene-shake");

              // Hide the cat
              cat.style.opacity = "0";
              cat.style.display = "none";

              // Immediately show black screen
              scene.style.backgroundImage = "none";
              scene.style.backgroundColor = "#000000";

              // Show Scene 4 dialogue box
setTimeout(() => {
  currentDialogues = scene4Dialogues;
  dialogueIndex = 0;

  const dialogBox = document.getElementById("dialogBox");

  document.getElementById("dialogName").textContent =
    currentDialogues[0].name;

  document.getElementById("dialogText").textContent =
    currentDialogues[0].text;

  dialogBox.style.display = "flex";
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.opacity = "1";
  }, 50);

}, 500);

            }, 2000);

          }, 2000);

        }, 50);

      }, 500);

    }, 2000);

  }, 100);
}

function startScene4Ending() {
  const scene = document.querySelector(".welcome");
  const dialogBox = document.getElementById("dialogBox");

  // Keep the background black
  document.body.style.backgroundColor = "#000000";
  scene.style.backgroundColor = "#000000";

  // Fade out previous dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Fade out the scene
    scene.style.opacity = "0";

    setTimeout(() => {

      // Show starting.png over black
      scene.style.backgroundColor = "#000000";
      scene.style.backgroundImage =
        'url("assets/backgrounds/starting.png")';

      scene.style.opacity = "1";

      // Keep starting.png visible for 1 second
      setTimeout(() => {

        // Fade starting.png out
        scene.style.opacity = "0";

        setTimeout(() => {

          // Return to completely black
          scene.style.backgroundImage = "none";
          scene.style.backgroundColor = "#000000";
          scene.style.opacity = "1";

          // Show new dialogue
          setTimeout(() => {
            showStartingDialogues();
          }, 500);

        }, 1000);

      }, 3000);

    }, 1000);

  }, 500);
}

function showStartingDialogues() {
  currentDialogues = startingDialogues;
  dialogueIndex = 0;

  const dialogBox = document.getElementById("dialogBox");

  document.getElementById("dialogName").textContent =
    currentDialogues[0].name;

  document.getElementById("dialogText").textContent =
    currentDialogues[0].text;

  dialogBox.style.display = "flex";
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.opacity = "1";
  }, 50);
}

// Images shown after pressing CONTINUE
const storyImages = [
  {
    src: "assets/memory/image1.jpg",
    left: "50%",
    top: "50%",
    width: "250px"
  },
  {
    src: "assets/memory/image2.jpg",
    left: "50%",
    top: "50%",
    width: "250px"
  },
  {
    src: "assets/memory/image3.jpg",
    left: "50%",
    top: "50%",
    width: "250px"
  },

  {
    src: "assets/memory/image4.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },

  {
    src: "assets/memory/image5.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image6.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image7.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image8.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image9.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image10.jpg",
    left: "50%",
    top: "50%",
    width: "230px"
  },
  {
    src: "assets/memory/image11.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image12.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image13.jpg",
    left: "50%",
    top: "45%",
    width: "220px"
  },
  {
    src: "assets/memory/image14.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image15.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image16.jpg",
    left: "50%",
    top: "47%",
    width: "280px"
  },
  {
    src: "assets/memory/image17.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image18.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image19.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image20.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image21.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image22.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image23.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image24.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image25.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image26.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image27.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image28.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image29.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image30.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image31.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image32.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image33.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image34.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image35.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image36.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image37.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image38.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image39.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
    src: "assets/memory/image40.jpg",
    left: "50%",
    top: "50%",
    width: "280px"
  },
  {
  src: "assets/memory/lastimage.jpg",
  left: "50%",
  top: "50%",
  width: "280px",
  fadeDuration: 5000
  }

];

function startMemoryEnding() {
  const scene = document.querySelector(".welcome");
  const cat = document.getElementById("cat");
  const image = document.getElementById("storyImage");
  const button = document.getElementById("continueButton");
  const dialogBox = document.getElementById("dialogBox");

  // Hide the final memory image and Continue button
  image.style.opacity = "0";
  button.style.display = "none";
  dialogBox.style.display = "none";

  // Prepare Scene 4 background
  scene.style.opacity = "0";
  scene.style.backgroundImage =
    'url("assets/backgrounds/scene4.png")';

  // Prepare sitting cat
  cat.src = "assets/characters/catsit.png";
  cat.style.transition = "opacity 1s ease";
  cat.style.left = "25%";
  cat.style.top = "60%";
  cat.style.width = "130px";
  cat.style.display = "block";
  cat.style.opacity = "0";

  // Show background and cat together
  setTimeout(() => {
    scene.style.opacity = "1";
    cat.style.opacity = "1";
  }, 50);

  // Wait 2 seconds, then show new dialogue
  setTimeout(() => {
    currentDialogues = memoryEndingDialogues;
    dialogueIndex = 0;

    document.getElementById("dialogName").textContent =
      currentDialogues[0].name;

    document.getElementById("dialogText").textContent =
      currentDialogues[0].text;

    dialogBox.style.display = "flex";
    dialogBox.style.opacity = "0";

    setTimeout(() => {
      dialogBox.style.opacity = "1";
    }, 50);

  }, 2050);
}

let currentStoryImage = -1;

function startImageSequence() {
  const image = document.getElementById("storyImage");
  const button = document.getElementById("continueButton");

  const currentImage = storyImages[currentStoryImage];
  const fadeOutTime = currentImage?.fadeDuration || 500;

  // Fade out current image
  image.style.transition = `opacity ${fadeOutTime}ms ease`;
  image.style.opacity = "0";

  setTimeout(() => {

    currentStoryImage++;

    const nextImage = storyImages[currentStoryImage];

    if (!nextImage) {
      button.style.display = "none";
      return;
    }

    const isLastImage =
      currentStoryImage === storyImages.length - 1;

    const fadeInTime = nextImage.fadeDuration || 500;

    if (isLastImage) {
      button.style.display = "none";
    }

    image.style.left = nextImage.left;
    image.style.top = nextImage.top;
    image.style.width = nextImage.width;

    image.style.transition = `opacity ${fadeInTime}ms ease`;

    image.onload = () => {
      image.style.opacity = "1";

      if (isLastImage) {

        // Keep final image visible for 3 seconds
        setTimeout(() => {

          // Fade out final image
          image.style.opacity = "0";

          // Wait for fade-out to finish
          setTimeout(() => {
            startMemoryEnding();
          }, fadeInTime);

        }, 3000);
      }
    };

    image.src = nextImage.src;

  }, fadeOutTime);
}

function startScene5() {
  const scene = document.querySelector(".welcome");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out the dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Hide the previous sitting cat
    cat.style.opacity = "0";

    // Fade out Scene 4
    scene.style.opacity = "0";

    setTimeout(() => {

      // Change the background to Scene 5
      scene.style.backgroundImage =
        'url("assets/backgrounds/scene5.png")';

      // Fade Scene 5 in
      scene.style.opacity = "1";

      // Wait for Scene 5 to appear
      setTimeout(() => {

        // Prepare sitting cat
        cat.src = "assets/characters/catsit.png";
        cat.style.transition = "none";
        cat.style.left = "25%";
        cat.style.top = "60%";
        cat.style.width = "130px";
        cat.style.display = "block";
        cat.style.opacity = "0";

        // Fade in the sitting cat
        setTimeout(() => {
          cat.style.transition = "opacity 0.8s ease";
          cat.style.opacity = "1";

          // Show the new dialogue after the cat appears
          setTimeout(() => {
            currentDialogues = scene5Dialogues;
            dialogueIndex = 0;

            document.getElementById("dialogName").textContent =
              currentDialogues[0].name;

            document.getElementById("dialogText").textContent =
              currentDialogues[0].text;

            dialogBox.style.display = "flex";
            dialogBox.style.opacity = "0";

            setTimeout(() => {
              dialogBox.style.opacity = "1";
            }, 50);

          }, 1000);

        }, 50);

      }, 1000);

    }, 1000);

  }, 500);
}


function startScene6() {
  const scene = document.querySelector(".welcome");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out the dialogue and current scene
  dialogBox.style.opacity = "0";
  scene.style.opacity = "0";

  setTimeout(() => {

    dialogBox.style.display = "none";

    // Change background to Scene 6
    scene.style.backgroundImage =
      'url("assets/backgrounds/scene6.png")';

    // Prepare Aarav's thinking image
    cat.src = "assets/characters/aaravthinking.png";
    cat.style.display = "block";
    cat.style.left = "20%";
    cat.style.top = "40%";
    cat.style.width = "220px";

    // Both fade in together
    scene.style.transition = "opacity 1s ease";
    cat.style.transition = "opacity 1s ease";

    scene.style.opacity = "1";
    cat.style.opacity = "1";

    setTimeout(() => {
  runScene6CharacterSequence();
}, 3000);

  }, 1000);
}

function runScene6CharacterSequence() {
  const cat = document.getElementById("cat");

  const characters = [
    {
      src: "assets/characters/aaravshocked.png",
      left: "20%",
      top: "40%",
      width: "220px"
    },
    {
      src: "assets/characters/aaravcrying.png",
      left: "16%",
      top: "40%",
      width: "220px"
    }
  ];

  let index = 0;

  function showNextCharacter() {
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "0";

    setTimeout(() => {
      const character = characters[index];

      cat.onload = () => {
        cat.style.opacity = "1";

        if (index === characters.length - 1) {
          setTimeout(() => {
            showScene6Dialogue();
          }, 500);
        } else {
          setTimeout(() => {
            index++;
            showNextCharacter();
          }, 3000);
        }
      };

      cat.style.left = character.left;
      cat.style.top = character.top;
      cat.style.width = character.width;
      cat.src = character.src;

    }, 500);
  }

  showNextCharacter();
}

function showScene6Dialogue() {
  const dialogBox = document.getElementById("dialogBox");

  currentDialogues = scene6Dialogues;
  dialogueIndex = 0;

  document.getElementById("dialogName").textContent =
    currentDialogues[0].name;

  document.getElementById("dialogText").textContent =
    currentDialogues[0].text;

  dialogBox.style.display = "flex";
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.opacity = "1";
  }, 50);
}

function startScene6Ending() {
  const cat = document.getElementById("cat");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out the current dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Fade out crying Aarav
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "0";

    setTimeout(() => {

      // Change to hiding Aarav
      cat.onload = () => {
        cat.style.opacity = "1";

        // Show the new dialogue after the image fades in
        setTimeout(() => {
          currentDialogues = scene6EndingDialogues;
          dialogueIndex = 0;

          document.getElementById("dialogName").textContent =
            currentDialogues[0].name;

          document.getElementById("dialogText").textContent =
            currentDialogues[0].text;

          dialogBox.style.display = "flex";
          dialogBox.style.opacity = "0";

          setTimeout(() => {
            dialogBox.style.opacity = "1";
          }, 50);

        }, 500);
      };

      cat.src = "assets/characters/aaravhiding.png";

      // Independent position and size for hiding Aarav
      cat.style.left = "20%";
      cat.style.top = "40%";
      cat.style.width = "220px";

    }, 500);

  }, 500);
}

function startScene6Standing() {
  const cat = document.getElementById("cat");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out current dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Fade out hiding Aarav
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "0";

    setTimeout(() => {

      // Change to standing Aarav
      cat.onload = () => {
        cat.style.opacity = "1";

        // Show new dialogue after image fades in
        setTimeout(() => {
          currentDialogues = scene6StandingDialogues;
          dialogueIndex = 0;

          document.getElementById("dialogName").textContent =
            currentDialogues[0].name;

          document.getElementById("dialogText").textContent =
            currentDialogues[0].text;

          dialogBox.style.display = "flex";
          dialogBox.style.opacity = "0";

          setTimeout(() => {
            dialogBox.style.opacity = "1";
          }, 50);

        }, 500);
      };

      cat.src = "assets/characters/aaravstanding.png";

      // Independent position and size
      cat.style.left = "20%";
      cat.style.top = "40%";
      cat.style.width = "250px";

    }, 500);

  }, 500);
}

function startScene6Cake() {
  const cat = document.getElementById("cat");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {
    dialogBox.style.display = "none";

    // Fade out standing Aarav
    cat.style.transition = "opacity 0.5s ease";
    cat.style.opacity = "0";

    setTimeout(() => {

      // Change to cake image
      cat.onload = () => {
        cat.style.opacity = "1";

        // Wait 3 seconds after cake appears
        setTimeout(() => {
          currentDialogues = scene6CakeDialogues;
          dialogueIndex = 0;

          document.getElementById("dialogName").textContent =
            currentDialogues[0].name;

          document.getElementById("dialogText").textContent =
            currentDialogues[0].text;

          dialogBox.style.display = "flex";
          dialogBox.style.opacity = "0";

          setTimeout(() => {
            dialogBox.style.opacity = "1";
          }, 50);

        }, 3000);
      };

      cat.src = "assets/characters/cake.png";

      // Cake position and size â€” adjust these later
      cat.style.left = "11%";
      cat.style.top = "50%";
      cat.style.width = "250px";

    }, 500);

  }, 500);
}

function startGameEnding() {
  const scene = document.querySelector(".welcome");
  const dialogBox = document.getElementById("dialogBox");

  // Fade out the dialogue
  dialogBox.style.opacity = "0";

  setTimeout(() => {

    // Remove everything from the scene
    scene.innerHTML = "";

    // Make the screen completely black
    scene.style.backgroundImage = "none";
    scene.style.backgroundColor = "#000000";
    scene.style.opacity = "1";

    // Wait 4 seconds before playing the video
    setTimeout(() => {

      const video = document.createElement("video");

      video.src =
        "assets/videos/InShot_20261203_013907688.mp4";

      video.style.position = "absolute";
      video.style.width = "100%";
      video.style.height = "100%";
      video.style.left = "0";
      video.style.top = "0";
      video.style.objectFit = "contain";
      video.style.backgroundColor = "#000000";

      video.autoplay = true;
      video.playsInline = true;
      video.controls = false;
      video.preload = "auto";

      scene.appendChild(video);

      // When the video finishes, restart the game
      video.onended = () => {
        window.location.reload();
      };

      // Try to play the video
      video.play().catch(() => {
        // Show controls if the browser blocks autoplay
        video.controls = true;
      });

    }, 4000);

  }, 500);
}