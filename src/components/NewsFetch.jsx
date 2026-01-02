import React, { useEffect, useState } from "react";
import axios from "axios";
import NewsItem from "./NewsItem";

const NewsFetch = ({ category }) => {
  const [newsData, setNewsData] = useState([]);
  const [index, setIndex] = useState(1);

  useEffect(() => {
      const getNews = async () => {
    const response = await axios.get(
      ` https://newsapi.org/v2/top-headlines?country=us&pageSize=16&page=${index}&category=${category}&apiKey=${
        import.meta.env.VITE_API_KEY
      }`
    );
    setNewsData(response.data.articles);
  };
    getNews();
  }, [index, category]);

  return (
    <div>
      <div className="flex flex-wrap justify-evenly items-center">
        {newsData &&
          newsData.map((news) => {
            return (
              <NewsItem
                key={news.url}
                source={news.source.name}
                title={news.title}
                content={news.content}
                urlToImage={news.urlToImage}
                url={news.url}
              />
            );
          })}
      </div>
      <div className="flex m-6 items-center justify-center">
        <div className="flex gap-4">
          <button
            onClick={() => {
              if (index > 1) {
                setIndex(index - 1);
              }
            }}
            className="bg-black rounded-sm px-12 py-2 hover:scale-105 text-white"
          >
            Prev
          </button>
          <p>{index}</p>
          <button
            onClick={() => {
              if (index) {
                setIndex(index + 1);
              }
            }}
            className="bg-black rounded-sm px-12 py-2 hover:scale-105 text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsFetch;
