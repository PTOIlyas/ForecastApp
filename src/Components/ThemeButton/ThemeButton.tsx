import { useAppDispatch, useAppSelector } from "@/store/hooks"
import s from "./ThemeButton.module.css"
import { toggleTheme } from "@/store/slices/ThemeSlice"

export const ThemeButton = () => {

    const dispatch = useAppDispatch()
    const theme = useAppSelector((state) => state.theme.mode)

    const handleChangeTheme = () => {
        dispatch(toggleTheme(theme))
    }

    return (
        <button className={s.button} aria-label="Toggle theme" onClick={handleChangeTheme}>
            <span className={`${s.track}`}>
                <span
                    className={`${s.thumb} ${theme === "dark" ? s.darkThumb : "" }`}
                />

            </span>
            <span className={`${s.icon}`}>{theme === 'dark' ? '🌙' : '☀️'}</span>
        </button>
    );


}
