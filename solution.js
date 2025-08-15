function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  let fine = fare * (20 / 100);
  fine = fine + fare + 30;
  return fine;
}






function onlyCharacter(str) {
  if (typeof str === "string") {
    let sentence = "";
    let arrays = str.trim().split(" ");

    for (let arr of arrays) {
      sentence += arr;
    }
    let output = sentence.toUpperCase();
    return output;
  } else return "Invalid";
}






function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  const total1 = player1.foul + player1.cardY + player1.cardR;
  const total2 = player2.foul + player2.cardY + player2.cardR;

  if (total1 < total2) {
    return player1.name;
  } else if (total2 < total1) {
    return player2.name;
  } else {
    return "Tie";
  }
}






function isSame(arr1, arr2) {
  if (Array.isArray(arr1) === false || Array.isArray(arr2) === false) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}






function resultReport(marks) {
  if (Array.isArray(marks) === false) {
    return "Invalid";
  }
  if (marks.length === 0) {
    return { finalScore: 0, pass: 0, fail: 0 };
  }

  let total = 0;
  let pass = 0;
  let fail = 0;
  for (let mark of marks) {
    total += mark;

    if (mark >= 40) {
      pass++;
    } else {
      fail++;
    }
  }
  const avg = Math.round(total / marks.length);
  return { finalScore: avg, pass: pass, fail: fail };
}
