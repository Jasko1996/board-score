let homeScore = document.getElementById("home-score");
let awayScore = document.getElementById("away-score");
function addOneHome() {
    
    homeScore.textContent ++ ;
}
function addTwoHome() {
    homeScore.textContent = Number(homeScore.textContent) + 2;
}

function addThreeHome() {
    homeScore.textContent = Number(homeScore.textContent) +3;
}


function addOneAway() {
    awayScore.textContent = Number(awayScore.textContent) +1;
}
function addTwoAway() {
    awayScore.textContent = Number(awayScore.textContent) +2;
}
function addThreeAway() {
    awayScore.textContent = Number(awayScore.textContent) +3;
};
function reset(){
    homeScore.textContent = 0;
    awayScore.textContent = 0;
}