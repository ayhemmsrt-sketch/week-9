import React, { useState, useEffect } from "react";

// ===============================
// API
// ===============================
const API_BASE = "https://hn.algolia.com/api/v1/search?query=";

// ===============================
// Reusable Input (composition)
// ===============================
const InputWithLabel = ({ id, value, type = "text", onInputChange, children }) => (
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

// ===============================
// List & Item
// ===============================
const Item = ({ story, onRemoveItem }) => (
  <div style={{ marginBottom: 20 }}>
    <h3>
      <a href={story.url || "#"} target="_blank" rel="noreferrer">
        {story.title || "No title"}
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

// ===============================
// App
// ===============================
const App = () => {
  const initialSearch = localStorage.getItem("search") || "";

  const [stories, setStories] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [url, setUrl] = useState(API_BASE + initialSearch);

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  // persist search
  useEffect(() => {
    localStorage.setItem("search", searchTerm);
  }, [searchTerm]);

  // fetch data when url changes (explicit trigger)
  useEffect(() => {
    if (!url || url === API_BASE) return; // guard empty

    const fetchData = async () => {
      setIsError(false);
      setIsLoading(true);

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network error");

        const result = await response.json();

        setStories(result.hits || []);
      } catch (e) {
        setIsError(true);
      }

      setIsLoading(false);
    };

    fetchData();
  }, [url]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleSubmit = () => {
    if (!searchTerm) return;
    setUrl(API_BASE + searchTerm);
  };

  const handleRemoveItem = (id) => {
    setStories((prev) => prev.filter((story) => story.objectID !== id));
  };

  return (
    <div>
      <InputWithLabel
        id="search"
        value={searchTerm}
        onInputChange={handleSearchChange}
      >
        <strong>Search:</strong>
      </InputWithLabel>

      <button onClick={handleSubmit} disabled={!searchTerm} style={{ marginLeft: 20 }}>
        Submit
      </button>

      {isError && <p style={{ color: "red", padding: 20 }}>Something went wrong...</p>}

      {isLoading ? (
        <p style={{ padding: 20 }}>Loading ...</p>
      ) : (
        <List stories={stories} onRemoveItem={handleRemoveItem} />
      )}

      {/* =============================== */}
      {/* REFLECTION QUESTIONS */}
      {/* =============================== */}

      {/*
      1. Why use useEffect for fetching?
      - Because data fetching is a side effect and should not run during rendering.
      - useEffect lets us control when it runs.

      2. What is the difference between loading and error state?
      - Loading state indicates data is being fetched.
      - Error state indicates something failed during fetching.

      3. Why control when fetching happens?
      - To avoid unnecessary API calls on every keystroke.
      - Improves performance and user experience.
      */}
    </div>
  );
};

export default App;
