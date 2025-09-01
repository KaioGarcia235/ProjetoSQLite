import { useEffect, useState } from "react";
import { StyleSheet, View, FlatList, ScrollView } from "react-native";
import {
  Provider as PaperProvider,
  Appbar,
  FAB,
  TextInput,
  Card,
  Text,
  Button,
  Portal,
  Modal,
  Searchbar,
  Chip,
} from "react-native-paper";
import {
  Conexao,
  createTable,
  selectItens,
  inserirItem,
  deleteItem,
  updateItem,
  selectItemId,
} from "./Conf/Banco";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

export default function App() {
  const [db, setDb] = useState<any>(null);
  const [itens, setItens] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItens, setFilteredItens] = useState<any[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  useEffect(() => {
    async function init() {
      const database = await Conexao();
      setDb(database);
      await createTable(database);
      carregarItens(database);
    }
    init();
  }, []);

  useEffect(() => {
    if (searchQuery === "") {
      setFilteredItens(itens);
    } else {
      const filtered = itens.filter(item =>
        item.NOME.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredItens(filtered);
    }
  }, [searchQuery, itens]);

  async function carregarItens(database = db) {
    if (!database) return;
    const data = await selectItens(database);
    setItens(data);
  }

  async function salvarItem(nome: string, quantidade: string) {
    if (editItem) {
      await updateItem(db, editItem.ID_ITEM, nome, quantidade);
      setEditItem(null);
    } else {
      await inserirItem(db, nome, quantidade);
    }
    carregarItens();
    setShowForm(false);
  }

  async function excluirItem(id: number) {
    await deleteItem(db, id);
    carregarItens();
  }

  return (
    <PaperProvider>
      <Appbar.Header style={styles.header}>
        <Appbar.Content
          title="Minha Lista de Compras"
          titleStyle={styles.title}
        />
        <Appbar.Action
          icon={viewMode === "list" ? "view-grid" : "view-list"}
          onPress={() => setViewMode(viewMode === "list" ? "grid" : "list")}
        />
      </Appbar.Header>

      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Buscar itens..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchbar}
            iconColor="#6200ee"
          />
          <Chip
            style={styles.chip}
            onPress={() => setSearchQuery("")}
          >
            {filteredItens.length} itens
          </Chip>
        </View>

        {filteredItens.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum item na lista</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? "Tente uma busca diferente" : "Adicione itens clicando no botão +"}
            </Text>
          </View>
        ) : viewMode === "list" ? (
          <FlatList
            data={filteredItens}
            keyExtractor={(item) => item.ID_ITEM.toString()}
            renderItem={({ item }) => (
              <ItemList
                item={item}
                onEdit={() => {
                  setEditItem(item);
                  setShowForm(true);
                }}
                onDelete={() => excluirItem(item.ID_ITEM)}
                viewMode={viewMode}
              />
            )}
            contentContainerStyle={styles.listContent}
          />
        ) : (
          <FlatList
            data={filteredItens}
            keyExtractor={(item) => item.ID_ITEM.toString()}
            numColumns={2}
            renderItem={({ item }) => (
              <ItemList
                item={item}
                onEdit={() => {
                  setEditItem(item);
                  setShowForm(true);
                }}
                onDelete={() => excluirItem(item.ID_ITEM)}
                viewMode={viewMode}
              />
            )}
            contentContainerStyle={styles.gridContent}
          />
        )}

        <Portal>
          <Modal
            visible={showForm}
            onDismiss={() => {
              setShowForm(false);
              setEditItem(null);
            }}
            contentContainerStyle={styles.modal}
          >
            <ItemForm
              onSave={salvarItem}
              onCancel={() => {
                setShowForm(false);
                setEditItem(null);
              }}
              item={editItem}
            />
          </Modal>
        </Portal>

        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => setShowForm(true)}
          color="white"
        />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f8f9fa"
  },
  header: {
    backgroundColor: "#6200ee",
    elevation: 4,
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 10,
  },
  searchbar: {
    flex: 1,
    elevation: 2,
    backgroundColor: "white",
  },
  chip: {
    backgroundColor: "#6200ee",
  },
  listContent: {
    paddingBottom: 80,
  },
  gridContent: {
    paddingBottom: 80,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6c757d",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#adb5bd",
    textAlign: "center",
  },
  modal: {
    backgroundColor: "white",
    margin: 20,
    borderRadius: 12,
  },
  fab: {
    position: "absolute",
    right: 16,
    bottom: 16,
    backgroundColor: "#6200ee",
  },
});