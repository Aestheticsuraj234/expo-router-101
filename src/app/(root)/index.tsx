import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      <Link href={"/about"}>Go to About</Link>
      <Link href={"/details"}>Go to Details</Link>
      <Link href={"/overview"}>Go to Overview</Link>
      <Link href={"/overview/user"}>Go to Overview/User</Link>
      <Link href={"/user/123/profile/678"}>Go userId Page</Link>
      <Link href={"/product/0909090"}>Go ProductId Page</Link>
      <Link
        href={"/docs/router/getting-started/advanced/stack/tabs/native-tabs"}
      >
        Go to docs
      </Link>
      <Link href={"/sign-in"}>SignIn</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
