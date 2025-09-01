import { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import { TextInput, Button, Card, Text } from "react-native-paper";

export default function ItemForm({ onSave, onCancel, item }: any) {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (item) {
      setNome(item.NOME);
      setQuantidade(item.QUANTIDADE);
    }
  }, [item]);

  function validarESalvar() {
    if (!nome.trim() || !quantidade.trim()) {
      setErro("Preencha todos os campos antes de salvar.");
      return;
    }
    setErro("");
    onSave(nome, quantidade);
  }

  return (
    <Card style={styles.card}>
      <Card.Title
        title={item ? "Editar Item" : "Novo Item"}
        titleStyle={styles.cardTitle}
      />
      <Card.Content>
        <TextInput
          label="Nome do item"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
          mode="outlined"
          outlineColor="#e0e0e0"
          activeOutlineColor="#6200ee"
        />
        <TextInput
          label="Quantidade"
          value={quantidade}
          onChangeText={setQuantidade}
          style={styles.input}
          mode="outlined"
          outlineColor="#e0e0e0"
          activeOutlineColor="#6200ee"
        />
        {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      </Card.Content>
      <Card.Actions style={styles.actions}>
        <Button
          onPress={onCancel}
          style={styles.cancelButton}
          textColor="#6200ee"
        >
          Cancelar
        </Button>
        <Button
          mode="contained"
          onPress={validarESalvar}
          style={styles.saveButton}
        >
          {item ? "Atualizar" : "Adicionar"}
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6200ee",
  },
  input: {
    marginBottom: 16,
    backgroundColor: "white",
  },
  erro: {
    color: "#d32f2f",
    marginTop: 8,
    textAlign: "center",
  },
  actions: {
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: "#6200ee",
    borderRadius: 4,
  },
  saveButton: {
    backgroundColor: "#6200ee",
    borderRadius: 4,
  },
});