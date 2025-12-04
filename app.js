import all_riddles from "./riddles/all_riddles.js";
import { askRiddle,measureSolveTime } from "./utils/ask_riddles.js";
import readlineSync from "readline-sync"
import {createPlayer,addSolveTime,showStats} from "./utils/create_player.js"



console.log(`======welcome fo riddle game =====`);
let name = readlineSync.question("please enter your name: ")
let player = createPlayer(name)
while(true){
    for (let i of all_riddles){
let time = measureSolveTime(() => askRiddle(i))
addSolveTime(player,time)
console.log(showStats(player));
}}



