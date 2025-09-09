import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductForm from './ProductForm';
import ProductList from './ProductList';
import Alert from './Alert';
import Transactions from './Transactions';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, XAxis, YAxis, Bar, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');

  const fetchProducts = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchLowStock = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/products/low-stock');
      setLowStock(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/transactions');
      setTransactions(res.data.reverse()); // latest first
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchLowStock();
    fetchTransactions();
  }, []);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  );

  // Data for category chart
  const categoryData = [];
  const categoryMap = {};
  products.forEach(p => {
    categoryMap[p.category || 'Uncategorized'] = (categoryMap[p.category || 'Uncategorized'] || 0) + 1;
  });
  for (const key in categoryMap) {
    categoryData.push({ name: key, value: categoryMap[key] });
  }

  // Data for quantity chart
  const quantityData = products.map(p => ({ name: p.name, quantity: p.quantity }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A28CF2', '#FF6666'];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>Inventory Management Dashboard</h1>

      {lowStock.length > 0 && <Alert products={lowStock} />}

      <div style={{ margin: '20px 0', background: '#f5f5f5', padding: '10px', borderRadius: '8px', display: 'flex', gap: '20px', justifyContent: 'space-around' }}>
        <div><strong>Total Products:</strong> {products.length}</div>
        <div><strong>Total Quantity:</strong> {products.reduce((acc, p) => acc + p.quantity, 0)}</div>
        <div><strong>Inventory Value:</strong> ₹{products.reduce((acc, p) => acc + (p.quantity * p.price), 0)}</div>
      </div>

      <input
        type="text"
        placeholder="Search by name or category"
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ marginBottom: '20px', padding: '8px', width: '100%', borderRadius: '5px', border: '1px solid #ccc' }}
      />

      <ProductForm fetchProducts={fetchProducts} fetchLowStock={fetchLowStock} fetchTransactions={fetchTransactions} />
      <ProductList products={filteredProducts} fetchProducts={fetchProducts} fetchLowStock={fetchLowStock} fetchTransactions={fetchTransactions} />

      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', marginTop: '40px', gap: '40px' }}>
        <div style={{ width: '400px', height: '300px' }}>
          <h3 style={{ textAlign: 'center' }}>Products by Category</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ width: '500px', height: '300px' }}>
          <h3 style={{ textAlign: 'center' }}>Stock Quantity per Product</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={quantityData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Transactions transactions={transactions} />
    </div>
  );
};

export default Dashboard;
