
import React, { useState } from 'react'
import "./Item.css"
import { Link } from 'react-router-dom'

const Item = ({ id, image, name, new_price, old_price }) => {
    const [wished, setWished] = useState(false);

    let discount = 0;

    if (old_price && new_price && old_price > new_price) {
        discount = Math.round(
            ((old_price - new_price) / old_price) * 100
        );
    }

    return (
        <div className='item'>

            {/* Product Image + Wishlist */}
            <div className='item-image-wrapper'>

                <Link
                    to={`/product/${id}`}
                    onClick={() => window.scrollTo(0, 0)}
                >
                    <img src={image} alt={name} />
                </Link>

                <button
                    className={`item-wishlist${wished ? ' wished' : ''}`}
                    onClick={() => setWished(!wished)}
                    aria-label="Add to wishlist"
                >
                    {wished ? '♥' : '♡'}
                </button>

            </div>

            {/* Product Details */}
            <div className='item-details'>

                <p className='item-name'>{name}</p>

                <div className='item-prices'>

                    <span className='item-price-new'>
                        ₹{new_price}
                    </span>

                    {old_price && (
                        <span className='item-price-old'>
                            ₹{old_price}
                        </span>
                    )}

                    {discount > 0 && (
                        <span className='item-discount'>
                            ({discount}% OFF)
                        </span>
                    )}

                </div>

            </div>

        </div>
    )
}

export default Item
