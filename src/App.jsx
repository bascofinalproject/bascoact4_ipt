import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #ffe4f0, #e6f0ff)",
    minHeight: "100vh",
    padding: "20px",
  },
  nav: {
    display: "flex",
    gap: "15px",
    background: "#ffffffaa",
    padding: "10px",
    borderRadius: "12px",
    marginBottom: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    margin: "5px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "8px 14px",
    margin: "5px",
    borderRadius: "10px",
    border: "none",
    background: "#ff9ecb",
    color: "white",
    cursor: "pointer",
  },
};

function Navigation() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/price-checker">Price Checker</Link>
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <Outlet />
    </div>
  );
}


function HomePage() {
  useEffect(() => {
    document.title = "Home";
  }, []);

  return (
    <div style={styles.card}>
      <h2>Concepts Overview</h2>

      <h3>Conditional Rendering</h3>
      <p>Shows or hides UI based on conditions like loading or data.</p>

      <h3>useEffect</h3>
      <p>Runs side effects such as fetching data or updating title.</p>

      <h3>Routing</h3>
      <p>BrowserRouter handles navigation, Routes defines paths, Link moves pages.</p>
    </div>
  );
}

function PriceChecker() {
  const [bill, setBill] = useState(null);

  useEffect(() => {
    document.title = "Price Checker";
  }, []);

  return (
    <div style={styles.card}>
      <h2>Price Checker</h2>
      <ProductDetails setBill={setBill} />
      {bill && <BillingDetails bill={bill} />}
    </div>
  );
}

function ProductDetails({ setBill }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const calculate = () => {
    setBill({ name, qty, price, total: qty * price });
  };

  const reset = () => {
    setName("");
    setQty("");
    setPrice("");
    setBill(null);
  };

  return (
    <div>
      <input style={styles.input} placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} />
      <input style={styles.input} type="number" placeholder="Quantity" value={qty} onChange={e => setQty(e.target.value)} />
      <input style={styles.input} type="number" placeholder="Unit Price" value={price} onChange={e => setPrice(e.target.value)} />
      <div>
        <button style={styles.button} onClick={calculate}>Calculate</button>
        <button style={{ ...styles.button, background: "#6fa8ff" }} onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

function BillingDetails({ bill }) {
  return (
    <div style={{ marginTop: "15px" }}>
      <h3>Billing Details</h3>
      <p>Product: {bill.name}</p>
      <p>Quantity: {bill.qty}</p>
      <p>Unit Price: {bill.price}</p>
      <h4>Total: {bill.total}</h4>
    </div>
  );
}

function ApiPractice() {
  const API = "https://jsonplaceholder.typicode.com/posts";

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    document.title = "API Functionality";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setPosts(res.data.slice(0, 5));
    } catch {
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    try {
      setStatus("Submitting...");
      const res = await axios.post(API, form);
      setPosts([res.data, ...posts]);
      setForm({ title: "", body: "" });
      setStatus("Submitted successfully");
    } catch {
      setStatus("Submit error");
    }
  };

  const update = async () => {
    try {
      setStatus("Updating...");
      const res = await axios.put(`${API}/${editId}`, form);
      setPosts(posts.map(p => (p.id === editId ? res.data : p)));
      setEditId(null);
      setForm({ title: "", body: "" });
      setStatus("Updated successfully");
    } catch {
      setStatus("Update error");
    }
  };

  const remove = async (id) => {
    try {
      setStatus("Deleting...");
      await axios.delete(`${API}/${id}`);
      setPosts(posts.filter(p => p.id !== id));
      setStatus("Deleted successfully");
    } catch {
      setStatus("Delete error");
    }
  };

  return (
    <div style={styles.card}>
      <h2>API Practice</h2>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <h3>{editId ? "Edit Post" : "Add Post"}</h3>
      <input style={styles.input} placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
      <input style={styles.input} placeholder="Body" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} />

      {editId ? (
        <button style={styles.button} onClick={update}>Update</button>
      ) : (
        <button style={styles.button} onClick={submit}>Submit</button>
      )}

      <p>{status}</p>

      <table border="1" cellPadding="6" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Body</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.title}</td>
              <td>{post.body}</td>
              <td>
                <button style={styles.button} onClick={() => {
                  setEditId(post.id);
                  setForm({ title: post.title, body: post.body });
                }}>Edit</button>
                <button style={{ ...styles.button, background: "#6fa8ff" }} onClick={() => remove(post.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}