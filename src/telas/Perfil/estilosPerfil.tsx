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
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    marginBottom: 24,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 12,
    backgroundColor: "#f3f4f6",
  },

  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  nome: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },

  email: {
    fontSize: 14,
    marginTop: 4,
    color: "#6b7280",
  },

  cardOpcoes: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 10,
    marginBottom: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  opcao: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  opcaoTexto: {
    marginLeft: 10,
    fontSize: 15,
    color: "#111827",
  },

  divisor: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginHorizontal: 12,
  },

  botaoLogout: {
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 30,
    backgroundColor: "#ef4444",
    borderRadius: 10,
  },

  textoLogout: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
  },
});
