var result = 50;

if (result < 0) {
  console.log("failed");
} else if (result >= 0 && result < 40) {
  console.log("tumi F grade paico");
} else if (result >= 40 && result < 60) {
  console.log("tumi B grade paico");
} else if (result >= 60 && result < 70) {
  console.log("tumi A- grade paico");
} else if (result >= 70 && result < 79) {
  console.log("tumi A grade paico");
} else if (result >= 80 && result < 101) {
  console.log("tumi A+ grade paico");
}else {
  console.log("invalid");
}