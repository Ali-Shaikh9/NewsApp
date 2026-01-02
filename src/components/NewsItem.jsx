import React from "react";
import { Link } from "react-router-dom";

const NewsItem = ({ source, title, content, urlToImage, url }) => {
  const trimContent = (string, length) => {
    if (string.length > length) {
      let newStr = string.slice(length - 1, string.length - 1) + "...";
      return newStr;
    }
  };

  return (
    <div className="relative w-72 h-120 shadow-xl border border-neutral-300 flex flex-col justify-center items-center m-12 hover:scale-105 transition-all hover:shadow-2xl">
      <img
        className="w-72 h-[40%] object-cover"
        src={urlToImage || "https://via.placeholder.com/300x200"}
        alt="Invalid Url"
      />
      <div className="info py-2 px-4 flex flex-col justify-center items-center">
        <p className="text-xl font-bold">
          {title && title.length > 60 ? trimContent(title, 60) : title}
        </p>
        <p>
          {content && content.length > 300
            ? trimContent(content, 300)
            : content}
        </p>
        <span className="absolute top-0 right-0 bg-red-500 rounded-sm text-white px-4">
          {source}
        </span>
      </div>
      <Link to={url}>
        <button className="m-4 align-bottom border border-neutral-300 hover:scale-95 py-2 px-4 rounded-sm font-semibold transition-all">
          Read More
        </button>
      </Link>
    </div>
  );
};

export default NewsItem;
