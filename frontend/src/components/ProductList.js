import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Mengambil data produk dari API Laravel
    axios.get('http://127.0.0.1:8000/api/products')
      .then(response => {
        setProducts(response.data);
      })
      .catch(error => {
        console.error("Error fetching data: ", error);
      });
  }, []);

  return (
    <div>
      <h1>Daftar Produk</h1>
      {products.length > 0 ? (
        products.map(product => (
          <div key={product.id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Rp {product.price}</p>
            {product.image && <img src={`http://127.0.0.1:8000/storage/${product.image}`} alt={product.name} width="100" />}
          </div>
        ))
      ) : (
        <p>Tidak ada produk.</p>
      )}
    </div>
  );
}

export default ProductList;
