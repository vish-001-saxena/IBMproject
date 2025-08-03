import React from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux'
import { decrementQuantity, incrementQuantity, removeFromCart } from '../app/slices/cartSlice'
import { Trash } from 'lucide-react'

const CartItem = ({ item }) => {
    const dispatch = useDispatch()

    const handleRemoveFromCart = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/remove/${item.id}`, {
                method: "DELETE",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {
                dispatch(removeFromCart(item.id))
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }

    const handleIncrement = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/increment/${item.id}`, {
                method: "POST",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {
                toast.success(data.message)
                dispatch(incrementQuantity(item.id))
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }

    const handleDecrement = async () => {
        try {
            const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/decrement/${item.id}`, {
                method: "POST",
                credentials: 'include'
            })
            const data = await res.json()

            if (data.success) {
                toast.success(data.message)
                dispatch(decrementQuantity(item.id))
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error("Something went wrong.")
            console.log(error)
        }
    }

    return (
        <div className="flex items-center gap-4 lg:p-6 p-4 my-3 rounded-xl relative border border-gray-200 bg-white shadow-md hover:shadow-lg transition duration-300">
            <img src={item.image} alt={item.title} width={100} className="rounded-lg object-cover" />

            <div className="flex flex-col items-start gap-3 flex-grow">
                <button
                    className="bg-red-600 hover:bg-red-700 text-white px-2 py-2 rounded-full absolute right-3 top-3 transition-all"
                    onClick={handleRemoveFromCart}
                >
                    <Trash size={16} />
                </button>

                <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>

                <div className="flex justify-between items-center gap-6">
                    <p className="text-xl font-bold text-green-600">
                        ${item.price * item.quantity}
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        className="text-xl w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-lg"
                        onClick={handleDecrement}
                    >
                        −
                    </button>

                    <span className="text-lg font-medium">{item?.quantity}</span>

                    <button
                        className="text-xl w-8 h-8 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-lg"
                        onClick={handleIncrement}
                    >
                        +
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartItem
