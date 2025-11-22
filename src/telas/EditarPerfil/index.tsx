import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import Texto from "../../componentes/Texto";
import { supabase } from "../../lib/supabase";
import estilos from "./estilosEditarPerfil";

export default function EditarPerfil({ navigation }) {
  const [form, setForm] = useState<any>({});
  const [loadingCep, setLoadingCep] = useState(false);

  useEffect(() => {
    carregarPerfil();
  }, []);

  async function carregarPerfil() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      Alert.alert("Erro", "Não foi possível carregar o perfil.");
      return;
    }

    setForm(data);
  }

  function alterar(campo: string, valor: string) {
    setForm((prev: any) => ({ ...prev, [campo]: valor }));
  }

  // 🟦 BUSCA CEP NA API VIA CEP
  async function buscarEnderecoPorCep(cepEntrada?: string) {
    try {
      const cepSomenteNumeros = (cepEntrada || form.cep || "").replace(/\D/g, "");

      if (cepSomenteNumeros.length !== 8) {
        Alert.alert("CEP inválido", "Digite um CEP com 8 dígitos.");
        return;
      }

      setLoadingCep(true);

      const response = await fetch(`https://viacep.com.br/ws/${cepSomenteNumeros}/json/`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert("CEP não encontrado", "Verifique o CEP informado.");
        return;
      }

      setForm((prev: any) => ({
        ...prev,
        cep: cepSomenteNumeros,
        street: data.logradouro || prev.street,
        neighborhood: data.bairro || prev.neighborhood,
        city: data.localidade || prev.city,
        state: data.uf || prev.state,
      }));
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Não foi possível buscar o endereço pelo CEP.");
    } finally {
      setLoadingCep(false);
    }
  }

  // 🔹 Atualiza informações normais do perfil
  async function salvarAlteracoes() {
    const {
      id,
      full_name,
      phone,
      cep,
      number,
      complement,
      street,
      neighborhood,
      city,
      state,
    } = form;

    const cepLimpo = (cep || "").replace(/\D/g, "");

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name,
        phone,
        cep: cepLimpo,
        number,
        complement,
        street,
        neighborhood,
        city,
        state,
      })
      .eq("id", id);

    if (error) {
      Alert.alert("Erro", "Falha ao atualizar perfil.");
      return;
    }

    Alert.alert("Sucesso", "Perfil atualizado!");
    navigation.goBack();
  }

  // 🔹 Atualização da senha
  async function alterarSenha() {
    if (!form.newPassword || form.newPassword.length < 6) {
      Alert.alert("Erro", "A senha deve ter no mínimo 6 caracteres.");
      return;
    }

    const { error } = await supabase.auth.updateUser({
      password: form.newPassword,
    });

    if (error) {
      Alert.alert("Erro", "Não foi possível alterar a senha.");
      return;
    }

    Alert.alert("Sucesso", "Senha alterada com sucesso!");
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={estilos.card}>
        <Texto style={estilos.rotulo}>Nome completo</Texto>
        <TextInput
          style={estilos.input}
          value={form.full_name}
          onChangeText={(v) => alterar("full_name", v)}
        />

        <Texto style={estilos.rotulo}>Telefone</Texto>
        <TextInput
          style={estilos.input}
          value={form.phone}
          onChangeText={(v) => alterar("phone", v)}
          keyboardType="phone-pad"
        />

        <Texto style={estilos.rotulo}>CEP</Texto>
        <TextInput
          style={estilos.input}
          value={form.cep}
          onChangeText={(v) => alterar("cep", v)}
          keyboardType="number-pad"
          onBlur={() => buscarEnderecoPorCep()}
          placeholder="Apenas números"
        />
        {loadingCep && (
          <View style={estilos.linhaAjuda}>
            <ActivityIndicator size="small" />
            <Texto style={estilos.ajudaCep}>Buscando endereço pelo CEP...</Texto>
          </View>
        )}

        <Texto style={estilos.rotulo}>Rua</Texto>
        <TextInput
          style={estilos.input}
          value={form.street}
          onChangeText={(v) => alterar("street", v)}
        />

        <Texto style={estilos.rotulo}>Número</Texto>
        <TextInput
          style={estilos.input}
          value={form.number}
          onChangeText={(v) => alterar("number", v)}
        />

        <Texto style={estilos.rotulo}>Complemento</Texto>
        <TextInput
          style={estilos.input}
          value={form.complement}
          onChangeText={(v) => alterar("complement", v)}
        />

        <Texto style={estilos.rotulo}>Bairro</Texto>
        <TextInput
          style={estilos.input}
          value={form.neighborhood}
          onChangeText={(v) => alterar("neighborhood", v)}
        />

        <Texto style={estilos.rotulo}>Cidade</Texto>
        <TextInput
          style={estilos.input}
          value={form.city}
          onChangeText={(v) => alterar("city", v)}
        />

        <Texto style={estilos.rotulo}>Estado</Texto>
        <TextInput
          style={estilos.input}
          value={form.state}
          onChangeText={(v) => alterar("state", v)}
        />
      </View>

      {/* Alterar senha */}
      <View style={estilos.card}>
        <Texto style={estilos.rotulo}>Nova senha</Texto>
        <TextInput
          style={estilos.input}
          secureTextEntry
          placeholder="Digite uma nova senha"
          onChangeText={(v) => alterar("newPassword", v)}
        />
        <TouchableOpacity style={estilos.botaoSalvar} onPress={alterarSenha}>
          <Texto style={estilos.textoBotao}>Alterar senha</Texto>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={estilos.botaoSalvar} onPress={salvarAlteracoes}>
        <Texto style={estilos.textoBotao}>Salvar alterações</Texto>
      </TouchableOpacity>
    </ScrollView>
  );
}
