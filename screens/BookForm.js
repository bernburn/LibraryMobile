import { Button, StyleSheet, TextInput, View } from "react-native";
import { useState } from "react";

export default function App({ navigation }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [publishedDate, setPublishedDate] = useState("");
  const [genre, setGenre] = useState("");
  const [dateAdded, setDateAdded] = useState("");

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={setTitle} 
        value={title}
        placeholder="Title"
      />
      <TextInput
        style={styles.input}
        onChangeText={setAuthor}
        value={author}
        placeholder="Author"
      />
      <TextInput
        style={styles.input}
        onChangeText={setIsbn}
        value={isbn}
        placeholder="ISBN"
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        onChangeText={setPublishedDate}
        value={publishedDate}
        placeholder="Published Date"
      />
      <TextInput
        style={styles.input}
        onChangeText={setGenre}
        value={genre}
        placeholder="Genre"
      />
      <TextInput
        style={styles.input}
        onChangeText={setDateAdded}
        value={dateAdded}
        placeholder="Date Added"
      />
      <Button title="Submit" onPress={() => navigation.navigate("Submitted")} />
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
  input: {
    width: "80%",
    height: 50,
    borderColor: "#bebebeff",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
});