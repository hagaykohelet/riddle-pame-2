import readlineSync from "readline-sync"








export function askRiddle(riddleObj) {
    let flag = true
    while (true) {
        console.log(`name of this riddle is: ${riddleObj.name}`);
        console.log(riddleObj.taskDescription)
        if (Object.hasOwn(riddleObj, "choices") == true) {
            console.log(riddleObj["choices"])
            let answer = readlineSync.question("enter your answer:")
            if (answer == riddleObj.correctAnswer)
                {console.log("correct answer!");
                    break
                }
                
            else {
                console.log("try again");
            }
        }

        const answer = readlineSync.question("enter your answer: ")
        if (answer == riddleObj.correctAnswer) {
            console.log("correct answer!");
            break
        }
        else {
            console.log("try again");
        }
    }
}



export function measureSolveTime(fn) {
    let statr_time = Date.now()
    fn()
    let end_time = Date.now()
    console.log(`the time is ${(end_time - statr_time) / 1000} seconds`);
    return (end_time - statr_time) / 1000
}


