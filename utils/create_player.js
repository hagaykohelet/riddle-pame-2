import player from "./player_data.js";


const player_data = player


function createPlayer(name){
    player_data.name = name
    player_data.times = []
    return player_data
}


function addSolveTime(player, seconds){
    player.times.push(seconds)
    return player
}

function showStats(player){
    let time = 0
    let avg_time = 0
    for (let i of player.times){
        time += i
    }
    console.log(typeof time,time);
    
    avg_time = time / player.times.length +1
    return{all_times:time, average_time: avg_time}
}





export  {createPlayer,addSolveTime,showStats}


// let creat = createPlayer("hagay")


// let r = addSolveTime(creat,Date.now())

//  x =showStats(r)