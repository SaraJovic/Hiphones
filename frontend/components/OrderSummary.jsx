
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { Colors } from "../constants/Utils.js";
import { useCreateOrderMutation } from "../slices/orderApiSlice.js";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "expo-router"
import Toast from "react-native-toast-message";
import { clearCart, clearCartItems } from "../slices/cartSlice.js";
import React,{ useEffect, useState } from "react";


const OrderSummary = ({
  order,
  userInfo,
  isDelivered,
  isLoadingDeliver,
  onMarkAsDelivered,
}) => {
  const router = useRouter();

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Order Summary</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.text}>Items</Text>
        <Text style={styles.textPrice}>${order.itemsPrice}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.text}>Shipping</Text>
        <Text style={styles.textPrice}>${order.shippingPrice}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.text}>Tax</Text>
        <Text style={styles.textPrice}>${order.taxPrice}</Text>
      </View>
      <View style={[styles.summaryRow, styles.totalRow]}>
        <Text style={styles.totalText}>Total</Text>
        <Text style={styles.totalText}>${order.totalPrice}</Text>
      </View>

       <View style={styles.paymentSection}>
        {userInfo?.isAdmin && !isDelivered && (
          <TouchableOpacity
            style={styles.button}
            onPress={onMarkAsDelivered}
            disabled={isLoadingDeliver}
          >
            <Text style={styles.buttonText}>
              {isLoadingDeliver ? "Processing..." : "Mark as Delivered"}
            </Text>
          </TouchableOpacity>
        )}

       
        <TouchableOpacity
          style={[styles.button, { marginTop: 16 }]}
          onPress={() => router.push("/")}
        >
          <Text style={styles.buttonText}>Go to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    padding: 24,
    borderRadius: 12,
    shadowColor: Colors.darkGray,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.textColor,
    marginBottom: 16,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: Colors.secondaryTextColor,
  },
  textPrice: {
    fontSize: 16,
    color: Colors.textColor,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: Colors.lightGray,
    paddingTop: 16,
    marginTop: 8,
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.textColor,
  },
  paymentSection: {
    marginTop: 24,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  buttonDisabled: {
    backgroundColor: Colors.lightGray,
  },
});

export default OrderSummary;
