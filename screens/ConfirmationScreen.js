import { Text, View, StyleSheet } from "react-native";

export default function App({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Form Submitted</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0ededff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    width: 100,
    height: 50,
    borderColor: "#bebebeff",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: "#fff",
    textAlign: 'center'
  },
});