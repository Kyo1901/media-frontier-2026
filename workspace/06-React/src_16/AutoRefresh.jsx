import {useEffect} from "react"

function AutoRefresh({increase}) {
    useEffect(() => {
        const id = setInterval(() => increase(), 1000);
        return () => clearInterval(id);
    }, []);
    return null;
}

export default AutoRefresh;