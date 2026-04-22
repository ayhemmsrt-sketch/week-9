import React, { useState, useEffect } from "react";

// Reusable + composed input component
const InputWithLabel = ({ id, value, type = "text", onInputChange, children }) => {
  return (
    <div style={{ padding: 20 }}>
      <label htmlFor={id}>{children}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="Type here..."
        style={{ marginLeft: 8 }}
      />
    </div>
  );
};

const Item = ({ story, onRemoveItem }) => (
  <div style={{ marginBottom: 20 }}>
    <h3>
      <a href={story.url} target="_blank" rel="noreferrer">
        {story.title}
      </a>
    </h3>
    <p>Author: {story.author}</p>
    <p>Points: {story.points}</p>
    <p>Comments: {story.num_comments}</p>
    <button onClick={() => onRemoveItem(story.objectID)}>Delete</button>
  </div>
);

const List = ({ stories, onRemoveItem }) => (
  <div style={{ padding: 20 }}>
    {stories.map((story) => (
      <Item key={story.objectID} story={story} onRemoveItem={onRemoveItem} />
    ))}
  </div>
);

const App = () => {
  // Initial data separated from state
  const initialStories = [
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
  ];

  const initialSearch = localStorage.getItem("search") || "";

  const [stories, setStories] = useState(initialStories);
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    localStorage.setItem("search", searchTerm);
  }, [searchTerm]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  // Remove handler (immutable)
  const handleRemoveItem = (id) => {
    const newStories = stories.filter((story) => story.objectID !== id);
    setStories(newStories);
  };

  const filteredStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <InputWithLabel
        id="search"
        value={searchTerm}
        onInputChange={handleSearchChange}
      >
        <strong>Search:</strong>
      </InputWithLabel>

      <List stories={filteredStories} onRemoveItem={handleRemoveItem} />

      {/* =============================== */}
      {/* REFLECTION QUESTIONS */}
      {/* =============================== */}

      {/*
      1. What makes a component reusable?
      - A component is reusable when it is generic, configurable via props, and not tied to specific data.

      2. What is component composition?
      - Component composition means combining components using children to build flexible and dynamic UIs.

      3. Why do we pass handlers down the component tree?
      - We pass handlers down so child components can trigger actions that update state in parent components.
      */}
    </div>
  );
};

export default App;

