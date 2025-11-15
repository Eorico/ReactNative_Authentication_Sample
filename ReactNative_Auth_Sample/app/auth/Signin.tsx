import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useState } from "react";
import { Alert, ImageBackground, KeyboardAvoidingView, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import { auth } from "../../firebase/firebase";

export default function SignInScreen () {
    // screen ng sign in
    const [name, setname] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");

     const [showPass, setShowPass] = useState(false);

    const SignUpLogic = async () => {
        if (pass !== confirmPass) {
            Alert.alert('Invalid', 'password does not match!');
            return;
        }

        try {
            const userCred = await createUserWithEmailAndPassword(auth, email, pass);

            await updateProfile(userCred.user, {displayName: name});
            router.replace('/auth/Login');
        } catch (e: any) {
            Alert.alert('Sign In Invalid', 'Inputs are invalid')
        }
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: 'white', marginBottom: 0 }}
            behavior={Platform.OS === "ios" ? "padding" : "padding"}
        >

            <ImageBackground
                source={require('../../assets/images/SignUp_bg.png')}
                style={{ flex: 1 }}
                resizeMode="cover"
            >
                 
                    <View style={{ flex: 1, justifyContent: 'center', padding: 20, marginTop: 370}}>

                        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }}>
                            Create Account
                        </Text>

                        <TextInput 
                            placeholder="Name"
                            value={name}
                            onChangeText={setname}
                            style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 10 }}
                        />

                        <TextInput 
                            placeholder="Email"
                            value={email}
                            onChangeText={setEmail}
                            style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 10, borderColor: 'black' }}
                        />
                        
                        <View style={{ position: 'relative', marginBottom: 10}}>    
                            <TextInput 
                                placeholder="Password"
                                value={pass}
                                onChangeText={setPass}
                                style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 10 }}
                                secureTextEntry={!showPass}
                            />

                            <TouchableOpacity 
                                style={{ position: 'absolute', right: 15, top: '50%', transform: [{ translateY: -16 }] }}
                                onPress={() => setShowPass(!showPass)}
                            >
                                <Ionicons name={showPass ? "eye-off" : "eye"} size={24} color="#030303ab" />
                            </TouchableOpacity>

                        </View>

                        <View style={{ position: 'relative', marginBottom: 10}}>
                            <TextInput 
                                placeholder="Confirm Password"
                                value={confirmPass}
                                onChangeText={setConfirmPass}
                                style={{ borderWidth: 1, padding: 12, marginBottom: 10, borderRadius: 10 }}
                                secureTextEntry={!showPass}
                            />

                            <TouchableOpacity 
                                style={{ position: 'absolute', right: 15, top: '50%', transform: [{ translateY: -16 }] }}
                                onPress={() => setShowPass(!showPass)}
                            >
                                <Ionicons name={showPass ? "eye-off" : "eye"} size={24} color="#030303ab" />
                            </TouchableOpacity>

                        </View>
                        <TouchableOpacity
                            onPress={SignUpLogic}
                            style={{ 
                                backgroundColor: '#FF9D00',
                                padding: 15,
                                borderRadius: 10,
                                marginBottom: 10
                            }}
                        >
                            <Text style={{ color: 'black', textAlign: 'center', fontSize: 15, fontWeight: 'bold' }}>
                                Create
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => router.back()}>
                            <Text style={{ color: 'blue', textAlign: 'center', marginTop: 15 }}>
                                Already have an accounrt? Login
                            </Text>
                        </TouchableOpacity>

                    </View>
                
            </ImageBackground>
        </KeyboardAvoidingView>
    );
};