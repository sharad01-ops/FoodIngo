import React, { useState, useEffect, useRef } from 'react';
import { useDispatchCart, useCart } from './ContextReducer';

const Card = (props) => {
  let dispatch = useDispatchCart();
  let options = props.options;
  let priceOptions = Object.keys(options);
  let data = useCart();

  // Assuming props.foodItem has defaultSize and defaultQty properties
  const defaultSize = props.foodItem.defaultSize || priceOptions[0]; // Use default size from props or first option
  const defaultQty = props.foodItem.defaultQty || 1; // Use default quantity from props or 1

  const [size, setSize] = useState(defaultSize); // Initialize size state with default value
  const [qty, setQty] = useState(defaultQty); // Initialize qty state with default value
  const [finalPrice, setFinalPrice] = useState(0); // Initialize final price state
  const sizeRef = useRef(); // Create a ref for the size dropdown

  // Effect to calculate the initial final price based on default size and quantity
  useEffect(() => {
    if (size) {
      const price = options[size];
      setFinalPrice(price * qty); // Calculate initial final price
    }
  }, [size, qty, options]); // Recalculate when size or qty changes

  const handleAddtoCart = async () => {
    await dispatch({
      type: "ADD",
      id: props.foodItem._id,
      name: props.foodItem.name,
      price: finalPrice,
      qty: qty,
      size: size
    });
    console.log(data);
  }

  const handlePriceChange = (e) => {
    const selectedSize = e.target.value;
    setSize(selectedSize);
    const price = options[selectedSize];
    setFinalPrice(price * qty); // Calculate final price based on selected size and quantity
  }

  const handleQtyChange = (e) => {
    const selectedQty = e.target.value;
    setQty(selectedQty);
    const price = options[size]; // Get the price for the current size
    setFinalPrice(price * selectedQty); // Update final price based on new quantity
  }

  return (
    <div>
      <div className="card mt-3" style={{ width: "18rem", maxHeight: "360px" }}>
        <img 
          src={props.foodItem.img} 
          className="card-img-top" 
          style={{ height: "120px", objectFit: "fill" }}
          alt={props.foodItem.name} 
        />
        <div className="card-body">
          <h5 className="card-title">{props.foodItem.name}</h5> {/* Use correct property name */}
         
          <div className="container w-100">
            <select className="ms h-90 bg-success" onChange={handleQtyChange} value={qty}>
              {Array.from({ length: 6 }, (e, i) => {
                return (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                );
              })}
            </select>
            <select 
              className="m-2 h-100 bg-success rounded" 
              ref={sizeRef} 
              onChange={handlePriceChange}
              value={size} // Set the current size as the selected value
            >
              {priceOptions.map((data) => {
                return <option key={data} value={data}>{data}</option>; // Corrected 'valu' to 'value'
              })}
            </select>
            <div className="d-inline h-100"> Rs {finalPrice}/-</div> {/* Display total price */}
          </div>
          <hr />   
          <div className="d-inline h-100">Current Size: {sizeRef.current ? sizeRef.current.value : size}</div> {/* Display current size */}
          <hr />
          <button className={'btn btn-success justify-center ms-2'} onClick={handleAddtoCart}>Grab Now</button>
        </div>
      </div>
    </div>
  );
}

export default Card;