import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
    paddingTop: 16,
  },

  containerLoading: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },

  listaConteudo: {
    paddingBottom: 40,
  },

  listaVaziaContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  listaVaziaTexto: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  imagem: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#e5e7eb",
  },

  imagemPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemPlaceholderTexto: {
    fontSize: 10,
    color: "#6b7280",
  },

  info: {
    flex: 1,
    justifyContent: "center",
  },

  linhaTopo: {
    flexDirection: "row",
    alignItems: "center",
  },

  nome: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },

  preco: {
    fontSize: 15,
    fontWeight: "700",
    color: "#16a34a",
  },

  botaoFavorito: {
    padding: 6,
    borderRadius: 999,
  },
});
