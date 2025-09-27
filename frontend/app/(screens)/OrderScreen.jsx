import React, { useEffect } from "react";
import { View, Text, ScrollView, Image, StyleSheet, ActivityIndicator, Platform } from "react-native";
import { useRoute } from "@react-navigation/native";
import { useGetOrderDetailsQuery, useDeliverOrderMutation,useCreateOrderMutation } from "../../slices/orderApiSlice.js";
import Message from "../../components/Message";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Utils";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "@react-native-community/blur";
import OrderDetails from "../../components/OrderDetails.jsx";
import OrderItems from "../../components/OrderItems.jsx";
import OrderSummary from "../../components/OrderSummary.jsx";
import PaymentStatus from "../../components/PaymentStatus.jsx";
import { useSelector } from "react-redux";



const OrderScreen = () => {
  const route = useRoute();
  const { orderId } = route.params;

  const [createOrder, { isLoading: isCreatingOrder, error: createOrderError }] = useCreateOrderMutation();
  const router = useRouter();


  const { 
    data: order,
    isLoading:isLoadingOrder, 
    error:orderError, 
    refetch:refetchOrder } = useGetOrderDetailsQuery(orderId);

  const [deliverOrder, {isLoading:isLoadingDeliver,error:deliverError}]=useDeliverOrderMutation();

  const {userInfo}=useSelector((state)=>state.auth);
useEffect(() => {
  if (orderError) {
    Toast.show({
      type: "error",
      text1: "Error",
      text2: orderError?.data?.message || "Failed to load order details.",
      position: "top",
      visibilityTime: 7000,
    });
  }

  if (deliverError) {
    Toast.show({
      type: "error",
      text1: "Delivery Error",
      text2: deliverError?.data?.message || "Failed to mark order as delivered.",
      position: "top",
      visibilityTime: 7000,
    });
  }
}, [orderError, deliverError]);
  

  if (orderError) {
    return (
      <Message variant="danger">
        {orderError?.data?.message || orderError.error}
      </Message>
    );
  }

  const deliverHandler = async () =>  { 
    try 
      { 
        await deliverOrder(orderId).unwrap(); 
        refetchOrder(); //da se updejtuje korisnicki interfejs
        Toast.show({ 
          type: "success", 
          text1: "Success", 
          text2: "Order marked as delivered!", 
          position: "top", 
          visibilityTime: 7000, 
        }); 
      } catch (err) { 
        Toast.show({ 
          type: "error", 
          text1: "Delivery Error", 
          text2: err?.data?.message || "Could not mark order as delivered.", 
          position: "top", 
          visibilityTime: 7000, 
        }); 
      } 
    };

    

    
    if (isLoadingOrder) { 
      return ( 
        <View style={styles.center}> 
          <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading order details...</Text> 
        </View> 
        ); 
      }

   if (orderError) { 
    return ( 
      <View style={styles.center}> 
        <Text style={styles.errorText}> Error: {orderError?.data?.message || "Failed to load order details"} </Text> 
      </View> 
      ); 
    }

    if (!order) { 
      return ( 
      <View style={styles.center}> 
        <Text style={styles.errorText}> Order not found or no data available. </Text> 
      </View> 
      ); 
    }


  return (
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
          <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.mainTitle}>Order {order._id}</Text>
    
            <OrderDetails order={order} />
            <PaymentStatus order={order} />
            <OrderItems items={order.orderItems} />
            <OrderSummary
              order={order}
              userInfo={userInfo}
              isLoadingDeliver={isLoadingDeliver}
              onMarkAsDelivered={deliverHandler}
            />
          </ScrollView>
           </SafeAreaView>
  );
};

export default OrderScreen;

const styles = StyleSheet.create({
  safeArea: {
      flex: 1,
      backgroundColor: Colors.offWhite,
      paddingTop: Platform.OS === "android" ? 25 : 0,
    },
    container: {
      padding: 16,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: Colors.offWhite,
    },
    mainTitle: {
      fontSize: 20,
      fontWeight: "bold",
      color: Colors.primary,
      marginBottom: 24,
      textAlign: "start",
    },
    loadingText: {
      marginTop: 10,
      color: Colors.secondaryTextColor,
      fontSize: 16,
      textAlign: "center",
      fontWeight: "500",
    },
    errorText: {
      color: Colors.danger,
      textAlign: "center",
      marginVertical: 10,
      fontSize: 16,
    },
    loadingOverlay: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      justifyContent: "center",
      alignItems: "center",
    },

    loadingContainer: {
      padding: 20,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
});
