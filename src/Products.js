import React from "react";

function Products({onAddToCart}) {
    // Define product objects for each product
    const product1 = {};
    const product2 = {};
    const product3 = {};

    return(
        <section className="products">
            <div className="product">
                <h3><i>Product 1</i></h3>
                <img src="camera.jpeg" alt="camera" />
                <p>PRICE: <del>Rs.3000</del> <b>Rs.1700</b></p>
                <button onClick={() => onAddToCart(product1)}>ADD TO CART</button>
            </div>
            <div className="product">
                <h3><i>Product 2</i></h3>
                <img src="cosmetics.jpeg" alt="cosmetics" />
                <p>PRICE: <del>Rs.5000</del> <b>Rs.3275</b></p>
                <button onClick={() => onAddToCart(product2)}>ADD TO CART</button>
            </div>
            <div className="product">
                <h3><i>Product 3</i></h3>
                <img src="product.jpeg" alt="product" />
                <p>PRICE: <del>Rs.7500</del> <b>Rs.3230</b></p>
                <button onClick={() => onAddToCart(product3)}>ADD TO CART</button>
            </div>
        </section>
    );
}
export default Products;