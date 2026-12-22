import React, { useEffect, useState } from 'react'
import "./Product.css"
import axios from 'axios';

const ProductApi = () => {

    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("")

    useEffect(() => {
        // METHOD: 1

        // fetch("https://fakestoreapi.com/Products")
        //     .then((res) => res.json())
        //     .then((data) => setProduct(data));

        // METHOD: 2
        axios.get("https://fakestoreapi.com/Products").then((res) => {
            setProduct(res.data);
            setLoading(false)
        }).catch((err) => {
            setLoading(true)
            setError("Please try after sometime.")
            console.log(err, "Error in fetching data")
        })

    }, [])

    return (
        <>
            <div className='products-container'>
                <h1 className='title'>Product List</h1>
                <div className='products-grid'>
                    {
                        product.map((product) => (
                            <div className='product-card' key={product.id}>
                                <img className='product-image' src={product.image} />
                                <h2 className='product-title'>{product.title}</h2>
                                <h2 className='product-price'>{product.price}</h2>
                                <h3 className='product-rating'>{product.rating.rate} - {product.rating.count}</h3>
                            </div>
                        ))
                    }

                </div>

            </div>

            <div>
                {loading && (
                    <h2>Loading</h2>
                )}
            </div>

            <div>
                {error && (
                    <h2>{error}</h2>
                )}
            </div>

        </>
    )
}

export default ProductApi
