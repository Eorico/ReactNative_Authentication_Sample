import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { auth } from "../../firebase/firebase";

export default function HomeScreen () {
    //screen ng home
    const user = auth.currentUser;

    const LogOutLogic = async () => {
        await signOut(auth);
        router.replace('/auth/Login');
    };

    return (
        <ImageBackground
            source={require('../../assets/images/Home_bg.png')}
            style={{ flex: 1 }}
        >
            <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>

                <Text style={{ textAlign: 'center', fontSize: 50, marginBottom: 10 }}>Hello, {user?.displayName || 'User'}</Text>

                <TouchableOpacity
                    onPress={LogOutLogic}
                    style={{
                        backgroundColor: '#FF9D00',
                        padding: 15,
                        borderRadius: 10
                    }}
                >
                    <Text style={{ color: 'black', textAlign: 'center', fontWeight: 'bold' }}>
                        Logout
                    </Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}