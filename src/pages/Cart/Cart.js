import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router";
import { assets } from "../../assets/assets";
const Cart = () => {
  const { cartItems, food_list, removeFromCart,getTotalCartAmount,emptyCart,addToCart } = useContext(StoreContext);
  console.log(cartItems, food_list);
  const navigate=useNavigate();
  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id] > 0) {
            return (
              <>
                <div className="cart-items-title cart-items-item">
                  <img src={item.image} alt="item"/>
                  <p>{item.name}</p>
                  <p>₹{item.price}</p>
                  {/* <p>
                    <img
                      src={assets.remove_icon_red}
                      alt="remove"
                      onClick={() => removeFromCart(item._id)}
                      style={{ cursor: "pointer", width: "24px", marginRight: "8px" }}
                    />
                    {cartItems[item._id]}
                    <img
                      src={assets.add_icon_green}
                      alt="add"
                      onClick={() => addToCart(item._id)}
                      style={{ cursor: "pointer", width: "24px", marginLeft: "8px" }}
                    />
                  </p> */}
                    <p>{cartItems[item._id]}</p>
                  <p>₹{item.price * cartItems[item._id]}</p>
                  <p className="cross" onClick={() => removeFromCart(item._id)}>
                    x
                  </p>
                </div>
                <hr />
              </>
            );
          }
        })} 
        {getTotalCartAmount() > 0 && (
          <div className="clear-all">
            <button onClick={() => emptyCart()}>Clear All</button>
          </div>
        )}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
        <h2>Cart Totals</h2>
        <div>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>₹{getTotalCartAmount()}</p>
          </div>
          <hr/>
          <div className="cart-total-details">
            <p>Delivery fee</p>
            {/* <p>₹{getTotalCartAmount()===0?0:2}</p> */}
            <p>₹0</p>

          </div>
            <hr/>
          <div className="cart-total-details">
            <b>Total</b>
            <b>₹{getTotalCartAmount()===0?0:getTotalCartAmount()+0}</b>
          </div>
              {getTotalCartAmount() > 0 && (
          <button  className='print-btn' onClick={() => navigate('/receipt')}>Print Receipt</button>

        )}
          {/* <button onClick={()=>navigate('/order')}>Proceed To Checkout</button> */}
          </div>
        </div>
        <div className="cart-promocode">
            <div>
                <p>If you have promocode enter it here</p>
                <div className="cart-promocode-input">
                    <input type="text" placeholder="promocode"/>
                    <button>Submit</button>
                </div>
            </div>
        </div>
      </div>
  
    </div>
  );
};

export default Cart;
