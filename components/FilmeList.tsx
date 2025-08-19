import { StyleSheet } from "react-native";
import { Card, IconButton } from "react-native-paper";

export default function FilmeList({ filme, onEdit, onDelete }: any) {
  return (
    <Card style={styles.card}>
      <Card.Title
        title={`#${filme.ID_FILME} - ${filme.TITULO}`}
        subtitle={`Ano: ${filme.ANO}`}
        right={() => (
          <>
            <IconButton icon="pencil" onPress={onEdit} />
            <IconButton icon="delete" onPress={onDelete} />
          </>
        )}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 8, borderRadius: 12, backgroundColor: "#fff" },
});
