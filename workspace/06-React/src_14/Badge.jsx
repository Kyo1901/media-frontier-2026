// Badge.jsx

// Badge 의 스타일을 적용하기 위해 CSS 모듈을 포함
import styles from './Badge.module.css'

function Badge({section}) {
    // return <span className={[styles.badge, styles.section]}>{section}</span>;

    // const className = styles.badge + " " + styles[section];
    // → section 이 없는 경우 undefined 가 클래스에 붙게 된다.
    
    const className = [styles.badge, styles[section]]
                        .filter(Boolean)    // 값의 유무를 가지고 필터
                        .join(' ');         // 하나의 문자열로 연결


    return <span className={className}>{section}</span>;
}

export default Badge;