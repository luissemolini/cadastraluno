import { StatusBar } from 'expo-status-bar';
import {
  Text,
  TextInput,
  View
} from 'react-native';


import styles from "./styles";
import { useState } from 'react';

export default function CadastroAluno() {
  const [nome, setNome] = useState("");
  const [curso, setCurso] = useState("");
  const [telefone, setTelefone] = useState("");
  const [datanascimento, setDatanascimento] = useState("");

  const maskTelefone = (value: string) => {
  let v = value.replace(/\D/g, "");

  if (v.length>11) v =v.slice (0,11);
  if (v.length>6){
    return v.replace (/(\d{2})(\d{5})(\d{4})/,"($1)$2-$3");
  } else if(v.length > 2){
    return v.replace(/(\d{2})(\d+)/,"($1)$2");
  } else {
    return v;
  }
   };


  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Aluno</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Curso"
        value={curso}
        onChangeText={setCurso}
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        keyboardType="phone-pad" // tipo de teclado
        value={telefone}
        onChangeText= {(text) => setTelefone (maskTelefone(text))}     
        />

      <TextInput
        style={styles.input}
        placeholder="Data Nascimento"
        value={datanascimento}
        onChangeText={setDatanascimento}
      />

    </View>
  );
}