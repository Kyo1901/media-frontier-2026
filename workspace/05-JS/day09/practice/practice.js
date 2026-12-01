// ============================================================
//  실습 ⑦ — 비동기
//
//  🔴 오늘은 화면을 안 씁니다. 터미널에서 node 로 돌리세요.
//        node practice.js
//     비동기 «순서»가 오늘의 주제라, 콘솔만 있으면 됩니다.
//
//  🔴 문항이 «서로를 부릅니다.» 위에서 아래로 그냥 쓰면 비동기라
//     출력이 [2][3][4][1][5] 처럼 뒤섞입니다. 아래 뼈대를 그대로 쓰세요.
// ============================================================

// 여러 곳에서 쓸 「기다리기」입니다 (그대로 두세요)
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// ── 🔴 뼈대 (그대로 두고, 각 함수 «안»을 채우세요) ─────────
// [1] 은 맨 아래에서 시작합니다. 각 문항이 끝나면 다음 문항을 부릅니다.
//
//   async function step2() { /* [2] */  await step3(); }
//   async function step3()     { /* [3] */  await step4(); }
//   async function step4()     { /* [4] */  await step5(); }
//   async function step5()   { /* [5] */  await step6(); }
//   async function step6()   { /* [6] */  await step7(); }
//   async function step7()   { /* ★[7] */ }
//
// 🔴 함수를 «먼저 다 만들어 두고», [1] 의 setTimeout 안에서 step2() 를
//    부르면 됩니다. 함수 선언은 위아래 순서를 안 탑니다.


// ── [1] 적힌 순서와 «도는» 순서가 다릅니다 ─────────────────
//  빈 배열 순서 를 만들고 아래를 «이 순서대로» 쓰세요.
//
//    order.push("A");
//    setTimeout(() => order.push("C"), 0);            ← 0 입니다
//    Promise.resolve().then(() => order.push("B"));
//    order.push("D");
//
//  그다음 setTimeout 으로 20ms 뒤에 order.join("") 을 찍으세요.
//
//  🔴 찍기 «전»에 네 글자를 종이에 적으세요. 대부분 틀립니다.
//  출력 형식:  [1] ????

const order = [];

order.push("A");                                // 동기 처리 
setTimeout(() => order.push("C"), 0);           // 타이머(비동기 처리)
Promise.resolve().then(() => order.push("B"));  // 약속(비동기 처리)
order.push("D");                                // 동기 처리

setTimeout(() => {
    console.log("[1]", order.join(", "));
    // 동기 처리 → 약속 → 타이머/이벤트

    step2();
}, 20);


// ── [2] async 함수는 «언제나» Promise 를 줍니다 ────────────
//  async function one() { return 1; } 을 만드세요.
//
//    · 그냥 부른 것이 Promise 인지 (instanceof Promise)
//    · typeof 그것.then
//    · await 로 기다린 값
//
//  세 값을 한 줄에 찍으세요.
//
//  🔴 return 1 이라고 썼는데 왜 1 이 안 나올까요?
//  출력 형식:  [2] ? ? ?

async function one() { return 1; }
// → async 함수는 무조건 Promise 를 반환

const received = one();

async function step2() {
    received.then((value) => console.log("value = " + value));
    // → Promise 로 받아서 then 으로 따로 처리하는 것이 가능하다.

    const awaited = await one();
    console.log("[2]", received instanceof Promise, awaited);
    // true = received 에는 Promise 가 저장되어있다.
    // 1 = one 의 약속을 지킨 다음 반환되는 값을 저장하고 있다.

    await step3();
}


// ── [3] 🔴 await 를 빠뜨리면 ───────────────────────────────
//    · String(one())      ← await 없이 문자열로 만들면?
//    · await one()
//
//  두 값을 한 줄에 찍으세요.
//
//  🔴 오류가 납니까? 안 납니다. 그게 무서운 점입니다.
//  출력 형식:  [3] ? ?
async function step3() {
    const missingReturn = String(one());  // await 없이 작성
    const properSort = await one();

    console.log("[3]", missingReturn, properSort);
    // → 당장 오류가 발생하지 않고, 나중에 오류가 발생할 수 있다.

    await step4();
}


// ── [4] 🔴 try/catch 는 await 가 있어야 잡습니다 ───────────
//  async function fail() { throw new Error("펑"); } 을 만드세요.
//
//  ① try 안에서 await «없이» fail() 를 부르세요.
//     🔴 try 의 «끝»에 "try끝" 을, catch 안에는 "catch" 를 더하세요 —
//        어느 쪽이 찍히는지가 이 문항의 답입니다.
//
//     🔴 여기서 한 줄이 «반드시» 필요합니다:
//          const promise = fail();
//          promise.catch(() => {});      ← 이게 없으면 프로그램이 «죽습니다»
//        아무도 안 받은 실패는 「처리 안 된 거절」이 되어 node 를 멈춥니다.
//
//  ② try 안에서 await «있게» fail() 를 부르고,
//     catch 에서 " / catch:" + e.message 를 더하세요
//
//  이어 붙인 문자열을 찍으세요.
//  출력 형식:  [4] ? / catch:?

async function fail() { throw new Error("펑"); }

async function step4() {
    let result = "";

    try {
        const promise = fail(); // await 없이 작성
        result += "try 무사히 종료";
    } catch (e) {
        result += "catch 에러 발생"
    }

    try {
        await fail();
        result += " / try2 무사히 종료";
    } catch (e) {
        // await 을 붙여야 예외 처리가 된다.
        result += " / catch2 에러 발생";
    }

    console.log("[4]", result);
    await step5();
}

// ── [5] 🔴 forEach 는 안 기다립니다 — 4일차 그 forEach ─────
//  async function addItem(bucket, n) { await sleep(10); bucket.push(n); } 을 만드세요.
//
//    · 빈 배열 a 에 [1,2,3].forEach(async n => await addItem(a, n)) 한 «직후» 길이
//    · 빈 배열 b 에 for...of 로 await addItem(b, n) 한 «뒤» 길이
//    · 40ms 더 기다린 «뒤» a 의 길이
//
//  세 값을 한 줄에 찍으세요.
//
//  🔴 4일차에 「forEach 는 아무것도 안 돌려준다」고 했습니다.
//     그래서 «기다릴 수가 없습니다». 셋을 종이에 적어 보세요.
//  출력 형식:  [5] ? ? ?

async function addItem(bucket, n) { await sleep(10); bucket.push(n); }

async function step5() {
    const a = [];
    [1, 2, 3].forEach(async (n) => await addItem(a, n));
    const afterForEacth = a.length;

    const b = [];
    for (const n of [1, 2, 3]) await addItem(b, n);
    const afterForOf = b.length;

    await sleep(50);
    const forEachLater = a.length;


    console.log("[5]", afterForEacth, afterForOf, forEachLater);
    // 0 : 요소가 하나도 없다. 
    //     → forEach 는 "약속만 하고" 그냥 지나간다. = 아무것도 돌려주지 않는다.
    // 3 : 요소가 3개 있다.
    //     → for-of 문은 각 약속마다 기다려준다.
    // 3 : 요소가 3개 있다.
    //     → sleep 이후에는 a 에 모든 요소가 저장된 이후다.

    await step6();
}


// ── [6] 하나씩 vs 한꺼번에 ─────────────────────────────────
//  delayed(ms, name, bucket) 를 만드세요 — ms 만큼 기다린 뒤 bucket 에 name 을 넣고
//  그 이름을 «반환»합니다.
//
//    const result = await Promise.all([
//      delayed(30, "가", finishOrder),
//      delayed(10, "나", finishOrder),
//      delayed(20, "다", finishOrder),
//    ]);
//
//  «끝난 순서»와 «결과»를 각각 join("") 해서 한 줄에 찍으세요.
//
//  🔴 둘이 다릅니다. 왜 다른지 생각해 보세요.
//  출력 형식:  [6] ??? ???

function delayed(ms, name, bucket) {
    return sleep(ms).then(() => {
        bucket.push(name);
        return name;
    });
}

async function step6() {
    const fisnishOrder = [];
    // await delayed(3000, "A", fisnishOrder);
    // await delayed(3000, "B", fisnishOrder);
    // await delayed(3000, "C", fisnishOrder);
    const result = await Promise.all([
        await delayed(1000, "가", fisnishOrder),
        await delayed(1000, "나", fisnishOrder),
        await delayed(1000, "다", fisnishOrder)
    ]);
    console.log("[6]", fisnishOrder.join(", "), "/", result.join(", "));

    await step7();
}

// ── ★[7] 서버에서 받아오는 흉내 ────────────────────────────
//  🔴 진짜 fetch 는 «내일»입니다. 오늘은 setTimeout 으로 흉내 냅니다.
//
//  getArticles() 를 만드세요 — 30ms 기다린 뒤 아래 세 건을 «반환»합니다.
//
//    { title: "여야 예산안 놓고 공방", views: 3562 }
//    { title: "미술관 전시 개막",     views: 12217 }
//    { title: "국가대표 결승 진출",   views: null }
//
//  그다음 —
//    · 받기 «전»에 상태를 "불러오는 중…" 으로 두고, 그 값을 따로 담아 두세요
//    · try / await 로 받고, 상태를 `3건` 모양으로 바꾸세요
//    · 조회수 «합계»를 내세요 — null 을 먼저 걷어내고 (4일차 그대로)
//    · 🔴 «평균»도 내세요. 소수 한 자리로:
//         Math.round((합계 / 걷어낸것.length) * 10) / 10
//      🔴 합계는 걷어내나 마나 «같습니다». 갈리는 것은 평균입니다 —
//         4일차에서 겪은 그것과 같은 자리입니다. 직접 확인해 보세요
//    · catch 도 반드시 쓰세요
//
//  네 값을 한 줄에 찍으세요.
//  출력 형식:  [7] ? ? ? ?
//
//  🔴 「불러오는 중」을 «먼저» 보여주는 것이 요점입니다.
//     기다리는 동안 화면이 비어 있으면 사용자는 고장 났다고 생각합니다.

function getArticles() {
    return sleep(30).then(() => [
        { title: "여야 예산안 놓고 공방", views: 3562 },
        { title: "미술관 전시 개막", views: 12217 },
        { title: "국가대표 결승 진출", views: null }
    ]);
}

async function step7() {
    let state = "불러오는 중...";
    const beforeLoad = state;

    try {
        const rows = await getArticles();
        state = rows.length + "건";

        const withViews = rows.filter((r) => r.views != null);
        const total = withViews.reduce((acc, r) => acc + r.views, 0);
        const average = (total / withViews.length);

        console.log("[7]", beforeLoad, state, total, average);

    } catch (e) {
        console.log("[7] Error: " + e);
    }
}