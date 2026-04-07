import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ProfileIdPage = () => {
  const { userId, profileId } = useLocalSearchParams();
  return (
    <View>
      <Text>ProfileIdPage {profileId}</Text>
      <Text>UserId {userId}</Text>
    </View>
  );
};

export default ProfileIdPage;

const styles = StyleSheet.create({});
