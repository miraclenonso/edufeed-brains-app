import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import supabase from '../../supabase/supabase';

const NoInternetConnectionScreen = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('test-table').select('*');
      if (error) {
        console.error('❌ Error fetching data:', error.message);
      } else {
        setData(data);
      }
    } catch (e) {
      console.error('❌ Exception during fetch:', e.message);
    } finally {
      setLoading(false);
    }
  };

  const addOrUpdateItem = async () => {
    if (!name || !age) return Alert.alert('Please fill in both fields');

    if (editingId) {
      // Update
      const { error } = await supabase
        .from('test-table')
        .update({ name, age: parseInt(age) })
        .eq('id', editingId);

      if (error) Alert.alert('Update failed:', error.message);
      else {
        setEditingId(null);
        setName('');
        setAge('');
        fetchData();
      }
    } else {
      // Create
      const { error } = await supabase
        .from('test-table')
        .insert([{ name, age: parseInt(age) }]);

      if (error) Alert.alert('Insert failed:', error.message);
      else {
        setName('');
        setAge('');
        fetchData();
      }
    }
  };

  const deleteItem = async (id) => {
    const { error } = await supabase.from('test-table').delete().eq('id', id);
    if (error) Alert.alert('Delete failed:', error.message);
    else fetchData();
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setName(item.name);
    setAge(item.age.toString());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Supabase CRUD</Text>

      {/* Input Fields */}
      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="number-pad"
        style={styles.input}
      />
      <TouchableOpacity style={styles.button} onPress={addOrUpdateItem}>
        <Text style={styles.buttonText}>{editingId ? 'Update' : 'Add'}</Text>
      </TouchableOpacity>

      {/* Loading Spinner */}
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : data.length === 0 ? (
        <Text>No records found.</Text>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id?.toString() ?? Math.random().toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.item}>
                {item.name} - {item.age} years old
              </Text>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => startEdit(item)}>
                  <Text style={styles.edit}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteItem(item.id)}>
                  <Text style={styles.delete}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default NoInternetConnectionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  button: {
    backgroundColor: 'blue',
    paddingVertical: 10,
    marginBottom: 20,
    borderRadius: 5,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    marginBottom: 8,
    borderRadius: 5,
  },
  item: {
    fontSize: 16,
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  edit: {
    color: 'orange',
    fontWeight: 'bold',
  },
  delete: {
    color: 'red',
    fontWeight: 'bold',
  },
});
