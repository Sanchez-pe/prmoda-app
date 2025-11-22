import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import { supabase } from "../../lib/supabase";
import Texto from "../../componentes/Texto";
import estilos from "./estilosPerfil";

export default function Perfil({ navigation }: any) {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    carregarPerfil();
  }, []);

  async function carregarPerfil() {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;
    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível carregar o perfil.");
      return;
    }

    setProfile(data);
  }

  async function logout() {
    await supabase.auth.signOut();
    navigation.replace("Login");
  }

  // Abre a câmera para tirar foto
  async function escolherFoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permissão necessária",
        "Precisamos de acesso à câmera para tirar sua foto."
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (result.canceled) return;

    const foto = result.assets[0];
    await uploadFoto(foto.uri);
  }

  // Faz upload da foto para o Supabase Storage e atualiza avatar_url
  async function uploadFoto(uri: string) {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) return;

      // pega os bytes da imagem
      const response = await fetch(uri);
      const arrayBuffer = await response.arrayBuffer();

      // define nome/ extensão do arquivo
      const fileExt = uri.split(".").pop()?.toLowerCase() || "jpeg";
      const filePath = `${user.id}.${fileExt}`;

      // faz upload usando arrayBuffer
      const { data, error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, arrayBuffer, {
          contentType: `image/${fileExt}`,
          upsert: true, // sobrescreve a mesma foto sempre
        });

      if (uploadError) throw uploadError;

      // gera URL pública
      const { data: publicURL } = supabase.storage
        .from("avatars")
        .getPublicUrl(data.path);

      // atualiza avatar_url no profile
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: publicURL.publicUrl })
        .eq("id", user.id);

      if (updateError) throw updateError;

      // recarrega os dados na tela
      await carregarPerfil();
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Não foi possível atualizar sua foto.");
    }
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* CARD PRINCIPAL: AVATAR + NOME + EMAIL */}
      <View style={estilos.card}>
        <TouchableOpacity onPress={escolherFoto}>
          {profile?.avatar_url ? (
            <Image
              source={{ uri: profile.avatar_url }}
              style={estilos.avatar}
            />
          ) : (
            <View style={estilos.avatarPlaceholder}>
              <Ionicons name="person" size={50} color="#9ca3af" />
            </View>
          )}
        </TouchableOpacity>

        <Texto style={estilos.nome}>{profile?.full_name}</Texto>
        <Texto style={estilos.email}>{profile?.email}</Texto>
      </View>

      {/* CARD DE OPÇÕES */}
      <View style={estilos.cardOpcoes}>
        <TouchableOpacity
          style={estilos.opcao}
          onPress={() => navigation.navigate("ListaDesejos")}
        >
          <Ionicons name="heart-outline" size={22} color="#111827" />
          <Texto style={estilos.opcaoTexto}>Itens favoritos / salvos</Texto>
        </TouchableOpacity>

        <View style={estilos.divisor} />

        <TouchableOpacity
          style={estilos.opcao}
          onPress={() => navigation.navigate("EditarPerfil")}
        >
          <Ionicons name="create-outline" size={22} color="#111827" />
          <Texto style={estilos.opcaoTexto}>Editar perfil</Texto>
        </TouchableOpacity>
      </View>

      {/* BOTÃO SAIR */}
      <TouchableOpacity style={estilos.botaoLogout} onPress={logout}>
        <Texto style={estilos.textoLogout}>Sair da conta</Texto>
      </TouchableOpacity>
    </ScrollView>
  );
}
