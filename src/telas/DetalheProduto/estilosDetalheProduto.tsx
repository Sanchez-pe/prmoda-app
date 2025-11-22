import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  imagem: {
    width: "100%",
    height: 260,
    resizeMode: "cover",
    backgroundColor: "#e5e7eb",
  },

  imagemPlaceholder: {
    width: "100%",
    height: 260,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemPlaceholderTexto: {
    color: "#6b7280",
    fontSize: 12,
  },

  card: {
    marginTop: 16,
    marginHorizontal: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  linhaTopo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  nome: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },

  preco: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16a34a",
  },

  botaoFavorito: {
    padding: 6,
    borderRadius: 999,
  },

  descricao: {
    fontSize: 14,
    color: "#4b5563",
    marginBottom: 16,
  },

  linhaInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  label: {
    fontSize: 13,
    color: "#6b7280",
  },

  valor: {
    fontSize: 13,
    color: "#111827",
  },

  estoqueEsgotado: {
    color: "#b91c1c",
    fontWeight: "600",
  },
});
