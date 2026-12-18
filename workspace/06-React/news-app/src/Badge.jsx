// Badge.jsx

// Badge 의 스타일을 적용하기 위해 CSS 모듈을 포함
import styles from './Badge.module.css'



function Badge({section}) {
    // return <span className={[styles.badge, styles.section]}>{section}</span>;

    const className = styles.badge + " " + styles[section];
    return <span className={className}>{section}</span>;
}

export default Badge;