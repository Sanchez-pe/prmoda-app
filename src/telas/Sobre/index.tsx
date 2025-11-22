import React from "react";
import { ScrollView, Image, StatusBar, View } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { TouchableOpacity, Linking } from "react-native";
import { FontAwesome, MaterialIcons } from "@expo/vector-icons";

import Texto from "../../componentes/Texto";
import estilos from "./estilosSobre";

const videoSource = require("../../../assets/video.mp4");

export default function Sobre() {
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    player.play();
  });

  function abrirInstagram() {
    Linking.openURL("https://www.instagram.com/pr.modasocialmasculina/");
  }

  function abrirLocalizacao() {
    Linking.openURL(
      "https://www.google.com/maps/search/?api=1&query=Tv.+José+Ferran,+31+-+Fazenda+da+Juta,+São+Paulo+-+SP,+03977-725"
    );
  }

  function abrirWhatsapp() {
    Linking.openURL(
      "https://wa.me/5511944989592?text=Olá%2C%20gostaria%20de%20saber%20mais%20sobre%20os%20produtos."
    );
  }

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <ScrollView
        style={estilos.sobre}
        contentContainerStyle={estilos.conteudo}
        showsVerticalScrollIndicator={false}
      >
        {/* LOGO */}
        <Image
          source={require("../../../assets/logo.png")}
          style={estilos.logo}
        />

        {/* TEXTO PRINCIPAL */}
        <View style={estilos.card}>
          <Texto style={estilos.titulo}>
            Bem-vindo à PR Moda Social Masculina
          </Texto>
          <Texto style={estilos.texto_sobre}>
            O aplicativo da PR Modas é a solução perfeita para clientes que
            buscam praticidade e estilo. O app oferece uma experiência de compra
            rápida e intuitiva, com coleções de moda social, desde ternos
            elegantes até looks casuais.
            {"\n"}
            {"\n"}
            Com funcionalidades como busca fácil, compras seguras, entregas
            rápidas e promoções exclusivas, a PR Modas coloca a moda de
            qualidade na palma da sua mão. Além disso, o app permite agendamento
            de consultoria de estilo virtual e acompanhamento de pedidos em
            tempo real, tudo para garantir comodidade e satisfação.
            {"\n"}
            {"\n"}
            PR Modas: estilo com praticidade que cabe no seu dia a dia.
          </Texto>
        </View>

        {/* IMAGEM DE DESTAQUE */}
        <Image
          source={require("../../../assets/terno.png")}
          style={estilos.imgsobre}
        />

        {/* VÍDEO / APRESENTAÇÃO */}
        <View style={estilos.card}>
          <Texto style={estilos.subtitulo}>Conheça um pouco mais</Texto>
          <VideoView
            player={player}
            style={estilos.video}
            allowsFullscreen
            allowsPictureInPicture
          />
        </View>

        {/* CONTATO / AÇÕES RÁPIDAS */}
        <View style={estilos.cardContato}>
          <Texto style={estilos.subtitulo}>Fale com a PR Modas</Texto>
          <View style={estilos.linhaContatos}>
            <TouchableOpacity
              style={estilos.botaoContato}
              onPress={abrirInstagram}
            >
              <FontAwesome name="instagram" size={32} color="#E1306C" />
              <Texto style={estilos.labelContato}>Instagram</Texto>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoContato}
              onPress={abrirLocalizacao}
            >
              <MaterialIcons name="location-pin" size={32} color="#EA4335" />
              <Texto style={estilos.labelContato}>Localização</Texto>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoContato}
              onPress={abrirWhatsapp}
            >
              <FontAwesome name="whatsapp" size={32} color="#25D366" />
              <Texto style={estilos.labelContato}>WhatsApp</Texto>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
