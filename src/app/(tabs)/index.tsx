import { Link, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
const Index = () => {
  const router = useRouter();
  return (
    <View>
      <Text>Index</Text>
      <Link href={"/about"}>About</Link>
      <Pressable onPress={() => router.push("/sign-in")}>
        <Text>Go to auth page</Text>
      </Pressable>
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({});
