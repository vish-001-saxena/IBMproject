import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDispatch } from 'react-redux';
import { addToCart } from '../app/slices/cartSlice';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);

  const getSingleProduct = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/product/${id}`);
      const data = await res.json();

      if (data.success) {
        setProduct(data.product);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error('Something went wrong');
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

  const handleAddToCart = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          productId: product._id,
        }),
      });

      const data = await res.json();

      if (data.success) {
        dispatch(addToCart(product));
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error('Something went wrong');
      console.log(error);
    }
  };

  return (
    <div className="my-10 px-6 lg:px-20">
      {product && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-gray-50 p-6 rounded-xl shadow-lg">
          <div className="flex justify-center items-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-w-sm rounded-xl border shadow-md"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-indigo-900">{product.title}</h1>
            <div className="flex gap-3 text-yellow-500 text-xl">
              ⭐⭐⭐⭐☆
              <span className="text-gray-600 text-sm">(200 reviews)</span>
            </div>
            <div className="text-xl font-semibold text-indigo-700">
              ₹{product.price}
            </div>
            <div className="text-gray-700 bg-white p-4 rounded-lg border">
              {product.description}
            </div>
            <button
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl shadow hover:scale-105 transition-transform w-fit"
              onClick={handleAddToCart}
            >
              Add to Cart 🛒
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
