import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  conteudo: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  titulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },

  subtitulo: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },

  rotulo: {
    fontSize: 13,
    color: "#4b5563",
    marginTop: 10,
    marginBottom: 4,
  },

  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    color: "#111827",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  inputMultiline: {
    minHeight: 70,
    textAlignVertical: "top",
  },

  // Imagem
  areaImagem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 12,
  },

  imagemPreview: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#e5e7eb",
  },

  imagemPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },

  imagemPlaceholderTexto: {
    fontSize: 10,
    color: "#6b7280",
  },

  botaoImagem: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },

  textoBotaoImagem: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
  },

  linhaBotoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },

  botaoSecundario: {
    flex: 1,
    marginRight: 8,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#9ca3af",
    alignItems: "center",
  },

  textoBotaoSecundario: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "500",
  },

  botaoSalvar: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    alignItems: "center",
  },

  textoBotaoSalvar: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },

  botaoExcluir: {
    marginTop: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#dc2626",
    alignItems: "center",
  },

  textoBotaoExcluir: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },

  listaVazia: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 8,
  },

  itemLista: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },

  itemNome: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  itemCodigo: {
    fontSize: 12,
    color: "#6b7280",
  },

  itemPreco: {
    fontSize: 13,
    fontWeight: "600",
    color: "#16a34a",
    marginLeft: 8,
  },
});
