// import {useState} from "react"
/*
export function useSearch(initial) {
    const [search, setSearch] = useState(initial);
    return {search, onType:e=>setSearch(e.target.value), clear:() => setSearch("")};
}
*/
   
// 검색한 값을 상태 변수로 다루는 것이 아닌 주소로 다루겠다.
import { useState } from "react";
import { useSearchParams } from "react-router";
export function useSearch() {
    // 주소 창에서 입력 값을 다루는 훅
    const [searchParams, setSearchParams] = useSearchParams();

    // 검색(q)을 반환
    const search = searchParams.get("q") ?? ""; // q 가 없으면 "" 을 저장

    // 정렬(sort)를 반환
    const sort = searchParams.get("sort") ?? "최신";    // sort 가 없으면 "최신" 을 저장

    // 섹션(section)을 반환
    const section = searchParams.get("section") ?? "";  // section 이 없으면 "" 을 저장

    // searchParams 에서 한글을 제대로 처리하지 못함.
    //  → 입력칸에서 보여지는 텍스트를 별도로 처리
    const [searchText, setSearchText] = useState(search);

    // setSearchParams() 가 주소를 통째로 설정한다.
    //  → 하나만 설정하면 나머지 값들은 사라진다.
    //  → 새로운 값이 들어오거나 수정되면 하나의 주소로 만들어서 설정하자!
    function toQuery(changes) {
        // 기존 값 + 새로운 값(changes)
        //  → 기존 값이 있는 경우 새로운 값으로 수정
        const merged = {q:search, sort, section, ...changes};
        const next = { };

        // 기본 값인 경우 설정하지 않음
        //  → 기본 값들은 주소에 설정하지 않아도 기본적으로 보여지는 값
        //  → 주소를 간결하게 보여주기 위함.
        if(merged.q)                next.q = merged.q;    
        if(merged.sort !=="최신")   next.sort = merged.sort;
        if(merged.section)          next.section = merged.section;

        // 기존에 검색된 상태에서 뒤로가기 할 경우 이전 검색값으로 되돌아간다.
        //  - 예산 → (뒤로가기) → 예
        // replace 를 설정하면 현재 페이지에서 방문 기록을 덮는다.
        setSearchParams(next, {replace:true});
    }


    // 주소를 변환
    return {
        search:searchText,
        sort, 
        section,
        // onType: (e) => setSearchParams({q:e.target.value}),     // ?q=value
        // onSort: (e) => setSearchParams({sort:e.target.value}),  // ?sort=value
        onType: (e) => {
            // 입력칸을 바꿈
            setSearchText(e.target.value);
            // 한글 조합 중이 아닌 경우에만 주소에 표시
            if(!e.nativeEvent.isComposing) {
                toQuery({q:e.target.value});
            }
        },    
        // 한 글자 조합이 끝난 경우 주소에 표시(SearchForm 에 전달)
        onTypeEnd: e => toQuery({q:e.target.value}),
        onSort: e => toQuery({sort:e.target.value}),  
        onSection: e => toQuery({section:e.target.value}),
        clear: () => {
            setSearchText("");
            setSearchParams({}, { replace: true });
        },
    };
}