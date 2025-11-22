import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
  sobre: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 40,
  },

  logo: {
    width: 260,
    height: 130,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    // sombra leve (Android + iOS)
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },

  subtitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 12,
  },

  texto_sobre: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333333",
  },

  imgsobre: {
    width: "100%",
    height: 260,
    resizeMode: "contain",
    marginBottom: 12,
  },

  video: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    backgroundColor: "#000000",
    overflow: "hidden",
  },

  cardContato: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },

  linhaContatos: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
  },

  botaoContato: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },

  labelContato: {
    marginTop: 6,
    fontSize: 12,
    color: "#374151",
  },
});

export default estilos;
