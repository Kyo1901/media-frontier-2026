// Badge.jsx


// MUI 의 Chip 으로 변경
import Chip from "@mui/material/Chip";

const colors = { 정치: "primary", 경제:"warning", 스포츠:"success" };

function Badge({section}) {
    // const className = [styles.badge, styles[section]]
    //                     .filter(Boolean) 
    //                     .join(' ');      
    // return <span className={className}>{section}</span>;


    return <Chip 
            label={section} 
            color={colors[section] ?? "default"}
            size="small"
            />
            
}   

export default Badge;