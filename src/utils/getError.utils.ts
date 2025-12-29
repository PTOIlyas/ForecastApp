import axios from "axios"

export const getErrorMessage = (error: unknown) => {
    let errorMessage = 'ошибка при загрузке данных'

    if (axios.isAxiosError(error)) {
        const axiosError = error

        if (axiosError.response) {
            errorMessage = `ошибка сервера ${axiosError.response.status}`
        }
        else if(axiosError.request){
            errorMessage = `ошибка получение данных ${axiosError.request.status}`
        }
        else if(error instanceof Error){
            errorMessage = `ошибка  ${error.status}`
        }
        else{
            errorMessage = `ошибка  ${axiosError.status}`
        }
    }
    return errorMessage
}