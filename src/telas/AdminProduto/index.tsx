import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { supabase } from "../../lib/supabase";
import Texto from "../../componentes/Texto";
import estilos from "./estilosAdminProduto";

type Produto = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  code: string;
  quantity: number;
  image_url?: string | null;
};

const vazio = {
  id: null as string | null,
  name: "",
  description: "",
  price: "",
  code: "",
  quantity: "",
  image_url: "",
};

export default function AdminProduto() {
  const [form, setForm] = useState<any>(vazio);
  const [lista, setLista] = useState<Produto[]>([]);
  const [carregandoLista, setCarregandoLista] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [uploadingImagem, setUploadingImagem] = useState(false);

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    try {
      setCarregandoLista(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.log(error);
        Alert.alert("Erro", "Não foi possível carregar os produtos.");
        return;
      }

      setLista((data || []) as Produto[]);
    } finally {
      setCarregandoLista(false);
    }
  }

  function alterar(campo: string, valor: string) {
    setForm((prev: any) => ({ ...prev, [campo]: valor }));
  }

  function editarProduto(produto: Produto) {
    setForm({
      id: produto.id,
      name: produto.name || "",
      description: produto.description || "",
      price: String(produto.price ?? ""),
      code: produto.code || "",
      quantity: String(produto.quantity ?? ""),
      image_url: produto.image_url || "",
    });
  }

  function limparForm() {
    setForm(vazio);
  }

  async function salvarProduto() {
    const { id, name, description, price, code, quantity, image_url } = form;

    if (!name || !price || !code) {
      Alert.alert(
        "Campos obrigatórios",
        "Preencha pelo menos Nome, Preço e Código."
      );
      return;
    }

    const precoNumero = Number(String(price).replace(",", "."));
    const qtdNumero = Number(quantity) || 0;

    if (isNaN(precoNumero)) {
      Alert.alert("Erro", "Preço inválido.");
      return;
    }

    try {
      setSalvando(true);

      if (id) {
        // UPDATE
        const { error } = await supabase
          .from("products")
          .update({
            name,
            description,
            price: precoNumero,
            code,
            quantity: qtdNumero,
            image_url: image_url || null,
            is_active: true,
          })
          .eq("id", id);

        if (error) throw error;

        Alert.alert("Sucesso", "Produto atualizado!");
      } else {
        // INSERT
        const { error } = await supabase.from("products").insert({
          name,
          description,
          price: precoNumero,
          code,
          quantity: qtdNumero,
          image_url: image_url || null,
          is_active: true,
        });

        if (error) throw error;

        Alert.alert("Sucesso", "Produto cadastrado!");
      }

      await carregarProdutos();
      limparForm();
    } catch (err: any) {
      console.log(err);
      Alert.alert(
        "Erro",
        err?.message || "Não foi possível salvar o produto."
      );
    } finally {
      setSalvando(false);
    }
  }

  // 🔴 Excluir produto
  function confirmarExclusao() {
    if (!form.id) {
        Alert.alert("Atenção", "Selecione um produto na lista para excluir.");
        return;
    }

    Alert.alert(
        "Excluir produto",
        "Tem certeza que deseja excluir este produto?",
        [
        { text: "Cancelar", style: "cancel" },
        {
            text: "Excluir",
            style: "destructive",
            onPress: excluirProduto,
        },
        ]
    );
    }

  async function excluirProduto() {
    try {
        // 1. Remover imagem, se houver
        if (form.image_url) {
        await removerImagemDoStorage(form.image_url);
        }

        // 2. Remover produto na tabela
        const { error: deleteError } = await supabase
        .from("products")
        .delete()
        .eq("id", form.id);

        if (deleteError) throw deleteError;

        Alert.alert("Sucesso", "O produto foi excluído.");

        limparForm();
        carregarProdutos();
    } catch (err: any) {
        console.log("ERRO AO EXCLUIR PRODUTO:", err);
        Alert.alert("Erro", err.message || "Não foi possível excluir o produto.");
    }
    }

  async function removerImagemDoStorage(imageUrl: string) {
    try {
        
        const prefix = "/storage/v1/object/public/products/";
        const index = imageUrl.indexOf(prefix);

        if (index === -1) return;

        const filePath = imageUrl.substring(index + prefix.length);

        const { error } = await supabase.storage
        .from("products")
        .remove([filePath]);

        if (error) {
        console.log("Erro ao remover imagem do Storage:", error);
        }
    } catch (err) {
        console.log("Erro inesperado ao remover imagem:", err);
    }
    }


  // 🟦 Selecionar imagem do dispositivo
  async function selecionarImagem() {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Permissão necessária",
        "Precisamos de acesso às suas fotos para selecionar a imagem do produto."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (result.canceled) return;

    const imagem = result.assets[0];
    await uploadImagemProduto(imagem.uri);
  }

  async function uploadImagemProduto(uri: string) {
    try {
      setUploadingImagem(true);

      const response = await fetch(uri);
      const arrayBuffer = await response.arrayBuffer();

      const fileExt =
        uri.split(".").pop()?.toLowerCase().split("?")[0] || "jpg";
      const fileName = `product-${Date.now()}.${fileExt}`;

      const { data, error: uploadError } = await supabase.storage
        .from("products")
        .upload(fileName, arrayBuffer, {
          contentType: `image/${fileExt}`,
          upsert: true,
        });

      if (uploadError) throw uploadError;

      const { data: publicURL } = supabase.storage
        .from("products")
        .getPublicUrl(data.path);

      setForm((prev: any) => ({
        ...prev,
        image_url: publicURL.publicUrl,
      }));
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Não foi possível enviar a imagem.");
    } finally {
      setUploadingImagem(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={estilos.conteudo}
        keyboardShouldPersistTaps="handled"
      >
        {/* FORMULÁRIO */}
        <View style={estilos.card}>
          <Texto style={estilos.titulo}>
            {form.id ? "Editar produto" : "Novo produto"}
          </Texto>

          {/* Pré-visualização da imagem */}
          <Texto style={estilos.rotulo}>Imagem do produto</Texto>
          <View style={estilos.areaImagem}>
            {form.image_url ? (
              <Image
                source={{ uri: form.image_url }}
                style={estilos.imagemPreview}
              />
            ) : (
              <View style={estilos.imagemPlaceholder}>
                <Texto style={estilos.imagemPlaceholderTexto}>
                  Sem imagem
                </Texto>
              </View>
            )}

            <TouchableOpacity
              style={estilos.botaoImagem}
              onPress={selecionarImagem}
              disabled={uploadingImagem}
            >
              {uploadingImagem ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Texto style={estilos.textoBotaoImagem}>
                  Selecionar imagem
                </Texto>
              )}
            </TouchableOpacity>
          </View>

          <Texto style={estilos.rotulo}>Nome *</Texto>
          <TextInput
            style={estilos.input}
            value={form.name}
            onChangeText={(v) => alterar("name", v)}
            placeholder="Nome do produto"
            placeholderTextColor="#9ca3af"
          />

          <Texto style={estilos.rotulo}>Descrição</Texto>
          <TextInput
            style={[estilos.input, estilos.inputMultiline]}
            value={form.description}
            onChangeText={(v) => alterar("description", v)}
            placeholder="Descrição do produto"
            placeholderTextColor="#9ca3af"
            multiline
          />

          <Texto style={estilos.rotulo}>Preço (R$) *</Texto>
          <TextInput
            style={estilos.input}
            value={form.price}
            onChangeText={(v) => alterar("price", v)}
            keyboardType="numeric"
            placeholder="Ex: 199.90"
            placeholderTextColor="#9ca3af"
          />

          <Texto style={estilos.rotulo}>Código *</Texto>
          <TextInput
            style={estilos.input}
            value={form.code}
            onChangeText={(v) => alterar("code", v)}
            placeholder="Código interno"
            placeholderTextColor="#9ca3af"
          />

          <Texto style={estilos.rotulo}>Quantidade em estoque</Texto>
          <TextInput
            style={estilos.input}
            value={form.quantity}
            onChangeText={(v) => alterar("quantity", v)}
            keyboardType="numeric"
            placeholder="0"
            placeholderTextColor="#9ca3af"
          />

          <View style={estilos.linhaBotoes}>
            <TouchableOpacity
              style={estilos.botaoSecundario}
              onPress={limparForm}
            >
              <Texto style={estilos.textoBotaoSecundario}>Novo</Texto>
            </TouchableOpacity>

            <TouchableOpacity
              style={estilos.botaoSalvar}
              onPress={salvarProduto}
              disabled={salvando}
            >
              <Texto style={estilos.textoBotaoSalvar}>
                {salvando ? "Salvando..." : "Salvar"}
              </Texto>
            </TouchableOpacity>
          </View>

          {form.id && (
            <TouchableOpacity
              style={estilos.botaoExcluir}
              onPress={confirmarExclusao}
            >
              <Texto style={estilos.textoBotaoExcluir}>Excluir produto</Texto>
            </TouchableOpacity>
          )}
        </View>

        {/* LISTA DE PRODUTOS */}
        <View style={estilos.card}>
          <Texto style={estilos.subtitulo}>Produtos cadastrados</Texto>

          <FlatList
            data={lista}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            ListEmptyComponent={
              <Texto style={estilos.listaVazia}>
                Nenhum produto cadastrado.
              </Texto>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={estilos.itemLista}
                onPress={() => editarProduto(item)}
              >
                <View style={{ flex: 1 }}>
                  <Texto style={estilos.itemNome}>{item.name}</Texto>
                  <Texto style={estilos.itemCodigo}>
                    Código: {item.code}
                  </Texto>
                </View>
                <Texto style={estilos.itemPreco}>
                  R$ {Number(item.price || 0).toFixed(2).replace(".", ",")}
                </Texto>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
