import React, { useContext, useRef } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Receipt.css";
import { useNavigate } from "react-router";

const Receipt = () => {
  const { cartItems, food_list, getTotalCartAmount, emptyCart } = useContext(StoreContext);
  const receiptRef = useRef();
    const navigate=useNavigate();
  

  const handlePrint = () => {
    // Get today's date in ddmm format
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const datePrefix = `${dd}${mm}`;

    // Get existing orders
    const orders = JSON.parse(localStorage.getItem("orders") || "[]");

    // Find how many orders already exist for today
    const todayOrderCount = orders.filter(order => order.id.startsWith(datePrefix)).length;

    // Generate new order id
    const orderId = `${datePrefix}-${todayOrderCount + 1}`;

    // Prepare order data
    const order = {
      id: orderId,
      timestamp: now.toLocaleString(),
      items: food_list.filter(item => cartItems[item._id] > 0).map(item => ({
        name: item.name,
        qty: cartItems[item._id],
        price: item.price,
        total: item.price * cartItems[item._id]
      })),
      grandTotal: getTotalCartAmount()
    };

    // Save to localStorage
    // const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));

    window.print();
    emptyCart(); // Clear cart after printing and saving
  };

  return (
    <div className="receipt-page">
      <h2 className="receipt-title">Order Receipt</h2>
      <div className="receipt-container" ref={receiptRef}>
        <table className="receipt-table">
          <thead>
            <tr>
              <th>product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {food_list.map((item) =>
              cartItems[item._id] > 0 && (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{cartItems[item._id]}</td>
                  <td>₹{item.price}</td>
                  <td>₹{item.price * cartItems[item._id]}</td>
                </tr>
              )
            )}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" className="grand-total-label"><b>Grand Total</b></td>
              <td className="grand-total-value"><b>₹{getTotalCartAmount()}</b></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <button className="print-btn" onClick={handlePrint}>Print</button>
      <button onClick={() => navigate('/all-orders')}>All Order Details</button>
    </div>
  );
};

export default Receipt;