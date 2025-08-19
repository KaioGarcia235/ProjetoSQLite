import { useEffect, useState } from "react";
import { StyleSheet, View, FlatList } from "react-native";
import {
  Provider as PaperProvider,
  Appbar,
  FAB,
  TextInput,
  Card,
  Text,
} from "react-native-paper";
import {
  Conexao,
  createTable,
  selectFilmes,
  inserirFilme,
  deleteFilme,
  updateFilme,
  selectFilmeId,
} from "./Conf/Banco";
import FilmeForm from "./components/FilmeForm";
import FilmeList from "./components/FilmeList";

export default function App() {
  const [db, setDb] = useState<any>(null);
  const [filmes, setFilmes] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editFilme, setEditFilme] = useState<any>(null);
  const [buscaId, setBuscaId] = useState("");
  const [resultadoBusca, setResultadoBusca] = useState<any>(null);

  useEffect(() => {
    async function init() {
      const database = await Conexao();
      setDb(database);
      await createTable(database);
      carregarFilmes(database);
    }
    init();
  }, []);

  async function carregarFilmes(database = db) {
    if (!database) return;
    const data = await selectFilmes(database);
    setFilmes(data);
  }

  async function salvarFilme(titulo: string, ano: string) {
    if (editFilme) {
      await updateFilme(db, editFilme.ID_FILME, titulo, ano);
      setEditFilme(null);
    } else {
      await inserirFilme(db, titulo, ano);
    }
    carregarFilmes();
    setShowForm(false);
  }

  async function excluirFilme(id: number) {
    await deleteFilme(db, id);
    carregarFilmes();
  }

  async function buscarFilmePorId() {
    if (!buscaId) return;
    const filme = await selectFilmeId(db, Number(buscaId));
    setResultadoBusca(
      filme || { TITULO: "Não encontrado", ANO: "-", ID_FILME: buscaId }
    );
  }

  return (
    <PaperProvider>
      <Appbar.Header>
        <Appbar.Content title="🎬 Meus Filmes" subtitle="CRUD com SQLite" />
      </Appbar.Header>

      <View style={styles.container}>
        {showForm ? (
          <FilmeForm
            onSave={salvarFilme}
            onCancel={() => {
              setShowForm(false);
              setEditFilme(null);
            }}
            filme={editFilme}
          />
        ) : (
          <>
            <Card style={styles.cardBusca}>
              <Card.Title title="🔎 Buscar Filme por ID" />
              <Card.Content>
                <TextInput
                  label="ID do Filme"
                  value={buscaId}
                  onChangeText={setBuscaId}
                  keyboardType="numeric"
                  style={styles.input}
                />
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <FAB
                    small
                    icon="magnify"
                    label="Buscar"
                    onPress={buscarFilmePorId}
                  />
                  <FAB
                    small
                    icon="refresh"
                    label="Limpar"
                    onPress={() => setResultadoBusca(null)}
                  />
                </View>
                {resultadoBusca && (
                  <Card style={styles.resultado}>
                    <Card.Title
                      title={`#${resultadoBusca.ID_FILME} - ${resultadoBusca.TITULO}`}
                      subtitle={`Ano: ${resultadoBusca.ANO}`}
                    />
                  </Card>
                )}
              </Card.Content>
            </Card>

            <Text style={styles.tituloLista}>📽️ Lista de Filmes</Text>
            <FlatList
              data={filmes}
              keyExtractor={(item) => item.ID_FILME.toString()}
              renderItem={({ item }) => (
                <FilmeList
                  filme={item}
                  onEdit={() => {
                    setEditFilme(item);
                    setShowForm(true);
                  }}
                  onDelete={() => excluirFilme(item.ID_FILME)}
                />
              )}
            />
          </>
        )}

        {!showForm && (
          <FAB
            style={styles.fab}
            icon="plus"
            label="Adicionar"
            onPress={() => setShowForm(true)}
          />
        )}
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#f5f5f5" },
  fab: { position: "absolute", right: 16, bottom: 16 },
  cardBusca: { marginBottom: 16, borderRadius: 12, padding: 8 },
  input: { marginBottom: 10 },
  resultado: { marginTop: 10, backgroundColor: "#e0f7fa" },
  tituloLista: { fontSize: 18, fontWeight: "bold", marginVertical: 10 },
});
