// import {useState} from "react"
/*
export function useSearch(initial) {
    const [search, setSearch] = useState(initial);
    return {search, onType:e=>setSearch(e.target.value), clear:() => setSearch("")};
}
*/
   
// 검색한 값을 상태 변수로 다루는 것이 아닌 주소로 다루겠다.
import { useSearchParams } from "react-router";
export function useSearch() {
    // 주소 창에서 입력 값을 다루는 훅
    const [searchParams, setSearchParams] = useSearchParams();

    // 검색(q)을 반환
    const search = searchParams.get("q") ?? ""; // q 가 없으면 "" 을 저장

    // 정렬(sort)를 반환
    const sort = searchParams.get("sort") ?? "최신";    // sort 가 없으면 "최신" 을 저장

    // setSearchParams() 가 주소를 통째로 설정한다.
    //  → 하나만 설정하면 나머지 값들은 사라진다.
    //  → 새로운 값이 들어오거나 수정되면 하나의 주소로 만들어서 설정하자!
    function toQuery(changes) {
        // 기존 값 + 새로운 값(changes)
        //  → 기존 값이 있는 경우 새로운 값으로 수정
        const merged = {q:search, sort, ...changes};
        const next = { };

        // 기본 값인 경우 설정하지 않음
        //  → 기본 값들은 주소에 설정하지 않아도 기본적으로 보여지는 값
        //  → 주소를 간결하게 보여주기 위함.
        if(merged.q)                next.q = merged.q;    
        if(merged.sort !=="최신")   next.sort = merged.sort;

        setSearchParams(next);
    }


    // 주소를 변환
    return {
        search,
        sort,
        // onType: (e) => setSearchParams({q:e.target.value}),     // ?q=value
        // onSort: (e) => setSearchParams({sort:e.target.value}),  // ?sort=value

        onType: (e) => toQuery({q:e.target.value}),     
        onSort: (e) => toQuery({sort:e.target.value}),  

        clear: () => setSearchParams({}), // ?
    };
}