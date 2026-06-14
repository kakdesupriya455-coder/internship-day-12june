import React, { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => setUsers(data.products))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <h1>Product List</h1>
    

      <ul>
        {users.map((product) => (
          <li key={product.id}>
            {product.title}
          </li>
  
        ))}
      </ul>
    </div>
  );
}

export default App;