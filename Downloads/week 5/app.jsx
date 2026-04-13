import React from "react";

const stories = [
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

const Header = () => {
  return (
    <header style={{ padding: 20 }}>
      <h1>Hacker News App</h1>
    </header>
  );
};

const Search = () => {
  const handleChange = (event) => {
    console.log("Input value:", event.target.value);
  };

  return (
    <div style={{ padding: 20 }}>
      <label htmlFor="search">Search: </label>
      <input
        id="search"
        type="text"
        placeholder="Search stories..."
        onChange={handleChange}
      />
    </div>
  );
};

const List = () => (
  <div style={{ padding: 20 }}>
    {stories.map((story) => (
      <div key={story.objectID} style={{ marginBottom: 20 }}>
        <h3>
          <a href={story.url} target="_blank" rel="noreferrer">
            {story.title}
          </a>
        </h3>
        <p>Author: {story.author}</p>
        <p>Points: {story.points}</p>
        <p>Comments: {story.num_comments}</p>
      </div>
    ))}
  </div>
);

const App = () => {
  return (
    <div>
      <Header />
      <Search />
      <List />
    </div>
  );
};

export default App;
