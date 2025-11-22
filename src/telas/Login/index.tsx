import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { supabase } from "../../lib/supabase";
import Texto from "../../componentes/Texto";
import estilos from "./estilosLogin";

export default function Login({ navigation }: any) {
  const [isSignUp, setIsSignUp] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    // validação básica
    if (!email || !password) {
      Alert.alert("Atenção", "Informe e-mail e senha.");
      return;
    }

    if (isSignUp && (!fullName || !phone)) {
      Alert.alert("Atenção", "Preencha nome completo e telefone.");
      return;
    }

    try {
      setLoading(true);

      if (isSignUp) {
        // CADASTRO
        const { data: signUpData, error: signUpError } =
          await supabase.auth.signUp({
            email,
            password,
          });

        if (signUpError) throw signUpError;

        const user = signUpData.user;
        if (!user) {
          throw new Error("Erro ao obter usuário após cadastro.");
        }

        // cria registro na tabela profiles
        const { error: profileError } = await supabase.from("profiles").insert({
          id: user.id,
          full_name: fullName,
          email,
          phone,
        });

        if (profileError) throw profileError;

        Alert.alert("Sucesso", "Cadastro realizado com sucesso!");
        navigation.replace("MainTabs");
      } else {
        // LOGIN
        const { data: signInData, error: signInError } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (signInError) throw signInError;
        if (!signInData.session) {
          throw new Error("Falha ao criar sessão.");
        }

        navigation.replace("MainTabs");
      }
    } catch (err: any) {
      console.log(err);
      Alert.alert("Erro", err.message ?? "Ocorreu um erro inesperado.");
    } finally {
      setLoading(false);
    }
  }

  function toggleMode() {
    setIsSignUp((prev) => !prev);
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
        {/* LOGO */}
        <Image
          source={require("../../../assets/logo.png")}
          style={estilos.logo}
        />

        {/* CARD DE LOGIN / CADASTRO */}
        <View style={estilos.card}>
          <Texto style={estilos.titulo}>
            {isSignUp ? "Criar conta" : "Entrar"}
          </Texto>

          {isSignUp && (
            <>
              <Texto style={estilos.rotulo}>Nome completo *</Texto>
              <TextInput
                style={estilos.input}
                placeholder="Seu nome"
                placeholderTextColor="#6b7280"
                value={fullName}
                onChangeText={setFullName}
              />

              <Texto style={estilos.rotulo}>Telefone *</Texto>
              <TextInput
                style={estilos.input}
                placeholder="(11) 99999-9999"
                placeholderTextColor="#6b7280"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
              />
            </>
          )}

          <Texto style={estilos.rotulo}>E-mail *</Texto>
          <TextInput
            style={estilos.input}
            placeholder="seuemail@exemplo.com"
            placeholderTextColor="#6b7280"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Texto style={estilos.rotulo}>Senha *</Texto>
          <TextInput
            style={estilos.input}
            placeholder="Sua senha"
            placeholderTextColor="#6b7280"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={estilos.botaoPrincipal}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Texto style={estilos.textoBotao}>
                {isSignUp ? "Cadastrar" : "Entrar"}
              </Texto>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={estilos.botaoAlternar} onPress={toggleMode}>
            <Texto style={estilos.textoAlternar}>
              {isSignUp
                ? "Já tem conta? Entrar"
                : "Ainda não tem conta? Cadastrar"}
            </Texto>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
