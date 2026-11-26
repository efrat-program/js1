 // ג חלק
let playAgain = true;

while (playAgain) {
  const num1 = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;
  let guess;
  let cancelled = false;

  while (true) {
    const input = prompt("נחשו מספר בין 1 ל-20:");
    guess = Number(input);
    attempts++;

    if (guess === num1) {
      break;
    } else if (guess > num1) {
      alert("גבוה מדי");
    } else {
      alert("נמוך מדי");
    }
  }

  if (!cancelled && guess === num1) {
    let rating;

    if (attempts <= 3) {
      rating = "מדהים!";
    } else if (attempts <= 6) {
      rating = "יפה מאוד";
    } else {
      rating = "אפשר לשפר";
    }

    const finalMessage = `${rating} ניחשת אחרי ${attempts} ניסיונות`;
    alert(finalMessage);
    console.log(finalMessage);
  }

  playAgain = confirm("לשחק שוב?");
}