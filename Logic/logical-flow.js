function play() {

    var mode = document.getElementById("mode").value;

    var totalRounds = 1;

    if (mode === "bestOfThree") {
        totalRounds = 3;
    } else if (mode === "bestOfFive") {
        totalRounds = 5;
    }

    var playerWins = 0;
    var computerWins = 0;

    $("#results").show();
    $("#results tbody").empty();

    for (var round = 1; round <= totalRounds; round++) {

        var player = "";

        if ($("#r1").is(":checked")) {
            player = "Rock";
        } else if ($("#r2").is(":checked")) {
            player = "Paper";
        } else if ($("#r3").is(":checked")) {
            player = "Scissors";
        } else {
            alert("Please select Rock, Paper or Scissors!");
            return;
        }

        var choices = ["Rock", "Paper", "Scissors"];

        var computer = choices[Math.floor(Math.random() * 3)];

        var result = "";

        if (player === computer) {

            result = "Draw";

        } else if (
            (player === "Rock" && computer === "Scissors") ||
            (player === "Paper" && computer === "Rock") ||
            (player === "Scissors" && computer === "Paper")
        ) {

            result = "You Won";
            playerWins++;

        } else {

            result = "Computer Won";
            computerWins++;

        }

        $("#results tbody").append(
            "<tr><td>Round " + round +
            ": You selected " + player +
            ", Computer selected " + computer +
            ". Result: " + result + "</td></tr>"
        );

        // Stop when a player reaches the required wins
        if (mode !== "single") {

            var requiredWins = Math.ceil(totalRounds / 2);

            if (playerWins === requiredWins ||
                computerWins === requiredWins) {
                break;
            }

        }
    }

    var finalResult = "";

    if (playerWins > computerWins) {
        finalResult = "Congratulations! You won the game!";
    } else if (computerWins > playerWins) {
        finalResult = "Computer won the game. Try again!";
    } else {
        finalResult = "The game ended in a draw!";
    }

    $("#results tbody").append(
        "<tr><td><strong>Final Score: You " +
        playerWins + " - " + computerWins +
        " Computer. " + finalResult + "</strong></td></tr>"
    );

}