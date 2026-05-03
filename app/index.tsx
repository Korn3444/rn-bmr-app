import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loop.start();

    const timer = setTimeout(() => {
      router.replace("/bmr");
    }, 1500);

    return () => {
      loop.stop();
      clearTimeout(timer);
    };
  }, [router, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.topSafeArea} />

      <View style={styles.centerWrap}>
        <View style={styles.logoRing}>
          <View style={styles.logoGlow}>
            <Text style={styles.avatar}>❤️</Text>
          </View>
        </View>

        <Text style={styles.title}>BMR Calcolatore</Text>

        <Animated.View style={[styles.loader, { transform: [{ rotate }] }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7b9cb",
  },
  topSafeArea: {
    height: 52,
  },
  centerWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 40,
  },
  logoRing: {
    width: 210,
    height: 210,
    borderRadius: 105,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.10)",
  },
  logoGlow: {
    width: 160,
    height: 160,
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  avatar: {
    fontSize: 80,
  },
  title: {
    marginTop: 54,
    fontSize: 30,
    fontFamily: "Prompt_700Bold",
    color: "#9628f0",
    textShadowColor: "rgba(0,0,0,0.08)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  loader: {
    marginTop: 22,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.45)",
    borderTopColor: "rgba(255,255,255,0.95)",
  },
});
