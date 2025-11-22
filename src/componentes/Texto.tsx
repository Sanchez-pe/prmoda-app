import React from "react";
import { Text, TextStyle, StyleSheet, TextProps } from "react-native";

interface TextoProps extends TextProps {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
}

export default function Texto({ children, style, ...rest }: TextoProps) {
  return (
    <Text style={[estilos.padrao, style]} {...rest}>
      {children}
    </Text>
  );
}

const estilos = StyleSheet.create({
  padrao: {
    fontFamily: "FontePadrao", // certifique-se que a fonte está carregada via `expo-font` ou similar
    fontSize: 16,
    textAlign: "justify",
    color: "#333",
  },
});
