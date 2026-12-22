import { useArticleContext } from "./ArticleContext";
import Button from '@mui/material/Button'


function ReloadButton({children}) {
    const {retry} = useArticleContext();

    return (
        <Button variant="contained" onClick={retry}>
            {children}
        </Button>
    );
}

export default ReloadButton;