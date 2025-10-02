import axiosClient from "../services/axios-client"

const getArticle = async (id) => {
    try {
        const data = await axiosClient.get(`/articles/${id}`);
        console.log(data);
    } catch (error) {
        console.error(error)
    }
}