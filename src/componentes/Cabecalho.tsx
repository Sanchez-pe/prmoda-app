// src/componentes/Cabecalho.tsx
import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Texto from './Texto';

type Props = {
  titulo: string;
};

export default function Cabecalho({ titulo }: Props) {
  return (
    <View style={estilos.container}>
      <Image
        source={require('../../assets/logo.png')}
        style={estilos.logo}
      />
      <Texto style={estilos.titulo}>{titulo}</Texto>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  logo: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
    marginRight: 12,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
});
