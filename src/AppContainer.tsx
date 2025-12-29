import { ThemeProvider } from "styled-components"
import App from "./App";
import { Themes } from "./themes";
import { useAppSelector } from "./store/hooks";
import { GlobalStyle } from "./Styled-components";



const AppContainer = () => {
    const mode = useAppSelector((state) => state.theme.mode)

    return (
        <ThemeProvider theme={Themes[mode]}>
            <GlobalStyle/>
            <App />
        </ThemeProvider>
    )
}

export default AppContainer;