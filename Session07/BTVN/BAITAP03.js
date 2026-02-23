let players = [];

let total = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

function getPositionName(choice) {
    if (choice === 1) return "Thủ môn";
    if (choice === 2) return "Hậu vệ";
    if (choice === 3) return "Tiền vệ";
    if (choice === 4) return "Tiền đạo";
    return "";
}

function printTeamRoster() {
    console.log(`Đội bóng hiện tại (${players.length} cầu thủ):`);
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(`${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`);
    }
}

function pushPlayer(id, name, position) {
    let playerString = `${id}-${name}-${position}`;
    players.push(playerString);
}

for (let i = 0; i < total; i++) {
    let id;
    while (true) {
        id = prompt(`Nhập mã cầu thủ ${i + 1}:`);
        let isDuplicate = false;
        for (let j = 0; j < players.length; j++) {
            let parts = players[j].split("-");
            if (parts[0] === id) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate && id.trim() !== "") {
            break;
        } else {
            alert("Mã cầu thủ đã tồn tại hoặc không hợp lệ!");
        }
    }

    let name;
    while (true) {
        name = prompt("Nhập tên cầu thủ:");
        if (name.trim() !== "") {
            break;
        } else {
            alert("Tên không được để trống!");
        }
    }

    let positionChoice;
    let positionName;
    while (true) {
        positionChoice = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):"));
        positionName = getPositionName(positionChoice);
        if (positionName !== "") {
            break;
        } else {
            alert("Chọn vị trí hợp lệ!");
        }
    }

    pushPlayer(id, name, positionName);
}

printTeamRoster();