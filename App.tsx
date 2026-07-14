import { StatusBar } from "expo-status-bar";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function App() {
  const [image, setImage] = useState("");

  const pickImage = async () => {
    let request = await ImagePicker.requestMediaLibraryPermissionsAsync();
    console.log("request", request);

    if (request.status !== "granted") {
      alert("Permission to access media library is required!");
      return;
    } else {
      // No permissions request is necessary for launching the image library
      let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    }
  };
  const cameraImage = async () => {
    let request = await ImagePicker.requestCameraPermissionsAsync();
    console.log("request", request);

    if (request.status !== "granted") {
      alert("Permission to access camera is required!");
      return;
    } else {
      // No permissions request is necessary for launching the camera
      let result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    }
  };
  return (
    <View style={styles.container}>
      <Text>Hello Expo app!</Text>
      <StatusBar style="auto" />
      <View style={{ marginVertical: 20, flexDirection: "row" }}>
        <Pressable onPress={pickImage} style={styles.button}>
          <Text style={styles.buttonText}> Pick Gallery Image</Text>
        </Pressable>
        <Pressable onPress={cameraImage} style={styles.button}>
          <Text style={styles.buttonText}> Pick Camera Image</Text>
        </Pressable>
      </View>
      {image ? (
        <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "brown",
    padding: 10,
    borderRadius: 5,
    marginVertical: 20,
    marginHorizontal: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});
