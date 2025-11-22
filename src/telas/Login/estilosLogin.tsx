import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a", // mesmo tom escuro do app
  },

  conteudo: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
    justifyContent: "center",
  },

  logo: {
    width: 220,
    height: 110,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 32,
  },

  card: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1f2937",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  titulo: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f9fafb",
    textAlign: "center",
    marginBottom: 20,
  },

  rotulo: {
    fontSize: 13,
    color: "#d1d5db",
    marginBottom: 4,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#020617",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    color: "#f9fafb",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#1f2937",
  },

  botaoPrincipal: {
    marginTop: 24,
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },

  textoBotao: {
    color: "#f9fafb",
    fontSize: 15,
    fontWeight: "600",
  },

  botaoAlternar: {
    marginTop: 16,
    alignItems: "center",
  },

  textoAlternar: {
    fontSize: 13,
    color: "#9ca3af",
  },
});
