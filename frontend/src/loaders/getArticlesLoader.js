import axiosClient from "../services/axios-client"

export const getArticles = async () => {
    try {
        const {data: {data}} = await axiosClient.get("/articles");
        // console.log(data);
        return data;
    } catch ({message}) {
        console.error(message)
    }
}
