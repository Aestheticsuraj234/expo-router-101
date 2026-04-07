import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const DocsSlugPage = () => {
  const { slug } = useLocalSearchParams();
  const routes = slug.join(",");
  return (
    <View>
      <Text
        style={{
          fontSize: 30,
          fontWeight: "900",
          color: "indigo",
        }}
      >
        {routes}
      </Text>
    </View>
  );
};

export default DocsSlugPage;

const styles = StyleSheet.create({});
