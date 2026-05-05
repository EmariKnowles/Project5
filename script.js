function checkAnswer(answer) {
    const result = document.getElementById("result");

    if (answer === "newton") {
        result.innerHTML = "Correct for Q1!";
    } else if (answer === "secant") {
        result.innerHTML = "Correct for Q2!";
    } else {
        result.innerHTML = "Try again!";
    }
}