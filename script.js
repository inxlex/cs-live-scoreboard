let teams = [];
let winners = [];

function saveTeams() {
    const boxes = document.querySelectorAll(".team");
    teams = [];
    boxes.forEach(function(box) {
        teams.push(box.value.trim());
        box.style.textDecoration = "none";
    });

    winners = [];
    document.querySelectorAll(".page").forEach(function(page) {
        page.innerHTML = "";
    });
    showPage("playin");

    if (teams.includes("")) {
        alert("Please fill in all 10 team names.");
        return;
    }

        for (let i = teams.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [teams[i], teams[j]] = [teams[j], teams[i]];
    }
    boxes.forEach(function(box, i) {
        box.value = teams[i];
    });

    showMatch("Play-in 1", 1, 0, 1);
    showMatch("Play-in 2", 2, 2, 3);
    showMatch("Quarterfinal 2", 4, 8, 9);
    showMatch("Quarterfinal 4", 6, 2, 5);
}

function showMatch(title, match, a, b) {
    const aIsCT = Math.random() < 0.5;
    const sideA = aIsCT ? "Counter-Terrorists" : "Terrorists";
    const sideB = aIsCT ? "Terrorists" : "Counter-Terrorists";

    const card = document.createElement("div");
    const heading = document.createElement("h3");
    const buttonA = document.createElement("button");
    const buttonB = document.createElement("button");
    const result = document.createElement("p");

     const scoreA = document.createElement("input");
    const scoreB = document.createElement("input");
    scoreA.type = "number";
    scoreB.type = "number";
    scoreA.min = 0;
    scoreB.min = 0;
    scoreA.value = 0;
    scoreB.value = 0;
    scoreA.style.width = "50px";
    scoreB.style.width = "50px";

    heading.textContent = title;
    buttonA.textContent = teams[a] + " (" + sideA + ")";
    buttonB.textContent = teams[b] + " (" + sideB + ")";

    function win(winner, loser, side) {
        winners[match] = winner;
        result.textContent = side + " win: " + teams[winner];
        buttonA.disabled = true;
        buttonB.disabled = true;
        document.querySelectorAll(".team")[loser].style.textDecoration = "line-through";
        nextMatch(match);
    }

    const confirmButton = document.createElement("button");
    confirmButton.textContent = "Confirm score";

    confirmButton.onclick = function() {
        const pointsA = Number(scoreA.value);
        const pointsB = Number(scoreB.value);

        if (pointsA === pointsB) {
            alert("The scores are tied. There must be a winner.");
            return;
        }

         const high = Math.max(pointsA, pointsB);
        const low = Math.min(pointsA, pointsB);
        const normalWin = high === 13 && low >= 0 && low <= 11;
        const overtimeWin = high >= 16 && (high - 16) % 3 === 0 &&
                            low >= high - 4 && low <= high - 2;

        if (!normalWin && !overtimeWin) {
            alert("Not a valid final score. Examples: 13-7 or 16-14.");
            return;
        }

        scoreA.disabled = true;
        scoreB.disabled = true;
        confirmButton.disabled = true;

        if (pointsA > pointsB) {
            win(a, b, sideA);
        } else {
            win(b, a, sideB);
        }
    };

     card.append(heading, buttonA, scoreA, " - ", scoreB, buttonB, confirmButton, result);

    let pageName = "finals";
    if (match <= 2) pageName = "playin";
    else if (match <= 6) pageName = "quarters";
    document.getElementById(pageName).append(card);
}

function ready(x, y) {
    return winners[x] !== undefined && winners[y] !== undefined;
}

function nextMatch(match) {
    if (match === 1) showMatch("Quarterfinal 3", 5, 4, winners[1]);
    if (match === 2) showMatch("Quarterfinal 1", 3, 5, winners[2]);
    if ((match === 3 || match === 4) && ready(3, 4)) showMatch("Semifinal 1", 7, winners[3], winners[4]);
    if ((match === 5 || match === 6) && ready(5, 6)) showMatch("Semifinal 2", 8, winners[5], winners[6]);
    if ((match === 7 || match === 8) && ready(7, 8)) showMatch("Grand Final", 9, winners[7], winners[8]);
    if (match === 9) alert("Champion: " + teams[winners[9]]);
}

function showPage(name) {
    document.querySelectorAll(".page").forEach(function(page) {
        page.hidden = page.id !== name;
    });
}