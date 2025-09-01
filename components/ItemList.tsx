import { StyleSheet, View } from "react-native";
import { Card, IconButton, Text, Button } from "react-native-paper";

export default function ItemList({ item, onEdit, onDelete, viewMode }: any) {
  if (viewMode === "grid") {
    return (
      <Card style={styles.gridCard}>
        <Card.Content style={styles.gridContent}>
          <Text variant="titleMedium" style={styles.gridTitle} numberOfLines={1}>
            {item.NOME}
          </Text>
          <Text variant="bodyMedium" style={styles.gridQuantity}>
            Qtd: {item.QUANTIDADE}
          </Text>
          <View style={styles.gridActions}>
            <IconButton
              icon="pencil"
              onPress={onEdit}
              size={16}
              iconColor="#6200ee"
            />
            <IconButton
              icon="delete"
              onPress={onDelete}
              size={16}
              iconColor="#d32f2f"
            />
          </View>
        </Card.Content>
      </Card>
    );
  }

  return (
    <Card style={styles.listCard}>
      <Card.Content style={styles.listContent}>
        <View style={styles.listText}>
          <Text variant="titleMedium" style={styles.listTitle}>
            {item.NOME}
          </Text>
          <Text variant="bodyMedium" style={styles.listQuantity}>
            Quantidade: {item.QUANTIDADE}
          </Text>
        </View>
        <View style={styles.listActions}>
          <IconButton
            icon="pencil"
            onPress={onEdit}
            size={20}
            iconColor="#6200ee"
          />
          <IconButton
            icon="delete"
            onPress={onDelete}
            size={20}
            iconColor="#d32f2f"
          />
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  listCard: {
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 2,
  },
  listContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  listText: {
    flex: 1,
  },
  listTitle: {
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  listQuantity: {
    color: "#666",
  },
  listActions: {
    flexDirection: "row",
  },
  gridCard: {
    flex: 1,
    margin: 6,
    borderRadius: 12,
    backgroundColor: "white",
    elevation: 2,
  },
  gridContent: {
    alignItems: "center",
    padding: 12,
  },
  gridTitle: {
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  gridQuantity: {
    color: "#666",
    marginBottom: 12,
  },
  gridActions: {
    flexDirection: "row",
    justifyContent: "center",
  },
});