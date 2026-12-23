

// 일반 함수
//  → 프로그램에서 사용할 함수를 미리 정의
//  → 장점: 재사용이 가능, 기능을 따로 분리
//    단점: 함수 종류가 많아지면 관리가 힘들다.
function defaultFunc(arg1, arg2) {
    return arg1 + arg2;
}
function defaultFunc2() {
    return "매개변수 없는 함수입니다.";
}

// let res = defaultFunc(10, 20);
// res = defaultFunc2();

// 익명 함수
const sum = function defaultFunc(arg1, arg2) {
    return arg1 + arg2;
}

// 함수는 sub 라는 이름으로 사용할 예정이기 때문에
// 함수의 이름이 필요 없다.
const sub = function (arg1, arg2) {
    return arg1 - arg2;
}

// 화살표 함수
//  - 익명함수의 function 키워드를 삭제하고 간결하게 작성
const mul = (arg1, arg2) => {
    return arg1 * arg2;
};

res = sum(10, 20);

function calculator(calc, arg1, arg2) {
    return calc(arg1, arg2);
}
calculator(sum, 10, 20);
calculator(sub, 10, 20);
calculator(mul, 10, 20);

// 화살표 함수를 바로 전달하는 경우
// calculator((arg1, arg2) => { return arg1 / arg2; }, 10, 20);
calculator((arg1, arg2) => arg1 / arg2, 10, 20);
