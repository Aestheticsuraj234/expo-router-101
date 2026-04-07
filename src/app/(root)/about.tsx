import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const AboutScreen = () => {
  return (
    <View>
      <Text>AboutScreen</Text>
      <Link href={"/sign-in"}>Sign In</Link>
      <Link href={"/sign-up"}>Sign Up</Link>
      <Link href={"/details"}>Details </Link>
    </View>
  );
};

export default AboutScreen;

const styles = StyleSheet.create({});
