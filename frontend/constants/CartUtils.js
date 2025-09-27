import AsyncStorage from "@react-native-async-storage/async-storage";


export const addDecimals=(num)=>{
    return (Math.round(num*100)/100).toFixed(2);
};

export const updateCart = (state) => {
    /*const itemsPrice= state.cartItems.reduce(
       // (acc,item)=>acc+(item.price*100*item.qty)/100,0
       (acc, item) => acc + Number(item.price) * Number(item.qty), 
    0
    );*/

    const itemsPrice = state.cartItems.reduce(
    (acc, item) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.qty) || 0;
      return acc + (price * qty);
    },
    0
  );
    state.itemsPrice=addDecimals(itemsPrice);

    const shippingPrice = itemsPrice > 100 ? 0 : 10;
    state.shippingPrice = addDecimals(shippingPrice);

    const taxPrice = 0.10 * itemsPrice;
    state.taxPrice = addDecimals(taxPrice);

    const totalPrice = 
        Number(itemsPrice)+
        Number(taxPrice)+
        Number(shippingPrice);

    state.totalPrice=addDecimals(totalPrice);

    AsyncStorage.setItem("cart", JSON.stringify(state));

    return state;
};