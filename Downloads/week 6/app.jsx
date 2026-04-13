import React, { useState } from "react";

const Item = ({ story }) => {
  console.log("Item render:", story.objectID);

  return (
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
};

const List = ({ stories }) => {
  console.log("List render");

  return (
    <div style={{ padding: 20 }}>
      {stories.map((story) => (
        <Item key={story.objectID} story={story} />
      ))}
    </div>
  );
};

const Search = ({ searchTerm, onSearchChange }) => {
  console.log("Search render");

  return (
    <div style={{ padding: 20 }}>
      <label htmlFor="search">Search: </label>
      <input
        id="search"
        type="text"
        placeholder="Search stories..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
};

const App = () => {
  console.log("App render");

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

  const [searchTerm, setSearchTerm] = useState("");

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
      1. What is the difference between props and state?

      - State is internal data managed inside a component (can change over time).
      - Props are read-only data passed from parent to child components.
      - State belongs to the component.
      - Props are used for communication between components.

      2. Why do we lift state up?

      - We lift state up so multiple components can share and access the same data.
      - In this app, App owns the state so Search and List stay synchronized.
      - It creates a single source of truth.

      3. Where should filtering logic live?

      - Filtering logic should live in the component that owns the data (App).
      - Because App has both stories and searchTerm.
      - This ensures consistent and predictable UI updates.
      */}
    </div>
  );
};

export default App;
