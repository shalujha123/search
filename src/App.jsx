import React, { useEffect, useState } from 'react';

const App = () => {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [filterItems, setFilterItems] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('');
        const data = await res.json();
        setItems(data);
        setFilterItems(data);
      } catch (err) {
        console.log('error', err);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const debounce = setTimeout(() => {
      const term = query.toLowerCase();
      const filtered = items.filter((item) =>
        item.title.toLowerCase().includes(term)
      );
      setFilterItems(filtered);
    }, 300);
    return () => clearTimeout(debounce);
  }, [query, items]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />

      {filterItems.length === 0 ? (
        <p>No post</p>
      ) : (
        <ul>
          {filterItems.map((item) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
