import { useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const SignInScreen = () => {
  const router = useRouter();
  return (
    <View>
      <Text>SignInScreen</Text>
      <Pressable onPress={() => router.back()}>
        <Text>Go to Home</Text>
      </Pressable>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({});
