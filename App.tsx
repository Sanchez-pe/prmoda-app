import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TouchableOpacity, View } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import { supabase } from "./src/lib/supabase";

import LoginScreen from "./src/telas/Login";
import SobreScreen from "./src/telas/Sobre";
import ProdutoScreen from "./src/telas/Produto";
import ListaDesejosScreen from "./src/telas/ListaDesejos";
import PerfilScreen from "./src/telas/Perfil";
import EditarPerfilScreen from "./src/telas/EditarPerfil";
import DetalheProdutoScreen from "./src/telas/DetalheProduto";
import AdminProdutoScreen from "./src/telas/AdminProduto";

import Cabecalho from "./src/componentes/Cabecalho";

const RootStack = createNativeStackNavigator();
const AppStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        headerTitle: () => {
          let titulo = "";

          switch (route.name) {
            case "Sobre":
              titulo = "Sobre a Loja";
              break;
            case "Produtos":
              titulo = "Produtos";
              break;
            case "ListaDesejos":
              titulo = "Lista de Desejos";
              break;
            case "Perfil":
              titulo = "Perfil";
              break;
          }

          return <Cabecalho titulo={titulo} />;
        },
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerShadowVisible: false,

        // Cabeçalho direita: botão admin (somente em Produtos) + avatar
        headerRight: () => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginRight: 12,
              gap: 12,
            }}
          >
            {route.name === "Produtos" && (
              <TouchableOpacity
                onPress={() => navigation.navigate("AdminProduto")}
              >
                <Ionicons name="settings-outline" size={22} color="#111827" />
              </TouchableOpacity>
            )}

            {/* Ícone da lista de desejos */}
            <TouchableOpacity onPress={() => navigation.navigate("ListaDesejos")}>
              <Ionicons name="heart-outline" size={22} color="#111827" />
            </TouchableOpacity>

            {/* Ícone de perfil */}
            <TouchableOpacity onPress={() => navigation.navigate("Perfil")}>
              <Ionicons
                name="person-circle-outline"
                size={26}
                color="#111827"
              />
            </TouchableOpacity>
          </View>
        ),


        tabBarStyle: {
          backgroundColor: "#111827",
          borderTopColor: "#1f2937",
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
        tabBarActiveTintColor: "#f9fafb",
        tabBarInactiveTintColor: "#9ca3af",

        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === "Sobre") {
            return (
              <MaterialCommunityIcons
                name={focused ? "storefront" : "storefront-outline"}
                size={size}
                color={color}
              />
            );
          }
          if (route.name === "Produtos") {
            return (
              <Ionicons
                name={focused ? "shirt" : "shirt-outline"}
                size={size}
                color={color}
              />
            );
          }
          if (route.name === "ListaDesejos") {
            return (
              <Ionicons
                name={focused ? "heart" : "heart-outline"}
                size={size}
                color={color}
              />
            );
          }
          if (route.name === "Perfil") {
            return (
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={size}
                color={color}
              />
            );
          }
          return null;
        },
      })}
    >
      <Tab.Screen
        name="Sobre"
        component={SobreScreen}
        options={{ tabBarLabel: "Início" }}
      />
      <Tab.Screen
        name="Produtos"
        component={ProdutoScreen}
        options={{ tabBarLabel: "Produtos" }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{ tabBarLabel: "Perfil" }}
      />
    </Tab.Navigator>
  );
}

function AppStackScreen() {
  return (
    <AppStack.Navigator>
      {/* Tela principal com as Tabs, sem header aqui (quem cuida é o Tab.Navigator) */}
      <AppStack.Screen
        name="Tabs"
        component={MainTabs}
        options={{ headerShown: false }}
      />

      {/* Detalhe do produto – com seta de voltar automática */}
      <AppStack.Screen
        name="DetalheProduto"
        component={DetalheProdutoScreen}
        options={{
          headerTitle: () => <Cabecalho titulo="Detalhes do produto" />,
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: false,
          headerTintColor: "#111827", // cor da seta de voltar
        }}
      />

      {/* Editar perfil */}
      <AppStack.Screen
        name="EditarPerfil"
        component={EditarPerfilScreen}
        options={{
          headerTitle: () => <Cabecalho titulo="Editar perfil" />,
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: false,
          headerTintColor: "#111827",
        }}
      />

      {/* Admin de produtos */}
      <AppStack.Screen
        name="AdminProduto"
        component={AdminProdutoScreen}
        options={{
          headerTitle: () => <Cabecalho titulo="Admin de produtos" />,
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: false,
          headerTintColor: "#111827",
        }}
      />

      <AppStack.Screen
        name="ListaDesejos"
        component={ListaDesejosScreen}
        options={{
          headerTitle: () => <Cabecalho titulo="Lista de desejos" />,
          headerStyle: { backgroundColor: "#ffffff" },
          headerShadowVisible: false,
          headerTintColor: "#111827",
        }}
      />

      
    </AppStack.Navigator>
  );
}

export default function App() {
  const [initialRoute, setInitialRoute] = useState<"Login" | "MainTabs">("Login");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setInitialRoute("MainTabs");
      } else {
        setInitialRoute("Login");
      }
      setLoading(false);
    }
    checkSession();
  }, []);

  if (loading) return null;

  return (
    <NavigationContainer>
      <RootStack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <RootStack.Screen name="Login" component={LoginScreen} />
        <RootStack.Screen name="MainTabs" component={AppStackScreen} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
