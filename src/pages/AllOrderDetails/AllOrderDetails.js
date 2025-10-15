import React, { useState } from "react";
import "./AllOrderDetails.css";

const AllOrderDetails = () => {
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");
  const [filterDate, setFilterDate] = useState("");

  // Get today's date string
  const today = new Date().toLocaleDateString();

  // Filter today's orders
  const todaysOrders = orders.filter(order =>
    new Date(order.timestamp).toLocaleDateString() === today
  );

  // Count items sold today
  const itemsSoldToday = {};
  todaysOrders.forEach(order => {
    order.items.forEach(item => {
      itemsSoldToday[item.name] = (itemsSoldToday[item.name] || 0) + item.qty;
    });
  });

  // Calculate total amount and items sold today
  const totalAmountToday = todaysOrders.reduce((sum, order) => sum + order.grandTotal, 0);
  const totalItemsSoldToday = todaysOrders.reduce(
    (sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.qty, 0),
    0
  );

  // Calculate total amount and items sold all time
  const totalAmountAllTime = orders.reduce((sum, order) => sum + order.grandTotal, 0);
  const totalItemsSoldAllTime = orders.reduce(
    (sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.qty, 0),
    0
  );

  // Filter orders by selected date
  const filteredOrders = filterDate
    ? orders.filter(order => {
        const orderDate = new Date(order.timestamp);
        const orderDateString = orderDate.toISOString().slice(0, 10);
        return orderDateString === filterDate;
      })
    : orders;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="all-orders-page">
      <h2>All Order Details</h2>
      <div className="order-summary">
        <div>
          <p><b>Total Amount Received Today:</b> ₹{totalAmountToday}</p>
          <p><b>Total Items Sold Today:</b> {totalItemsSoldToday}</p>
   
        </div>
        <div>
          <p><b>Total Amount Received (All Time):</b> ₹{totalAmountAllTime}</p>
          <p><b>Total Items Sold (All Time):</b> {totalItemsSoldAllTime}</p>
        </div>
        <button className="print-btn" onClick={handlePrint}>Print All Orders</button>
      </div>
      <div className="order-summary">
        <label>
          <b>Filter by Date:</b>{" "}
          <input
            type="date"
            value={filterDate}
            onChange={e => setFilterDate(e.target.value)}
          />
        </label>
      </div>
      {filteredOrders.length === 0 ? (
        <p>No orders found for selected date.</p>
      ) : (
        filteredOrders.map(order => (
          <div key={order.id} className="order-card">
            <p><b>Order ID:</b> {order.id}</p>
            <p><b>Timestamp:</b> {order.timestamp}</p>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, idx) => (
                  <tr key={idx}>
                    <td>{item.name}</td>
                    <td>{item.qty}</td>
                    <td>₹{item.price}</td>
                    <td>₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p><b>Grand Total:</b> ₹{order.grandTotal}</p>
            <hr />
          
          </div>
        ))
        )}
        <div className="items-sold-today">
            <b>Items Sold Today:</b>
            <ul>
              {Object.entries(itemsSoldToday).map(([name, qty]) => (
                <li key={name}>{name} - {qty}</li>
              ))}
            </ul>
          </div>
    </div>
  );
};

export default AllOrderDetails;