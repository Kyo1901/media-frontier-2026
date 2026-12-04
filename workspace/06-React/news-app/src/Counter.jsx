function Counter() {
    let count = 0;
    return (
        <button
            onClick={() => {
                count += 1; // 변수 count 값을 1 증가
                console.log(count); // 변수 count 값을 출력
            }}
        >
            {count}
            {/* → 0 인채로 바뀌지 않는다. => 다시 그리지 않는다. */}
        </button>
    );
}

export default Counter;
