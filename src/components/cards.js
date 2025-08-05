import React, { useState, useRef, useEffect } from 'react';
import "./style.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import { useDispatchcart, useCart } from './ContextReducer';
import { useNavigate } from 'react-router-dom';

export default function Cards(props) {
  let dispatch = useDispatchcart();
  let data = useCart();
  const priceRef = useRef();
  let options = props.options;
  let priceOptions = Object.keys(options);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");
  const navigate = useNavigate();

  let finalPrice = qty * parseInt(options[size]);

  useEffect(() => {
    setSize(priceRef.current.value);
  }, []);

  const handladdToCart = async () => {
    const isLoggedIn = localStorage.getItem('authToken');

    if (!isLoggedIn) {
      alert("Please login to add items to your cart.");
      navigate('/login');
      return;
    }

    await dispatch({
      type: 'ADD',
      id: props.foodItem._id,
      name: props.foodItem.name,
      price: finalPrice,
      qty: qty,
      size: size
    });
    console.log(data);
  };

  return (
    <div>
      <div className="mt-5 ms-5" style={{ width: "18rem" }} id="card1">
        <img
          src={props.foodItem.img}
          className="card-img-top h-50 w-100"
          alt="..."
          style={{ maxHeight: "200px", minHeight: "200px" }}
        />
        <div className="card-body">
          <h5 className="card-title">{props.foodItem.name}</h5>
          <div className="container w-100 p-2" id="quantity">
            <select
              className="h-100"
              id="select1"
              onChange={(e) => setQty(e.target.value)}
            >
              {Array.from(Array(6), (e, i) => {
                return (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                );
              })}
            </select>
            <select
              className="h-100"
              id="select2"
              ref={priceRef}
              onChange={(e) => setSize(e.target.value)}
            >
              {priceOptions.map((data) => {
                return (
                  <option key={data} value={data}>
                    {data}
                  </option>
                );
              })}
            </select>
            <div className="d-inline px-2">₹{finalPrice}/-</div>
          </div>
          <hr />
          <button className="btn btn-success justify-center ms-2" onClick={handladdToCart}>
            <i className="bi bi-cart-fill me-1"></i>Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
