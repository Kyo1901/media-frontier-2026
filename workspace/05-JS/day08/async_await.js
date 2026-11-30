const container = document.querySelector("#container");
const addCard = (message) => container.innerHTML += "<div class='card'>" + message + "</div>";

// 예외 처리
//  - 실행 중 에러가 발생했을 때 강제로 종료되는 것을 막고
//    원하는 방향으로 처리되도록 하기 위한 기능

const element = null;

// addCard("요소 스타일 설정 준비");
// element.style.color = "red"; // 타입 에러가 발생하면서 스크립트를 중지
// addCard("요소 스타일 설정 완료");

/*
try {
    // 코드를 수행하기 위한 영역
    addCard("요소 스타일 설정 준비");
    container.style.color = "red"; // 타입 에러가 발생하면서 스크립트를 중지
    addCard("요소 스타일 설정 완료");
} catch(error) {
    // 수행 도중에 예외가 발생한 경우
    // 이후 처리 과정을 수행하기 위한 영역
    addCard("요소 스타일 설정 중 에러 발생");
} finally {
    // 예외 발생 여부 상관 없이 무조건 수행
}
*/

// async 와 await
//  - async 함수는 약속을 만들기 위한 함수

const delay = (ms, shouldFail) => new Promise((resolve, reject) => setTimeout(() => {
    if(shouldFail) reject("실패!");
    else resolve("성공 값");
}, ms));

async function wait() {                         // 1. async 를 붙인다.
    try {
        const success = await delay(1000, false);   // 2. 내부에서 await 을 사용하여 대기할 수 있다.
        // → 이행(resolve)과 함계 값을 전달하면 변수 success 에 저장
        console.log(success);                       // 3. delay 가 수행되고 결과 값을 콘솔에 출력

        await delay(1000, true);    // 실패하면 스크립트가 중지 → 예외 처리를 해야한다.

    }catch(error) {
        console.log("[ERROR]: " + error);
    }
}
wait();


// Promise 조합 메서드
//  Promise.all([...])
//   : 모두 성공해야 성공, 하나라도 실패하면 즉시 실패
//  Promise.allSettled([...])
//   : 전부 끝날 때 까지 기라디록 각각의 결과를 반환
//   : 실패해도 reject 안된다.
//  Promise.race([...])
//   : 가장 먼저 끝난 것의 결과(성공/실패 모두)
//  Promise.any([...])
//   : 가장 먼저 성공한 것의 결과

// 하나의 비동기 작업을 위한 함수
const task = async (name) => {
    await delay(1000);
    return name;
}


const run = async () => {
    const totalSTart = performance.now();   // 전체 시작 시각 기록

    // 순차 실행
    const seqStart = performance.now(); // 순차 구간 시작 기록
    const a = await task("A");  // 1초 동안 대기 후 결과 반환
    const b = await task("B");  // 1초 동안 대기 후 결과 반환
    addCard("a = " + a + ", b = " + b + " (경과: " + (performance.now() - seqStart) + ")");
    
    // 병렬 실행
    const parStart = performance.now(); // 병렬 구간 시작 기록
    const [x, y] = await Promise.all([task("X"), task("Y")]); // 1초 동안 두 약속을 처리
    addCard("x = " + x + ", y = " + y);
    addCard("x = " + x + ", y = " + y + " (경과: " + (performance.now() - parStart) + ")");

}

run();