import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, FlatList, SafeAreaView, Alert } from 'react-native';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');

  const addExpense = () => {
    if (description.trim() === '' || amount.trim() === '') {
      Alert.alert('Errore', 'Inserisci sia la descrizione che l\'importo.');
      return;
    }
    const newExpense = {
      id: Math.random().toString(), // Genera un ID univoco semplice
      description: description,
      amount: parseFloat(amount), // Converti l'importo in numero
    };
    setExpenses([...expenses, newExpense]);
    setDescription('');
    setAmount('');
  };

  const getTotalExpenses = () => {
    return expenses.reduce((total, expense) => total + expense.amount, 0).toFixed(2);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Spese Facili</Text>

      {/* Sezione per aggiungere una nuova spesa */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Descrizione della spesa"
          value={description}
          onChangeText={text => setDescription(text)}
        />
        <TextInput
          style={styles.input}
          placeholder="Importo (€)"
          keyboardType="numeric" // Mostra la tastiera numerica
          value={amount}
          onChangeText={text => setAmount(text)}
        />
        <Button title="Aggiungi Spesa" onPress={addExpense} color="#6200EE" />
      </View>

      {/* Lista delle spese */}
      <FlatList
        data={expenses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.expenseItem}>
            <Text style={styles.expenseDescription}>{item.description}</Text>
            <Text style={styles.expenseAmount}>€ {item.amount.toFixed(2)}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyListText}>Nessuna spesa aggiunta.</Text>}
      />

      {/* Totale delle spese */}
      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>Totale: </Text>
        <Text style={styles.totalAmount}>€ {getTotalExpenses()}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 50, // Spazio per la status bar su iOS
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    padding: 20,
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#DDD',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 18,
    backgroundColor: '#F9F9F9',
  },
  expenseItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 18,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    borderLeftWidth: 5,
    borderLeftColor: '#6200EE',
  },
  expenseDescription: {
    fontSize: 18,
    color: '#333',
    flexShrink: 1, // Permette al testo di restringersi
  },
  expenseAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200EE',
    marginLeft: 10, // Spazio tra descrizione e importo
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#6200EE',
    padding: 20,
    marginHorizontal: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  totalText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  emptyListText: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 16,
    color: '#888',
  },
});