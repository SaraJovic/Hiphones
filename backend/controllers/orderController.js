import asyncHandler from "../middleware/asyncHandler.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";
import {calcPrices} from "../utils/calcPrices.js";

//private users

const addOrderItem=asyncHandler(async(req,res)=>{
    const {orderItems,shippingAddress,paymentMethod}=req.body;

    if(!orderItems || orderItems.length===0) {
        res.status(400);
        throw new Error("No order items");
    }


    const itemsFromDB = await Product.find({
        _id: {$in: orderItems.map((x)=>x._id)},
    });

    const dbOrderItems=orderItems.map((item)=> {
        const dbItem = itemsFromDB.find((p)=>p._id.toString()===item._id);

        if(!dbItem){
            res.status(400);
            throw new Error(`Product not found : ${item._id}`);
        }

        return {
            ...item,
            product:item._id,
            price:dbItem.price,
            _id:undefined,
        };
    });

    const prices=calcPrices(dbOrderItems);


    const order = new Order({
        orderItems: dbOrderItems,
        user:req.user._id,
        shippingAddress,
        paymentMethod,
        ...prices,
    });
    for(const item of dbOrderItems) {
    const product = await Product.findById(item.product);
    product.countInStock -= item.qty;
    await product.save();
}

    const createdOrder = await order.save();
    res.status(200).json(createdOrder);
});

const getMyOrders=asyncHandler(async(req,res)=>{
    const orders = await Order.find({user:req.user._id});

    res.status(200).json(orders);
});

const getOrderById=asyncHandler(async(req,res)=>{
    const order = await Order.findById(req.params.id).populate(
        "user",
        "name email",
    );

    if(!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    res.status(200).json(order);
});

const updateOrderToPaid=asyncHandler(async(req,res)=>{
    const order = await Order.findById(req.params.id);

    if(!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    order.isPaid=true;
    order.paidAt=Date.now();


    order.paymentResult= {
        id:req.body.paymentId || req.body.id,
        status:"COMPLETED",
        update_time:req.body.update_time || new Date().toISOString(),
        email_address:req.body.email_address || "not.provide@example.com",
    };

    const updatedOrder=await order.save();
    res.json(updatedOrder);
});

const updateOrderToDelivered=asyncHandler(async(req,res)=>{
    const order = await Order.findById(req.params.id);

    if(!order) {
        res.status(404);
        throw new Error("Order not found");
    }

    order.isDelivered=true;
    order.deliveredAt=Date.now();

    const updatedOrder=await order.save();

    res.status(200).json(updatedOrder);
});

const getOrders=asyncHandler(async(req,res)=>{

    const orders=await Order.find({}).populate("user", "id name");

    res.json(orders); 
});

export {
    addOrderItem,
    getMyOrders,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    getOrders,
};