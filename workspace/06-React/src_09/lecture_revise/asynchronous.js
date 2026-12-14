// asynchronous.js


// 비동기
//  - 작성된 순서대로 동작되는 방식: 동기 처리
//  - 동기 처리하는 도중에 병행 처리를 하기 위한 방식: 비동기 처리
//  - 대표적인 예시
//      - 타이머(setTimeout, setInterval)
//      - 프로미스(Promise)

// 대기 시간을 걸기 위한 함수
function wait(ms, shouldFail) {
    // resolve : 성공했을 때 값을 전달
    // reject  : 실패했을 때 메세지를 전달
    return new Promise((resolve, reject) => {
        // ....
        setTimeout(() => { 
            // ....
            if(shouldFail) reject("실패 원인"); // 거절
            else resolve("성공!!");             // 이행
        }, ms);
    })
}


// wait(1000, false)
//    .then()     // 약속을 이행할 때 수행
//    .catch(e)   // 약속이 거절될 때 수행

wait(1000, false)
    .then((value) => {
        console.log("1단계 처리 완료! / " + value);
        return value + " ★";
    })
    .then(value => {
        console.log("2단계 처리 완료! / " + value);
        return wait(500, true); 
        // → reject 가 호출되면서 거절이 되어진다.
        // → catch 메서드를 호출하여 에러 메세지를 출력
    })
    .then(() => {
        console.log("3단계 처리 완료!");
        // 이전 단계에서 거절되었다면 이후 단계는 수행되지 않는다.
    })
    .catch((error) => {
        console.log("에러: " + error);
    });


// async 와 await
//  - 비동기 처리를 동기 처리처럼 작성하기
//  - async 는 비동기 함수 앞에 작성
//    await 은 비동기 함수 안에 작성

// 비동기 함수 delay
async function delay() {
    //  wait(1000, false); → 약속(Promise)를 반환
    //  await wait(1000, false); → 약속 이행까지 기다리다가 결과를 반환
    try {
        let result = await wait(1000, false);
        // result = "성공!!";
        console.log("1단계 처리 완료! / " + result);
        // = 1초 뒤에 "1단계 처리 완료! / 성공!!"
        
        result += " ★";
        console.log("2단계 처리 완료! / " + result);
        // = 1단계 처리 다음에 "2단계 처리 완료! / 성공!! ★"
        
        await wait(500, true);  // 거절되면 즉시 catch 구문으로 넘어간다.
        console.log("3단계 처리 완료!");    // 출력 X
    } catch(error) {
        console.log("에러: " + error);
    }
}

delay();
