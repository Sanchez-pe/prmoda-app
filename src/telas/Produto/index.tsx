import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import { supabase } from "../../lib/supabase";
import Texto from "../../componentes/Texto";
import estilos from "./estilosProduto";

type Produto = {
  id: string;
  name: string;
  description: string | null;
  price: string | number;
  code: string;
  quantity: number;
  image_url?: string | null;
};

export default function Produto() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [favoritesMap, setFavoritesMap] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation: any = useNavigation();

  async function carregarProdutos() {
    try {
      if (!refreshing) setLoading(true);

      // Produtos
      const { data: products, error: prodError } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (prodError) {
        console.log(prodError);
        return;
      }

      setProdutos((products || []) as Produto[]);

      // Favoritos do usuário (se logado)
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        setFavoritesMap({});
        return;
      }

      const { data: favs, error: favError } = await supabase
        .from("favorites")
        .select("id, product_id")
        .eq("user_id", user.id);

      if (favError) {
        console.log(favError);
        return;
      }

      const map: Record<string, string> = {};
      (favs || []).forEach((f: any) => {
        map[f.product_id] = f.id;
      });
      setFavoritesMap(map);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarProdutos();
    }, [])
  );

  function onRefresh() {
    setRefreshing(true);
    carregarProdutos();
  }

  function formatarPreco(valor: string | number) {
    const numero = Number(valor || 0);
    return `R$ ${numero.toFixed(2).replace(".", ",")}`;
  }

  function irParaDetalhes(produto: Produto) {
    navigation.navigate("DetalheProduto", { produto });
  }

  async function toggleFavorito(produtoId: string) {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) {
        Alert.alert(
          "Atenção",
          "Você precisa estar logado para usar a lista de desejos."
        );
        return;
      }

      const favoritoExistenteId = favoritesMap[produtoId];

      if (favoritoExistenteId) {
        // remover
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("id", favoritoExistenteId);

        if (error) throw error;

        setFavoritesMap((prev) => {
          const novo = { ...prev };
          delete novo[produtoId];
          return novo;
        });
      } else {
        // adicionar
        const { data, error } = await supabase
          .from("favorites")
          .insert({
            user_id: user.id,
            product_id: produtoId,
          })
          .select("id, product_id")
          .single();

        if (error) throw error;

        setFavoritesMap((prev) => ({
          ...prev,
          [data.product_id]: data.id,
        }));
      }
    } catch (err: any) {
      console.log(err);
      Alert.alert(
        "Erro",
        err?.message || "Não foi possível atualizar seus favoritos."
      );
    }
  }

  function renderItem({ item }: { item: Produto }) {
    const isFavorite = !!favoritesMap[item.id];

    return (
      <TouchableOpacity
        style={estilos.card}
        onPress={() => irParaDetalhes(item)}
        activeOpacity={0.8}
      >
        {/* IMAGEM */}
        {item.image_url ? (
          <Image source={{ uri: item.image_url }} style={estilos.imagem} />
        ) : (
          <View style={estilos.imagemPlaceholder}>
            <Texto style={estilos.imagemPlaceholderTexto}>Sem imagem</Texto>
          </View>
        )}

        {/* INFO */}
        <View style={estilos.info}>
          <View style={estilos.linhaTopo}>
            <View style={{ flex: 1 }}>
              <Texto style={estilos.nome} numberOfLines={1}>
                {item.name}
              </Texto>
              <Texto style={estilos.preco}>
                {formatarPreco(item.price)}
              </Texto>
            </View>

            <TouchableOpacity
              onPress={() => toggleFavorito(item.id)}
              style={estilos.botaoFavorito}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={20}
                color={isFavorite ? "#ef4444" : "#9ca3af"}
              />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (loading && !refreshing) {
    return (
      <View style={estilos.containerLoading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={
          produtos.length === 0
            ? estilos.listaVaziaContainer
            : estilos.listaConteudo
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Texto style={estilos.listaVaziaTexto}>
            Nenhum produto cadastrado no momento.
          </Texto>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
