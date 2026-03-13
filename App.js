import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function App() {
  // =============================================================
  // 1. ESTADOS (A memória do nosso App)
  // =============================================================

  // Guarda o que o usuário está digitando no input agora
  const [novaTarefa, setNovaTarefa] = useState("");

  // Guarda a nossa lista completa de tarefas (começa vazia)
  const [listaTarefas, setListaTarefas] = useState([]);

  // =============================================================
  // 2. FUNÇÕES DE MANIPULAÇÃO (A Lógica)
  // =============================================================

  // Função para ADICIONAR (Usando o Spread Operator)
  const adicionarTarefa = () => {
    //Evita adicionar tarefa vazia
    if (novaTarefa.trim() === '') return;

    // Cria um objeto para a nova tarefa com um ID único
    // Dica: Usamos o Date.now() para gerar um número único baseado no tempo
    const tarefaObjeto = {
      id: String(Date.now()),
      texto: novaTarefa
    };

    // A MÁGICA DA IMUTABILIDADE AQUI!
    // Pegamos tudo que já tinha na lista (...listaTarefas) e jogamos o novo item no final
    setListaTarefas([...setListaTarefas, tarefaObjeto]);

    //Limpa o input para o usuário digitar a próxima
    setNovaTarefa('');
  };

  // Função para REMOVER (Usando o Filter)
  const removerTarefa = (idParaRemover) => {
    // O filter atua como um "segurança de balada"
    // Ele cria uma nova lista deixando passar APENAS quem tem o ID diferente do que queremos apagar
    const listaFiltrada = setListaTarefas.filter(item => item.id !== idParaRemover);

    // Atualizamos o estado com essa nova lista
    setListaTarefas(listaFiltrada);
  }

  // ==================================================
  // 3. O VISUAL (Renderização)
  // ==================================================

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas tarefas</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="O que vamos fazer hoje?"
          value={novaTarefa}
          onChangeText={setNovaTarefa}
          />
          <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>
            <Text style={styles.textoBotaoAdicionar}>+</Text>
          </TouchableOpacity>
      </View>

      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoItem}>{item.texto}</Text>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
              >
                <Text style={styles.textoBotaoRemover}>X</Text>
              </TouchableOpacity>
            </View>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.textoVazio}>
            Nenhuma tarefa por aqui. Você está livre! 🏖️
          </Text>
        )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  botaoAdicionar: {
    width: 50,
    height: 50,
    backgroundColor: '#d80000',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  textoBotaoAdicionar: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  itemLista: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
  },
  textoItem: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  botaoRemover: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoRemover: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  textoVazio: {
    textAlign: 'center',
    color: '#888',
    fontSize: 16,
    marginTop: 30,
  },
});