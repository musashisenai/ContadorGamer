//Importa o React e o useState
//useState serve para criar valores que podem mudar na tela

import React, { useEffect, useState } from "react";
import { TextInput } from "react-native-gesture-handler";
//Importa componentes nativos do react native
import {
  View,//caixa / área da tela
  Text, //Textos
  Button, //Botão
  StyleSheet,//Estilos
  TouchableOpacity//Botão customizável
} from "react-native-web";

//Componente principal APP
export default function Jogador2() {
  //Cria um estado (variavel php) chamado "pontos"
  //Pontos = valor atual
  //setPontos = função para alterar o valor
  //0 = valor inicial
  const [pontos1, setPontos1] = useState(0);
  const [pontos2, setPontos2] = useState(0);
  const [nome1, setNome1] = useState('Jogador 1');
  const [nome2, setNome2] = useState('Jogador 2');
  const [lider, setLider] = useState('Empate');

  //Executar alguma ação automaticamente
  // quando algo mudar
  //nesse caso:
  // - toda vez que os pontos / nome mudarem
  // - o código dentro do useEffect será executado
  useEffect(() => {
    if (pontos1 > pontos2) {
      setLider(nome1);
    } else if (pontos2 > pontos1) {
      setLider(nome2);
    } else {
      setLider('Empate');
    }
  }, [pontos1, pontos2, nome1, nome2]);


  //Função para aumentar 1 ponto

  function aumentar1() {
    //Pega o valor auto e soma +1
    setPontos1(pontos1 + 1);
  }

  function aumentar2() {
    //Pega o valor auto e soma +1
    setPontos2(pontos2 + 1);
  }

  function diminuir1() {
    //Pega o valor auto e soma +1

    if (pontos1 > 0) {
      setPontos1(pontos1 - 1);
    }
  }

  function diminuir2() {
    //Pega o valor auto e soma +1

    if (pontos2 > 0) {
      setPontos2(pontos2 - 1);
    }
  }
  //Função para resetar o contaddor
  function resetar() {
    //Volta o valor para 0
    setPontos1(0);
    setPontos2(0);
    setLider('Empate');
  }
  // Tudo que esta no RETURN aparece na tela
  return (
    //View principal do APP
    <View style={styles.container}>
      {/* Titulo do APP */}
      <Text style={styles.titulo}>
        🎮 Contador Gamer - Modo 2 Jogadores
      </Text>

      <Text style={styles.lider}>
        🏆 Lider: {lider}
      </Text>



      {/* area dos jogadores */}
      <View style={styles.areaJogadores}>
        {/* Jogador 1 */}
        <View style={styles.areaJogador}>
          <TextInput
            style={styles.input}
            placeholder="Nome do Jogador 1"
            placeholderTextColor="#999"
            value={nome1}
            onChangeText={setNome1}
          />
          <Text style={styles.nome}>{nome1}</Text>

          {/* Mostra o valor dos pontos */}
          <Text style={styles.pontos}>{pontos1}</Text>
          {/* Área dos botões +1 e -1 */}
          <View style={styles.areaBotoes}>
            <TouchableOpacity onPress={aumentar1} style={styles.botao}>
              <Text style={styles.textoBotao}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={diminuir1} style={styles.botao}>
              <Text style={styles.textoBotao}>-1</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* Jogador 2 */}
        <View style={styles.areaJogador}>
          <TextInput
            style={styles.input}
            placeholder="Nome do Jogador 2"
            placeholderTextColor="#999"
            value={nome2}
            onChangeText={setNome2}
          />
          <Text style={styles.nome}>{nome2}</Text>
          {/* Mostra o valor dos pontos */}
          <Text style={styles.pontos}>{pontos2}</Text>
          {/* Área dos botões +1 e -1 */}
          <View style={styles.areaBotoes}>
            <TouchableOpacity onPress={aumentar2} style={styles.botao}>
              <Text style={styles.textoBotao}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={diminuir2} style={styles.botao}>
              <Text style={styles.textoBotao}>-1</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      {/* Botão resetar */}
      <TouchableOpacity onPress={resetar} style={styles.botaoReset}>
        <Text style={styles.textoBotao}>Resetar</Text>
      </TouchableOpacity>

    </View>
  );
}

//ÁREA DE ESTILOS DO APP
const styles = StyleSheet.create({
  //ESTILO DA TELA PRINCIPAL
  container: {
    //OCUPA A TELA TODA
    flex: 1,
    //COR DE FUNDO
    backgroundColor: '#00000089',
    //CENTRALIZA HORIZONTALMENTE
    alignItems: 'center',
    //CENTRALIZA VERTICALMENTE
    justifyContent: 'center',
    //ESPAÇAMENTO INTERNO
    padding: 20,
  },

  //ESTILO DO TÍTULO
  titulo: {
    //TAMANHO DA FONTE
    fontSize: 32,
    //COR DO TEXTO
    color: '#000000ff',
    //TEXTO EM NEGRITO
    fontWeight: 'bold',
    //ESPAÇO ABAIXO
    marginBottom: 30,
  },

  //ESTILO DOS PONTOS
  pontos: {
    //TAMANHO GIGANTE
    fontSize: 80,
    //COR BRANCA
    color: '#ffffff',
    //ESPAÇO ABAIXO
    marginBottom: 40,
    //TEXTO EM NEGRITO
    fontWeight: 'bold',
  },

  areaBotoes: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  button: {
    //COR DO BOTÃO
    backgroundColor: '#00ff88',
    //ESPAÇAMENTO VERTICAL
    paddingVertical: 15,
    //ESPAÇAMENTO HORIZONTAL
    paddingHorizontal: 30,
    //ARREDONDA AS BORDA
    borderRadius: 12,
    //ESPAÇO ENTRE BOTÕES
    marginHorizontal: 10,
  },
  //ESTILO DOS BOTÕES +1 E -1
  botao: {
    //COR DO BOTÃO
    backgroundColor: '#00a2ffcd',
    //ESPAÇAMENTO VERTICAL
    paddingVertical: 15,
    //ESPAÇAMENTO HORIZONTAL
    paddingHorizontal: 30,
    //ARREDONDA AS BORDA
    borderRadius: 12,
    //ESPAÇO ENTRE BOTÕES
    marginHorizontal: 10,
  },

  //ESTILO DO BOTÃO RESETAR
  botaoReset: {
    //COR VERMELHA
    backgroundColor: '#ff0d00ff',
    //ESPAÇAMENTOS
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    //BORDAS ARREDONDADAS
  },

  //ESTILO DO TEXTO DOS BOTÕES
  textoBotao: {
    //TAMANHO DA LETRA
    fontSize: 22,
    //COR DO TEXTO
    color: '#000',
    //NEGRITO
    fontWeight: 'bold',
  },
  // ÁREA DE JOGADORES
  areaJogadores: {
    flexDirection: 'row',
    //ESPAÇO ENTRE ELES
    grap: 15,
  },

  areaJogador: {
    backgroundColor: '#1f1f1f',
    width: 230,
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },

  input: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },

  nome: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },

  lider: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 20,
    fontWeight: 'bold',
  }

});