import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  card: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  rotulo: {
    fontSize: 13,
    color: "#374151",
    marginBottom: 4,
  },

  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 14,
    color: "#111827",
  },

  linhaAjuda: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  ajudaCep: {
    marginLeft: 8,
    fontSize: 12,
    color: "#6b7280",
  },

  botaoSalvar: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  textoBotao: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});
