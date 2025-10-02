import React, { useEffect, useState } from 'react'
import { getArticles } from '../../loaders/getArticlesLoader';

import "../styles/ArticlesListStyle.css"
import axiosClient from '../../services/axios-client';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const result = await getArticles();
        setArticles(result);
      } catch (error) {
        console.error("Failed to fetch articles:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  const onDelete = async (A) => {
    if (!window.confirm("Are you sure you want to delete this user?")){
        return;
      }
    try {
        const {data} = await axiosClient.delete(`/articles/${A.id}`);
        setArticles(articles.filter(art => art.id != A.id))
        console.log(data)
    } catch ({message, status}) {
        console.error(`${status}: ${message}`);
    }
  }
    
  return (
  <div className="articles-container">
    <h2 className="articles-title">Articles</h2>

    {loading && <p className="loading-message">Loading...</p>}

    {!loading && articles.length === 0 && (
      <p className="no-articles">No articles found.</p>
    )}

    <div className="articles-grid">
      {articles.map(article => (
        <div key={article.id} className="article-card">
          <h3 className="article-title">{article.title}</h3>
          <p className="article-slug"><strong>Slug:</strong> {article.slug}</p>

          {article.image_url && (
            <img 
              className="article-image"
              src={article.image_url} 
              alt={article.title} 
            />
          )}

          <p className="article-status"><strong>Status:</strong> {article.status}</p>
          <p className="article-published"><strong>Published at:</strong> {article.published_at ?? "Not published"}</p>
          <p className="article-created"><strong>Created at:</strong> {article.created_at}</p>
          <p className="article-updated"><strong>Updated at:</strong> {article.updated_at}</p>

          {/* Action Buttons */}
          <div className="article-actions">
            <button className="btn-edit">Edit</button>
            <button className="btn-delete" onClick={ () => onDelete(article)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  </div>
)

}
