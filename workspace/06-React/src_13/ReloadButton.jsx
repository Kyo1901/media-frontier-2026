import { useArticleContext } from "./ArticleContext";

function ReloadButton({children}) {
    // children: 컴포넌트로 감싸진 내부 컨텐츠

    // 재시도를 하기 위한 함수를 컨텍스트로 관리하기 때문에
    // 매개변수로 받아오는 것이 아닌 컨텍스트에서 반환
    const {retry} = useArticleContext();

    return (
        <button type="button" className="btn" onClick={retry}>
            {children}
        </button>
    );
}

export default ReloadButton;