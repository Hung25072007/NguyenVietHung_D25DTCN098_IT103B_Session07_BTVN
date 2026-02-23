let playerIds = [];
let playerPositions = [];

let total = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

function getPositionName(choice) {
    if (choice === 1) return "Thủ môn";
    if (choice === 2) return "Hậu vệ";
    if (choice === 3) return "Tiền vệ";
    if (choice === 4) return "Tiền đạo";
    return "";
}

for (let i = 0; i < total; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập mã cầu thủ ${i + 1}:`);
        if (!playerIds.includes(id)) {
            playerIds.push(id);
            break;
        } else {
            alert("Mã cầu thủ đã tồn tại, nhập lại!");
        }
    }

    let positionChoice;
    while (true) {
        positionChoice = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):"));
        if (positionChoice >= 1 && positionChoice <= 4) {
            playerPositions.push(getPositionName(positionChoice));
            break;
        } else {
            alert("Chọn vị trí hợp lệ!");
        }
    }
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}

function findPlayersByPosition(position) {
    let indexes = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }
    return indexes;
}

let countChoice = Number(prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo):"));
let positionName = getPositionName(countChoice);

printTeamRoster();

let result = findPlayersByPosition(positionName);

console.log(`Số cầu thủ ở vị trí ${positionName}: ${result.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${positionName}: ${result.join(", ")}`);