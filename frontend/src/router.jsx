import { createBrowserRouter } from "react-router-dom";
import DefaultLayout from "./Pages/DefaultLayout";
import ArticleList from "./articles/components/ArticleList";
import ArticleForm from "./articles/components/ArticleForm";
import ArticleItem from "./articles/components/ArticleItem";
import App from "./App";
import { getArticles } from "./loaders/getArticlesLoader";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
    {
    path: "/articles",
    element: <DefaultLayout />,
    children: [
        {
            path: "",
            element: <ArticleList />
        },
        {
            path: "show/:id",
            element: <ArticleItem />
        },
        {
            path: "create",
            element: <ArticleForm />
        },
        {
            path: ":id",
            element: <ArticleForm />
        }
    ]
}])