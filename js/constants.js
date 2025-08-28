import { elChooseZone, elCountZone, elHands, elHandsHard, elLogo, elRules, elZoneGrid } from "./html.selection.js";

export const rock = "rock";
export const scissors = "scissors";
export const paper = "paper";
export const lizard = "lizard";
export const spock = "spock";

export const hands = [rock, scissors, paper, lizard, spock];

export let mode = "easy";

export function modeChanger(value) {
    mode = value;

    // barcha "qo'shimcha" hard mode tugmalarini yashiramiz
    elHandsHard.forEach((el) => el.classList.add("hidden"));

    if (value === "hard") {
        // qiyin rejim → 5 ta tugma chiqsin
        elHandsHard.forEach((el) => el.classList.remove("hidden"));
        elRules.src = `images/rule-advanced.svg`;
        elLogo.src = 'images/hard.svg';

        elChooseZone.classList.remove("py-[100px]");
        elChooseZone.classList.add("py-[35px]");

        elCountZone.classList.remove("translate-y-[48px]");
        elCountZone.classList.add("translate-y-[25px]");

        elZoneGrid.className = "grid grid-cols-2 grid-rows-3 gap-x-14 gap-y-5 max-w-[540px] bg-[url('../images/polygon.svg')] bg-no-repeat bg-center";
    } else {
        // oson rejim → 3 ta tugma chiqsin
        elRules.src = `images/rule-basic.svg`;
        elLogo.src = 'images/tipa-logo.svg';

        elChooseZone.classList.remove("py-[35px]");
        elChooseZone.classList.add("py-[100px]");

        elCountZone.classList.remove("translate-y-[25px]");
        elCountZone.classList.add("translate-y-[48px]");

        elZoneGrid.className = "grid grid-cols-2 grid-rows-2 gap-x-20 gap-y-6 max-w-[400px] bg-[url('../images/triangle.svg')] bg-no-repeat bg-center";
    }
}
