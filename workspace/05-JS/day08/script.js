// 비동기 처리
//  - 오래 걸리는 작업을 따로 맡겨두고,
//    끝나면 알림을 받고 처리하기 위한 방식


const container = document.querySelector("#container");

const addCard = (message) => container.innerHTML += "<div class='card'>" + message + "</div>";

// 동기 처리
//  - 커피를 제작하는 중에는 아무것도 할 수 없다.
//  → 3초간 화면에 그려지지도 않고 반응도 없다.
// addCard("1. 주문");
// addCard("2. 커피 제작 중...");
// const end = Date.now() + 3000;
// while(Date.now() < end) { }
// addCard("3. 다음 손님");

// setTimeout 을 이용한 비동기 처리
/*
addCard("1. 주문");
// 타이머를 통해 일정 시간 뒤에 수행할 기능을 맡긴다.
//  → 3초 뒤에 카드가 추가된다.
setTimeout(() => addCard("3. 3초 뒤 커피 나옴"), 3000);
addCard("2. 다음 손님");
*/

/*
const order = []; // 주문한 메뉴 목록
order.push("A");
setTimeout(() => order.push("B"), 0);
Promise.resolve().then( () => order.push("C") );
order.push("D");
setTimeout(() => addCard("Order: " + order), 10);
// → Order: A D C B
// → 타이머(setTimeout) 보다 약속(Promise)가 우선 순위가 높다.
*/


// 비동기 처리의 발전 과정
//  1. 콜백 → Promise → async/await


// 1초 뒤에 콜백 함수를 수행시키는 waitOneSecond 함수
// const waitOneSconed = (callback) => setTimeout(callback, 1000);
// waitOneSconed(() => {
//     addCard("1단계 콜백 함수");

//     waitOneSconed(() => {
//         addCard("2단계 콜백 함수");

//         waitOneSconed(() => { 
//             addCard("3단계 콜백 함수");
//         });
//     });
// });
// → 콜백으로 처리하기 에는 함수의 중첩이 커지고
//   데이터를 처리하거나 예외 처리하기 위한 과정이 복잡하다.


// 약속(Promise)을 통해 단계별로 수행

// ms 동안 기능을 수행하는 약속을 반환
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// delay(1000)
//     .then(() => {
//         addCard("1단계 처리 완료");
//         return delay(1000); // 다음 약속
//     })
//     .then(() => {
//         addCard("2단계 처리 완료");
//         return delay(1000); // 다음 약속
//     })
//     .then(() => {
//         addCard("3단계 처리 완료");
//     })
//     .catch((error) => addCard("에러: " + error))    // 체인 어디서든 오류가 발생하면 수행

// async/await
//  - Promise 를 동기 코드처럼 읽고 작성하기 위한 문법
//  - 내부 동작은 Promise 와 동일하게 동작

// 단계별로 실행(run)하기 위한 함수
//  - async 로 정의된 함수는 비동기 처리를 하는 함수이며
//    Promise 를 항상 반환
//  - await 은 async 함수 안에서 작성
//    또는 모듈의 최상위에서 작성
//  - await 은 해당 함수의 실행만 멈추고 다른 작업을 진행하게 한다.
const run = async () => {
    try {
        await delay(1000);  // delay 가 끝날때 까지 대기
        addCard("1단계 처리 완료");
        
        await delay(1000);
        addCard("2단계 처리 완료");

        await delay(1000);
        addCard("3단계 처리 완료");
    }catch (error) {
        addCard("에러:" + error);
    }
}

run().then(() => addCard("모두 완료!"));  // 함수 실행