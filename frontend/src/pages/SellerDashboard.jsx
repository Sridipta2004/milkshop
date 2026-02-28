import { useState } from "react";
import api from "../services/api";

function SellerDashboard() {
  const [milk, setMilk] = useState({
    milkName: "",
    description: "",
    price: "",
    source: ""
  });

  const addMilk = async () => {
    try {
      await api.post("/products/add", milk);
      alert("Milk added successfully");
      setMilk({ milkName: "", description: "", price: "", source: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add milk");
    }
  };

  return (
    <div>
      <h2>Seller Dashboard</h2>

      <input placeholder="Milk Name" onChange={e => setMilk({...milk, milkName: e.target.value})} />
      <input placeholder="Description" onChange={e => setMilk({...milk, description: e.target.value})} />
      <input placeholder="Price" onChange={e => setMilk({...milk, price: e.target.value})} />
      <input placeholder="Source" onChange={e => setMilk({...milk, source: e.target.value})} />

      <button onClick={addMilk}>Add Milk</button>
    </div>
  );
}

export default SellerDashboard;
