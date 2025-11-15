import { Stack } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { ActivityIndicator, View, Image, Dimensions } from "react-native";
import { auth } from "../firebase/firebase";

export default function RootLayout() {
  const [init, setInit] = useState(true);
  const [user, setUser] = useState<any>(null);

  const Logo = require('@/assets/images/Home_bg.png');
  const {width, height} = Dimensions.get('window');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currUser) => {
      setUser(currUser);
      setTimeout(() => {
        setInit(false);
      }, 3000);
    });

    return unsub;
  }, []);

  if (init) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Image 
          source={Logo}
          style={{ width: width * 1, height: height * 1}}
          resizeMode="contain"
        />
        <ActivityIndicator size={'large'} color={'#FF9D00'} style={{ marginTop: -300 }}/>
      </View>
    );
  }
 
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {
        user ? (
          <Stack.Screen name="home"/>
        ) : (
          <Stack.Screen name="auth"/>
        )
      }
      <Stack.Screen name="notfound"/>
    </Stack>
  );
}
