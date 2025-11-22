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
import { supabase } from "../../lib/supabase";
import Texto from "../../componentes/Texto";
import estilos from "./estilosListaDesejos";

type Produto = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  code: string;
  quantity: number;
  image_url?: string | null;
};

type FavoritoComProduto = {
  favorite_id: string;
  product: Produto;
};

export default function ListaDesejos() {
  const [itens, setItens] = useState<FavoritoComProduto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigation: any = useNavigation();

  async function carregarLista() {
    try {
      if (!refreshing) setLoading(true);

      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;
      if (!user) {
        setItens([]);
        return;
      }

      // 1) favoritos do usuário
      const { data: favs, error: favError } = await supabase
        .from("favorites")
        .select("id, product_id, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (favError) {
        console.log(favError);
        return;
      }

      if (!favs || favs.length === 0) {
        setItens([]);
        return;
      }

      const productIds = favs.map((f) => f.product_id);

      // 2) produtos correspondentes
      const { data: products, error: prodError } = await supabase
        .from("products")
        .select("*")
        .in("id", productIds);

      if (prodError) {
        console.log(prodError);
        return;
      }

      const mapProd = new Map<string, Produto>();
      (products || []).forEach((p: any) => {
        mapProd.set(p.id, p as Produto);
      });

      const lista: FavoritoComProduto[] = favs
        .map((f: any) => {
          const p = mapProd.get(f.product_id);
          if (!p) return null;
          return {
            favorite_id: f.id,
            product: p,
          };
        })
        .filter(Boolean) as FavoritoComProduto[];

      setItens(lista);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    carregarLista();
  }, []);

  useFocusEffect(
    useCallback(() => {
      carregarLista();
    }, [])
  );

  function onRefresh() {
    setRefreshing(true);
    carregarLista();
  }

  function formatarPreco(valor: number) {
    return `R$ ${Number(valor || 0).toFixed(2).replace(".", ",")}`;
  }

  function irParaDetalhes(produto: Produto) {
    navigation.navigate("DetalheProduto", { produto });
  }

  async function removerFavorito(favoriteId: string) {
    try {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("id", favoriteId);

      if (error) throw error;
      carregarLista();
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Não foi possível remover dos favoritos.");
    }
  }

  function renderItem({ item }: { item: FavoritoComProduto }) {
    const produto = item.product;

    return (
      <View style={estilos.card}>
        {/* Imagem */}
        {produto.image_url ? (
          <Image
            source={{ uri: produto.image_url }}
            style={estilos.imagem}
          />
        ) : (
          <View style={estilos.imagemPlaceholder}>
            <Texto style={estilos.imagemPlaceholderTexto}>Sem imagem</Texto>
          </View>
        )}

        {/* Info */}
        <View style={estilos.info}>
          <Texto style={estilos.nome} numberOfLines={1}>
            {produto.name}
          </Texto>
          <Texto style={estilos.preco}>
            {formatarPreco(produto.price)}
          </Texto>

          <View style={estilos.linhaBotoes}>
            <TouchableOpacity
              style={estilos.botaoVer}
              onPress={() => irParaDetalhes(produto)}
            >
              <Texto style={estilos.textoBotaoVer}>Ver detalhes</Texto>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoRemover}
              onPress={() => removerFavorito(item.favorite_id)}
            >
              <Texto style={estilos.textoBotaoRemover}>Remover</Texto>
            </TouchableOpacity>
          </View>
        </View>
      </View>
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
        data={itens}
        keyExtractor={(item) => item.favorite_id}
        renderItem={renderItem}
        contentContainerStyle={
          itens.length === 0
            ? estilos.listaVaziaContainer
            : estilos.listaConteudo
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Texto style={estilos.listaVaziaTexto}>
            Sua lista de desejos está vazia.
          </Texto>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
