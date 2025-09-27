import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { MaterialCommunityIcons } from "@expo/vector-icons";



import { Colors } from "../../constants/Utils.js";

export default function TabLayout(){
    return(
        <Tabs screenOptions={{
             headerShown:false, 
             tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.secondary,
             }}>
            <Tabs.Screen
                name="index"
                options={{
                    title:"",
                    tabBarIcon: ({ focused }) => (
                        <MaterialCommunityIcons
                            size={27}
                            name={focused ? "home" : "home-outline"}
                            color={focused ? Colors.primary : Colors.secondary}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="orders"
                options={{
                    title:"",
                    tabBarIcon: ({ focused }) => (
                        <MaterialCommunityIcons
                            size={27}
                            name={focused ? "cart" : "cart-outline"}
                            color={focused ? Colors.primary : Colors.secondary}
                        />
                    ),
                }}
            />
           <Tabs.Screen
                name="profile"
                options={{
                    title:"",
                    tabBarIcon: ({ focused }) => (
                        <MaterialCommunityIcons
                            size={27}
                            name={focused ? "account" : "account-outline"}
                            color={focused ? Colors.primary : Colors.secondary}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

