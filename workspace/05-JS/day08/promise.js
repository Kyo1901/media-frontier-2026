

const container = document.querySelector("#container");
const addCard = (message) => container.innerHTML += "<div class='card'>" + message + "</div>";

/**
 * 
 * @param {number} ms - 대기 시간
 * @param {boolean} shouldFail  - 실패 여부, true 이면 실패(reject)
 * @returns {Promise<string>}
 */
const wait = (ms, shouldFail) => 
    // resolve : 성공했을 때 값 전달
    // reject  : 실패했을 때 메세지 전달
    new Promise( (resolve, reject) => {
        addCard("실행!");
        setTimeout( ()=> { 
            if(shouldFail) reject("실패");  // 거절 → catch 수행
            else resolve("성공 값");        // 이행 → then 수행
        }, ms); 
    })


wait(1000, false)
    .then((value) => {
        addCard("1단계 처리 완료 / " + value);
        return value + "!!";
    })
    .then((value) => {
        addCard("2단계 처리 완료 / " + value);
        return wait(500, true);
    })
    .then(() => addCard("3단계 처리 완료")) // 수행되지 않는다. → 2단계에서 reject 를 호출했기 때문
    .catch((error) => {
        addCard("에러: " + error);
    })
        




