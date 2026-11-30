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

const delay = (ms) => new Promise((resolve) => setTimeout(() => resolve("성공 값"), ms));

async function wait() {                 // 1. async 를 붙인다.
    const success = await delay(1000);  // 2. 내부에서 await 을 사용하여 대기할 수 있다.
    // → 이행(resolve)과 함계 값을 전달하면 변수 success 에 저장
    console.log(success);               // 3. delay 가 수행되고 결과 값을 콘솔에 출력
}

wait();
