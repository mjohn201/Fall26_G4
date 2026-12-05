import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [grade, setGrade] = useState('');
  const [weight, setWeight] = useState('');
  const [target, setTarget] = useState('');
  const [result, setResult] = useState('');

  function calculate() {
    const g = Number(grade);
    const w = Number(weight) / 100;
    const t = Number(target);

    if (!grade.trim() || !weight.trim() || !target.trim() ||
        !Number.isFinite(g) || !Number.isFinite(w) ||
        !Number.isFinite(t) || g < 0 || g > 100 ||
        w <= 0 || w > 1 || t < 0 || t > 100) {
      setResult('Enter valid percentages.');
      return;
    }

    const score = (t - g * (1 - w)) / w;
    setResult('Required score: ' +
      Math.max(0, score).toFixed(2) + '%' +
      (score > 100 ? ' (Not achievable)' : ''));
  }

  function reset() {
    setGrade('');
    setWeight('');
    setTarget('');
    setResult('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Final Grade Calculator</Text>

      <Text>Current Grade (%)</Text>
      <TextInput style={styles.input}
        value={grade} onChangeText={setGrade}
        keyboardType="numeric" />

      <Text>Final Exam Weight (%)</Text>
      <TextInput style={styles.input}
        value={weight} onChangeText={setWeight}
        keyboardType="numeric" />

      <Text>Desired Grade (%)</Text>
      <TextInput style={styles.input}
        value={target} onChangeText={setTarget}
        keyboardType="numeric" />

      <Button title="Calculate" onPress={calculate} />

      <View style={{ height: 15 }} />

      <Button title="Reset" onPress={reset} color="gray" />

      <Text style={styles.result}>{result}</Text>
      <Text>Malachi Johnson - Group 4</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: 'white'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
    color: '#123B70'
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    padding: 12,
    marginBottom: 20,
    borderRadius: 5
  },
  result: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 20
  }
});