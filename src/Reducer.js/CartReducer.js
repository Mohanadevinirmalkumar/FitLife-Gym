import { ADD_TO_CART, REMOVE_FROM_CART } from "./CartAction";

const initial = {
    item: []
};

const CartReducer = (state = initial, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            return {
                ...state,
                item: [...state.item, action.payload]   // add new product
            };

        case REMOVE_FROM_CART:
            return {
                ...state,
                // remove ONLY the first matching item
                item: state.item.filter(
                    (cartItem, index) => cartItem.id !== action.payload || index !== state.item.findIndex(i => i.id === action.payload)
                )
            };

        default:
            return state;
    }
};

export default CartReducer;
