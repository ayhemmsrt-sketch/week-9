import React, { useEffect, useState } from "react";

function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "https://hn.algolia.com/api/v1/search?query=react"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        const formattedStories = data.hits.map((item) => ({
          objectID: item.objectID,
          title: item.title || "No title",
          url: item.url || "#",
          author: item.author || "unknown",
          points: item.points || 0,
          num_comments: item.num_comments || 0,
        }));

        setStories(formattedStories);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 20, fontFamily: "Arial" }}>
        <h2>Loading stories...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 20, fontFamily: "Arial", color: "red" }}>
        <h2>Error: {error}</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Hacker News Feed</h1>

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
}

export default App;