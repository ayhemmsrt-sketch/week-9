import React, { useState, useEffect } from "react";

const Item = ({ story }) => (
  <div style={{ marginBottom: 20 }}>
    <h3>
      <a href={story.url} target="_blank" rel="noreferrer">
        {story.title}
      </a>
    </h3>
    <p>Author: {story.author}</p>
    <p>Points: {story.points}</p>
    <p>Comments: {story.num_comments}</p>
  </div>
);

const List = ({ stories }) => (
  <div style={{ padding: 20 }}>
    {stories.map((story) => (
      <Item key={story.objectID} story={story} />
    ))}
  </div>
);

const Search = ({ searchTerm, onSearchChange }) => {
  return (
    <div style={{ padding: 20 }}>
      <label htmlFor="search">Search: </label>
      <input
        id="search"
        type="text"
        value={searchTerm}
        placeholder="Search stories..."
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
};

const App = () => {
  const initialSearch = localStorage.getItem("search") || "";

  const [stories] = useState([
    {
      objectID: "1",
      title: "React 19 Released",
      url: "https://react.dev",
      author: "dan_abramov",
      points: 1200,
      num_comments: 340
    },
    {
      objectID: "2",
      title: "JavaScript Tips 2026",
      url: "https://developer.mozilla.org",
      author: "mdn_team",
      points: 850,
      num_comments: 210
    }
  ]);

  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    localStorage.setItem("search", searchTerm);
  }, [searchTerm]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Search searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <List stories={filteredStories} />

      {/* =============================== */}
      {/* REFLECTION QUESTIONS */}
      {/* =============================== */}

      {/*
      1. What is a controlled component?
      - A controlled component is an input element whose value is controlled by React state.
      - The value comes from state and updates through event handlers.

      2. What is a side effect in React?
      - A side effect is anything that interacts with the outside world (e.g., localStorage, API calls).
      - It happens outside the normal rendering process.

      3. Why do we use useEffect instead of calling code directly?
      - useEffect lets us control when side effects run.
      - It avoids unnecessary executions and keeps rendering pure.
      */}
    </div>
  );
};

export default App;
