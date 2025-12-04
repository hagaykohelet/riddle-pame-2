import all_riddles from "./riddles/all_riddles.js";
import { askRiddle,measureSolveTime } from "./utils/ask_riddles.js";
import readlineSync from "readline-sync"
import {createPlayer,addSolveTime,showStats} from "./utils/create_player.js"




console.log(`======welcome to riddle game =====
    1. play
    0. exit `);
let choice = readlineSync.question("please enter fromm menu: ")
if (choice == 1){
let name = readlineSync.question("please enter your name: ")
let player = createPlayer(name)
let flag = true
while(flag = true){
    for (let i of all_riddles){
let times = measureSolveTime(() => askRiddle(i))
addSolveTime(player,times)
let stats = showStats(player);
console.log(stats);

}
}}



