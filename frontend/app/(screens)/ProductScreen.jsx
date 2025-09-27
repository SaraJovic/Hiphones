import { 
    StyleSheet,
    Text, 
    View,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Platform, 
    SafeAreaView 
    } from 'react-native';
import React, {useState, useEffect,useCallback} from 'react';

import Toast from 'react-native-toast-message';
import { useLocalSearchParams, useRouter } from "expo-router";
import {useGetProductDetailsQuery, useCreateReviewMutation} from "../../slices/productsApiSlice.js";
import  { MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from '../../constants/Utils.js';
import Message from "../../components/Message.jsx";
import ProductImageCard from '../../components/ProductImageCard.jsx';
import ProductDetailsCard from '../../components/ProductDetailsCard.jsx';
import {useSelector,useDispatch} from "react-redux";
import {addToCart} from "../../slices/cartSlice.js";
import ProductReviewsSection from '../../components/ProductReviewsSection.jsx';
import AddReviewModal from '../../components/AddReviewModal.jsx';
import {useFocusEffect} from "@react-navigation/native";





const ProductScreen = () => {

    const { productId } = useLocalSearchParams(); // params iz URL-a
    const router = useRouter();
    const dispatch = useDispatch();

    const [qty,setQty]=useState(1);//pocetna vrednost ovog statea je 1
    const [isReviewModalOpen, setIsReviewModalOpen]=useState(false);
    const [rating,setRating]=useState(0);
    const [comment,setComment]=useState("");


    const {userInfo}=useSelector((state)=>state.auth);
   // const disableAddToCart=product?.countInStock===0;

    const [createReview, {isLoading: loadingProductReview}] = useCreateReviewMutation();

    useEffect(()=> {
        if(!productId) {
            Toast.show({
                type:"error",
                text1:"error",
                text2:
                    "ProductId not found, please try again.",
                    position:"top",
                    visibilityTime:7000,
            });
            router.back();
        }
    }, [productId, router]);//useEffect se koristi kada se komponenta prvi put prikiaze i svaki put kada se productId ili navigation promeni

    const {
        data:product,
        isLoading,
        refetch,
        error
    } = useGetProductDetailsQuery(productId);

    useFocusEffect(
        useCallback(()=>{
            refetch();
        }, [refetch])
    );

    if(isLoading){
        return(
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Colors.primary}/>
            </View>
        );
    }

    if(error){
        const errorMessage = error?.data?.message || error.error;

        return(
            <View style={styles.center}>
                <Message variant="error">{errorMessage}</Message>
                <TouchableOpacity onPress={()=>router.back()} style={styles.errorBackButton}>
                    <Text style={styles.errorBackButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if(!product) {
        return(
            <View style={styles.center}>
                <Message variant="info">No product data available</Message>
                <TouchableOpacity onPress={()=>router.back()} style={styles.errorBackButton}>
                    <Text style={styles.errorBackButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }




    const handleAddToCart=()=>{
        if(product){
            dispatch(addToCart({...product,qty}));
            router.push("/Cart");
        } else {
            Toast.show({
                type:"error",
                text1:"Error",
                text2:"Product data not loaded yet. Cannot add to cart",
                position:"top",
                visibilityTime:7000,
            });
        }
    };

    

    

    const submitReviewHandler = async() => {
        try {
            if(!rating || rating===0){
                Toast.show({
                    type:"error",
                    text1:"Error",
                    text2:"Please select a rating before submit.",
                    position:"top",
                    visibilityTime:4000,
                });
                return;
            }

            if(!comment.trim()){
                Toast.show({
                    type:"error",
                    text1:"Error",
                    text2:"Please write a comment before submit.",
                    position:"top",
                    visibilityTime:4000,
                });
                return;
            }

            await createReview({
                productId,
                rating,
                comment,
            }).unwrap();

            refetch();

            Toast.show({
                type:"success",
                text1:"Success",
                text2:"Review created successfully.",
                position:"top",
                visibilityTime:7000,
            });

            setRating(0);
            setComment("");
            setIsReviewModalOpen(false);
        } catch (error) {
            const errorMessage=error?.data?.message || error.error;

            if(errorMessage.toLowerCase().includes("already reviewed")){
                setIsReviewModalOpen(false);
            }
            Toast.show({
                type:"error",
                text1:"Error",
                text2:errorMessage,
                position:"top",
                visibilityTime:5000,
            });
        }
    };


  return (
    <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
            <TouchableOpacity
            onPress={()=>router.back()}
            style={styles.backButton}
            >
            <MaterialCommunityIcons name='arrow-left-circle' size={40} color={Colors.primary}/>
            </TouchableOpacity>
            <ProductImageCard imageUrl={product.image}/>
            <ProductDetailsCard
                product={product}
                qty={qty}
                setQty={setQty}
                handleAddToCart={handleAddToCart}
                disableAddToCart={product?.countInStock===0}
            />

            <ProductReviewsSection
                reviews={product.reviews}
                userInfo={userInfo}
                onAddReviewPress={()=>setIsReviewModalOpen(true)}
            />
        </ScrollView>
        <AddReviewModal
            isVisible={isReviewModalOpen}
            onClose={()=>setIsReviewModalOpen(false)}
            rating={rating}
            setRating={setRating}
            comment={comment}
            setComment={setComment}
            onSubmit={submitReviewHandler}
            isLoading={loadingProductReview}
        />
    </SafeAreaView>
  );
};

export default ProductScreen;

const styles = StyleSheet.create({
    safeArea:{
        flex:1,
        backgroundColor:Colors.offWhite,
        paddingTop:Platform.OS==="android"?25:0,
    },
    center:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:Colors.offWhite,
        padding:20,
    },
    errorBackButton:{
        backgroundColor:Colors.primary,
        paddingVertical:12,
        paddingHorizontal:25,
        borderRadius:10,
        marginTop:20,
        shadowColor:"#0000",
        shadowOffset:{width:0, height:2},
        shadowOpacity:0.2,
        shadowRadius:3,
        elevation:2,
    },
   errorBackButtonText:{
    color:Colors.white,
    fontWeight:"600",
    fontSize:16,
   },
    container:{
        padding:18,
        paddingBottom:30,

    },
    backButton:{
        marginVertical:10,
        alignSelf:"flex-start",
    },
});