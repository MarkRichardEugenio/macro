import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BottomTabNavigator from "./BottomTabNavigator";
import DetailsScreen from "../screens/DetailsScreen";
import VoucherScreen from "../screens/VoucherScreen";
import CartScreen from "../screens/CartScreen";
import OrderHistoryScreen from "../screens/OrderHistoryScreen";

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false}}>
        <Stack.Screen name="Tabs" component={BottomTabNavigator}/>
        <Stack.Screen name="Details" component={DetailsScreen}/>
        <Stack.Screen name="Voucher" component={VoucherScreen}/>
        <Stack.Screen name="Cart" component={CartScreen}/>
        <Stack.Screen name="History" component={OrderHistoryScreen}/>
    </Stack.Navigator>
  );
}