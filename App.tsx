import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { useEffect } from 'react';
import { Conexao, createTable, inserirUsuario, selectUsuario } from './Conf/Banco';

export default function App() {

  useEffect(() => {
    async function Main() {
      const db = await Conexao();

      await dropTable(db, 'USUARIO'); // Força excluir a tabela antiga
      await createTable(db);

      await inserirUsuario(db, "Ricardo", "@Ricardo");
      const registros = await selectUsuario(db);
      console.log(registros);
    }

    Main();
  }, []);


  return (
    <View style={styles.container}>
      <Button icon="account-plus" mode="contained" onPress={() => console.log('Pressed')}>
        Inserir
      </Button>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
