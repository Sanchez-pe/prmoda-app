import React, { useEffect, useState } from "react";
import { View, ScrollView, Image, TouchableOpacity, Alert } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import Texto from "../../componentes/Texto";
import { supabase } from "../../lib/supabase";
import estilos from "./estilosDetalheProduto";

type Produto = {
  id: string;
  name: string;
  description: string | null;
  price: string | number;
  code: string;
  quantity: number;
  image_url?: string | null;
};

type RouteParams = {
  produto: Produto;
};

export default function DetalheProduto() {
  const route = useRoute<RouteProp<Record<string, RouteParams>, string>>();
  const { produto } = route.params;

  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState<string | null>(null);

  useEffect(() => {
    verificarFavorito();
  }, []);

  function formatarPreco(valor: string | number) {
    const numero = Number(valor || 0);
    return `R$ ${numero.toFixed(2).replace(".", ",")}`;
  }

  const esgotado = produto.quantity <= 0;

  async function verificarFavorito() {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) {
        setIsFavorite(false);
        setFavoriteId(null);
        return;
      }

      const { data, error } = await supabase
        .from("favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("product_id", produto.id)
        .maybeSingle();

      if (error && error.code !== "PGRST116") {
        // PGRST116 = no rows
        console.log(error);
        return;
      }

      if (data) {
        setIsFavorite(true);
        setFavoriteId(data.id);
      } else {
        setIsFavorite(false);
        setFavoriteId(null);
      }
    } catch (err) {
      console.log(err);
    }
  }

  async function toggleFavorito() {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        Alert.alert("Atenção", "Você precisa estar logado para usar favoritos.");
        return;
      }

      if (isFavorite && favoriteId) {
        // remover dos favoritos
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("id", favoriteId);

        if (error) throw error;

        setIsFavorite(false);
        setFavoriteId(null);
        Alert.alert("Pronto", "Produto removido da sua lista de desejos.");
      } else {
        // adicionar aos favoritos
        const { data, error } = await supabase
          .from("favorites")
          .insert({
            user_id: user.id,
            product_id: produto.id,
          })
          .select("id")
          .single();

        if (error) throw error;

        setIsFavorite(true);
        setFavoriteId(data.id);
        Alert.alert("Pronto", "Produto adicionado à sua lista de desejos.");
      }
    } catch (err: any) {
      console.log(err);
      Alert.alert(
        "Erro",
        err?.message || "Não foi possível atualizar seus favoritos."
      );
    }
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* IMAGEM */}
      {produto.image_url ? (
        <Image source={{ uri: produto.image_url }} style={estilos.imagem} />
      ) : (
        <View style={estilos.imagemPlaceholder}>
          <Texto style={estilos.imagemPlaceholderTexto}>Sem imagem</Texto>
        </View>
      )}

      <View style={estilos.card}>
        {/* Topo: nome + preço + coração */}
        <View style={estilos.linhaTopo}>
          <View style={{ flex: 1 }}>
            <Texto style={estilos.nome}>{produto.name}</Texto>
            <Texto style={estilos.preco}>{formatarPreco(produto.price)}</Texto>
          </View>

          <TouchableOpacity
            onPress={toggleFavorito}
            style={estilos.botaoFavorito}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={24}
              color={isFavorite ? "#ef4444" : "#9ca3af"}
            />
          </TouchableOpacity>
        </View>

        {produto.description ? (
          <Texto style={estilos.descricao}>{produto.description}</Texto>
        ) : null}

        <View style={estilos.linhaInfo}>
          <Texto style={estilos.label}>Código:</Texto>
          <Texto style={estilos.valor}>{produto.code}</Texto>
        </View>

        <View style={estilos.linhaInfo}>
          <Texto style={estilos.label}>Estoque:</Texto>
          <Texto
            style={[
              estilos.valor,
              esgotado && estilos.estoqueEsgotado,
            ]}
          >
            {esgotado ? "Esgotado" : `${produto.quantity} unidade(s)`}
          </Texto>
        </View>
      </View>
    </ScrollView>
  );
}
