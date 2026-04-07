import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const About = () => {
  return (
    <View>
      <Text>About</Text>
      <Link href={"/details"}>Go to details</Link>
    </View>
  );
};

export default About;

const styles = StyleSheet.create({});
