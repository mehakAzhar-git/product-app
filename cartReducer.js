// Pure function: purani state + action => nayi state (state ko mutate nahi karte)
export default function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': {
      const { id, title, price, thumbnail } = action.product;
      const exists = cart.some((item) => item.id === id);
      if (exists) {
        return cart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...cart, { id, title, price, thumbnail, quantity: 1 }];
    }

    case 'REMOVE':
      return cart.filter((item) => item.id !== action.id);

    case 'UPDATE_QUANTITY':
      // Quantity 0 ya kam ho to item nikal do
      if (action.quantity <= 0) {
        return cart.filter((item) => item.id !== action.id);
      }
      return cart.map((item) =>
        item.id === action.id ? { ...item, quantity: action.quantity } : item
      );

    case 'CLEAR':
      return [];

    default:
      return cart;
  }
}
