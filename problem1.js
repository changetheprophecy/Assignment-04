function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  let fine = fare * (20 / 100);
  fine = fine + fare + 30;
  return fine;
}
