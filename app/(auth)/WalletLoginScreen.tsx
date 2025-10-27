import React, { useRef, useEffect } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { WebView } from "react-native-webview";

export default function WalletWebView() {
  const webRef = useRef(null);

  // This is the address you want to use
  const walletAddress = "0x42223C65dF9fbD5df89e3aE827262732e1d49D79";

  // Send the wallet address to the web page after it loads
  const onWebViewLoad = () => {
    const jsCode = `
      if (window.onWalletConnected) {
        window.onWalletConnected('${walletAddress}');
      }
      true;
    `;
    webRef.current.injectJavaScript(jsCode);
  };

  // Optional: Receive messages from web page
  const handleMessage = (event) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "SOME_ACTION") {
        Alert.alert("Web says:", data.message);
      }
    } catch (err) {
      console.log("Message error:", err);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        ref={webRef}
        source={{ uri: "https://privvy.netlify.app/wallet" }} // Your Netlify page
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        onLoadEnd={onWebViewLoad}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
