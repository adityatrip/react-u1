// We are managing context in this file.

import { createContext } from 'react';

export const CartContext = createContext({
    items: [],
    addItemToCart: () => {},
    updateItemQuantity: () => {}
});
// we need to store this value in an Upper Cased variable, as it returns a component, so that we can use.
// the context can store any type of value, like number, string, object and array.

