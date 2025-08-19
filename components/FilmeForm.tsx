import { useState, useEffect } from "react";
import { StyleSheet } from "react-native";
import { TextInput, Button, Card, Text } from "react-native-paper";

export default function FilmeForm({ onSave, onCancel, filme }: any) {
  const [titulo, setTitulo] = useState("");
  const [ano, setAno] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (filme) {
      setTitulo(filme.TITULO);
      setAno(filme.ANO);
    }
  }, [filme]);

  function validarESalvar() {
    if (!titulo.trim() || !ano.trim()) {
      setErro("Preencha todos os campos antes de salvar.");
      return;
    }
    setErro("");
    onSave(titulo, ano);
  }

  return (
    <Card style={styles.card}>
      <Card.Title title={filme ? "✏️ Editar Filme" : "➕ Novo Filme"} />
      <Card.Content>
        <TextInput
          label="Título"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />
        <TextInput
          label="Ano"
          value={ano}
          onChangeText={setAno}
          style={styles.input}
          keyboardType="numeric"
        />
        {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      </Card.Content>
      <Card.Actions>
        <Button onPress={onCancel}>Cancelar</Button>
        <Button mode="contained" onPress={validarESalvar}>
          Salvar
        </Button>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { margin: 10, padding: 10, borderRadius: 12 },
  input: { marginBottom: 10 },
  erro: { color: "red", marginTop: 5 },
});
