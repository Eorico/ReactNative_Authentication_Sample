import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { Alert, ImageBackground, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth } from "../../firebase/firebase";

export default function LoginScreen () {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const [showPass, setShowPass] = useState(false);

    const LoginLogic = async () => {
        try {
            await signInWithEmailAndPassword(auth, email, pass);
            router.replace('/home/homeScreen');
        } catch (e: any) {
            Alert.alert('Login Invalid', 'Invalid Email or Password')
        }
    };

    return (
        <KeyboardAvoidingView
                style={{ flex: 1, backgroundColor: 'white', marginBottom: 0 }}
                behavior={Platform.OS === "ios" ? "padding" : "padding"}
        >

            <ImageBackground
                source={require('../../assets/images/Login_bg.png')}
                style={{ flex: 1 }}
                resizeMode="cover"
            >
                
                <View
                    style={{ flex: 1, justifyContent: 'center', padding: 10, marginTop: 350 }}
                >

                    <Text
                        style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}
                    >
                        Login
                    </Text>

                    <TextInput 
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                        style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 10, paddingRight: 45 }}
                    />
                    
                    <View style={{ position: 'relative', marginBottom: 10}}>
                        <TextInput 
                            placeholder="Password"
                            value={pass}
                            onChangeText={setPass}
                            secureTextEntry={!showPass}
                            style={{ borderWidth: 1, marginBottom: 10, padding: 15, borderRadius: 10, borderColor: 'black' }}
                        />

                        <TouchableOpacity 
                            style={{ position: 'absolute', right: 15, top: '50%', transform: [{ translateY: -16 }] }}
                            onPress={() => setShowPass(!showPass)}
                        >
                            <Ionicons name={showPass ? "eye-off" : "eye"} size={24} color="#030303ab" />
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity 
                        onPress={LoginLogic}
                        style={{ backgroundColor: '#FF9D00', padding: 15, borderRadius: 10, marginBottom: 10 }}
                    >
                        <Text
                            style={{ color: 'black', textAlign: 'center', fontWeight: 'bold', fontSize: 15 }}
                        >
                            Login
                        </Text>
                    </TouchableOpacity>

                    <Text
                        style={{ marginTop: 20, color: 'blue', textAlign: 'center' }}
                        onPress={() => router.push('/auth/Signin')}
                    >
                        Don't have an acocunt? Sign Up
                    </Text>

                </View>

            </ImageBackground>
    </KeyboardAvoidingView>
    );
};