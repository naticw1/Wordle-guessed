import { message, getWords, showMessage } from "./readTextFile.js";

//DOM variables
const inputFile = document.querySelector(".input-file");
const outputFile = document.querySelector(".text-file");

//Wordle words
let text = "";
// const pattern = "b g g g g ";
// const endWord = "AMPLY";
inputFile.addEventListener("change", handleFileInput);

// const words = await getWords();

// wordleHandle(words, pattern, endWord.toLowerCase());

function createRegExpr(paternLetters, endWord) {
  //marks the begging of the regular expression
  let regExp = "^";

  //getting pattern-array reg expression
  paternLetters.forEach((letter, i) => {
    if (letter === "g") {
      regExp += endWord[i];
    } else {
      regExp += ".";
    }
  });
  // to mark end of the word
  regExp += "$";
  return RegExp(regExp);
}

function wordleHandle(words, pattern, endWord) {
  //variables
  const greens = []; // right letters in the right place
  const yellows = []; // no in the right position
  const blacks = new Set(); //letters that are not in word
  const patternSplited = pattern.trim().split(" ");
  console.log(patternSplited);
  console.log(endWord);

  //1: fill the colors of letters
  patternSplited.forEach((p, i) => {
    if (p === "g") {
      greens[i] = endWord[i];
    } else if (p === "y") {
      // note position and leter as a pair
      yellows.push({ letter: endWord[i], index: i });
    } else if (p === "b") {
      blacks.add(endWord[i]);
    }
  });
  console.log("1:");
  console.log(yellows, greens, blacks);

  //2: delete from blacks letters that are yellow or green
  yellows.forEach((y) => {
    // if (blacks.has(y)) {
    //   blacks.delete(y);
    // }
    blacks.delete(y.letter);
  });

  greens.forEach((y) => {
    if (blacks.has(y)) {
      blacks.delete(y);
    }
  });
  console.log("2:");
  console.log(yellows, greens, blacks);

  const regExp = createRegExpr(patternSplited, endWord);

  //3: filtering
  const result = words.filter((word) => {
    if (!word) return false;
    if (!regExp.test(word)) return false;
    if (word.length !== 5) {
      console.log("not right length");
      return false;
    }
    // yellows.forEach((y) => {
    //   if (!word.includes(y.letter)) return false;
    //   if (word[y.index] === y.letter) return false;
    // });
    for (const y of yellows) {
      if (!word.includes(y.letter)) return false;
      if (word[y.index] === y.letter) return false;
    }

    blacks.forEach((b) => {
      if (word.includes(b)) return false;
    });

    return true;
  });
  console.log(`Regular expression is ${regExp}`);
  console.log("Words that possibly used:", result);
}

// main func
async function runWordleFirstWord(pattern, endWord) {
  const words = await getWords();
  wordleHandle(words, pattern, endWord.toLowerCase());
}

runWordleFirstWord(pattern, endWord);

//------For uploading file------ (if user wants to upload his own file )
function handleFileInput(event) {
  const file = event.target.files[0];
  outputFile.textContent = "";
  message.textContent = "";
  if (!file) {
    showMessage("File does not exist, please try again", "error");
  }

  const fileReader = new FileReader();

  //this is asyn handling
  fileReader.onload = () => {
    outputFile.textContent = fileReader.result;
    text = fileReader.result;

    const words = text
      .trim()
      .split(/\r?\n/)
      .map((w) => w.toLowerCase());
    // console.log(text);

    //e.g.: wordle-words, 'g b b g g', 'dough'
    wordleHandle(words, pattern, endWord.toLowerCase());
  };

  fileReader.onerror = () => {
    showMessage("error of oppening the file", "error");
  };
  fileReader.readAsText(file);

  //this is mistake because of asyn loading
  // console.log(fileReader.result);
}
