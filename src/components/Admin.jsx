import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Admin() {

const data = {
  labels: ["Clothing", "Jewellery", "Electronics"],
  datasets: [
    {
      label: "Products",
      data: [10,4,6],
      backgroundColor: [
        "rgb(255, 99, 132)",
        "rgb(54, 162, 235)",
        "rgb(255, 205, 86)"
      ],
      borderWidth: 1
    }
  ]
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top"
    }
  }
};

return (
  <div style={{
    background:"rgb(158, 231, 12)",
    minHeight:"100vh",
    color:"black",
    padding:"40px"
  }}>

    <h1>Admin Dashboard</h1>

    <div style={{
      width:"400px",
      background:"rgb(158, 231, 12)",
      padding:"20px",
      borderRadius:"10px",
      boxShadow:"0 4px 10px rgba(0,0,0,0.3)"
    }}>
      <h2>Product Categories</h2>

      <Pie data={data} options={options} />

    </div>

  </div>
);

}

export default Admin