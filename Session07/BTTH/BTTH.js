let playerList = [];
let goalList = [];

let choice;

do {
    choice = +prompt("Mời nhập lựa chọn");
    switch (choice) {
        case 0:
            console.log("Thoát chương trình");
            break;
        case 1:
            let name = prompt("Mời nhập tên cầu thủ");
            let goal = +prompt("Nhập số bàn thắng");
            addPlayer(name, goal);
            break;
        case 2:
            showSquad();
            break;
        case 3:
            console.log(`Tổng số bàn thắng đội ghi được là: ${getTotalGoals}`);

            break;
        case 4:
            for(let i = 0; i < goalList.length; i++) {
                if(goalList[i] == findMostGoal(goalList)) {
                    console.log(`Cầu thủ ${playerList[i]} ghi được: ${goalList[i]} bàn`);
                }
            }
            break;
        default:
            console.log("Lựa chọn không hợp lệ!");
            break;
    }
} while (choose != 0);

function addPlayer(name, goal) {
    playerList.push(name);
    goalList.push(goal);
}

function showSquad() {
    for (let i = 0; i < playerList.length; i++) {
        console.log(`${i + 1}. ${playerList[i]} - ${goalList[i]} bàn`);
    }
}

function getTotalGoals() {
    let sum = 0;
    for (let i = 0; i < goalList.length; i++) {
        sum += goalList[i];
    }
    return sum;
}

function findMostGoal(goalsArray) {
    let max = goalsArray[0];
    for (let i = 1; i < goalsArray.length; i++) {
        if(goalsArray[i]>max) {
            max = goalsArray[i];
        }
    }
    return max;
}