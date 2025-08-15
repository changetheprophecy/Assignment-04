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
  for (mark of marks) {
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
