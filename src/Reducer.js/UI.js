import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AddToCart, RemoveFromCart } from './CartAction';

const UI = () => {
    const dispatch = useDispatch();
    const cartdata = useSelector((state) => state.item);

    const product = [
        { id: 1, productname: "car", price: 100000 },
        { id: 2, productname: "bike", price: 200000 },
        { id: 3, productname: "Mobile", price: 56700 }
    ];

    return (
        <div style={{ backgroundColor: "pink", borderRadius: "10px", padding: "20px" }}>
            <h2>Products</h2>
            <ol>
                {product.map((value) => (
                    <li key={value.id}>
                        {value.productname} - {value.price}
                        <button onClick={() => dispatch(AddToCart(value))}>
                            Add
                        </button>
                    </li>
                ))}
            </ol>

            <h2>Cart Items</h2>
            <ul>
                {cartdata.map((item, index) => (
                    <li key={index}>
                        {item.productname} - {item.price}
                        <button onClick={() => dispatch(RemoveFromCart(item.id))}>
                            Remove
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UI;
