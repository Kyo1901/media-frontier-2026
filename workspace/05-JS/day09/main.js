// Script 메인 파일
//  import: 다른 파일에서 내보낸 함수 또는 변수를 사용하기 위해 포함하기
//        : default 가 붙여진 대상을 가져올 때는 이름만으로 불러오기가 가능
//          default 가 없는 대상을 가져올 때는 중괄호로 묶어서 불러와야한다.
import withTag, { createCard } from "./card.js";

createCard("카드에 작성할 내용");
