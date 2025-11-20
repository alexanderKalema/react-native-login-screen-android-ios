import React from "react";

import styles from "./style";
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { Button, SocialIcon } from "react-native-elements";
import {
  LoginManager,
  AccessToken,
  Settings
} from 'react-native-fbsdk-next';

// Initialize Facebook SDK
Settings.initializeSDK();

export default function LoginScreen() {
  const onLoginPress = () => {};

  const onFbLoginPress = async () => {
    try {
      const result = await LoginManager.logInWithPermissions(['public_profile', 'user_friends', 'email']);

      if (result.isCancelled) {
        Alert.alert('Login was cancelled');
      } else {
        // Get the access token
        const data = await AccessToken.getCurrentAccessToken();

        if (data) {
          // You can now use the access token to make API calls
          const response = await fetch(
            `https://graph.facebook.com/me?access_token=${data.accessToken}&fields=id,name,email`
          );
          const userInfo = await response.json();
          Alert.alert("Logged in!", `Hi ${userInfo.name}!`);
        } else {
          Alert.alert('Something went wrong obtaining the access token');
        }
      }
    } catch (error) {
      Alert.alert(`Facebook Login Error: ${error.message}`);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.containerView} behavior="padding">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.loginScreenContainer}>
          <View style={styles.loginFormView}>
            <Text style={styles.logoText}>Instamobile</Text>
            <TextInput
              placeholder="Username"
              placeholderColor="#c4c3cb"
              style={styles.loginFormTextInput}
            />
            <TextInput
              placeholder="Password"
              placeholderColor="#c4c3cb"
              style={styles.loginFormTextInput}
              secureTextEntry={true}
            />
            <Button
              buttonStyle={styles.loginButton}
              onPress={() => onLoginPress()}
              title="Login"
            />
            <Button
              containerStyle={styles.fbLoginButton}
              type="clear"
              onPress={() => onFbLoginPress()}
              title="Login With Facebook"
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
