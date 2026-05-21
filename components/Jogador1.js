//Importa o React e o useState
//useState serve para criar valores que podem mudar na tela

import React, {useState} from "react";
//Importa componentes nativos do react native
import { 
  View,//caixa / área da tela
  Text, //Textos
  Button, //Botão
  StyleSheet,//Estilos
  TouchableOpacity//Botão customizável

 } from "react-native-web";

 //Componente principal APP
export default function Jogador1(){
  //Cria um estado (variavel php) chamado "pontos"
  //Pontos = valor atual
  //setPontos = função para alterar o valor
  //0 = valor inicial
  const [pontos,setPontos] = useState(0);

  //Função para aumentar 1 ponto

  function aumentar(){
    //Pega o valor auto e soma +1
    setPontos(pontos+1);
  }
//Função para diminuir 1 ponto
  function diminuir(){
    //Pega o valor auto e subtrai -1
    setPontos(pontos-1);
  }
//Função para resetar o contaddor
  function resetar(){
    //Volta o valor para 0
    setPontos(0);
  }
// Tudo que esta no RETURN aparece na tela
  return(
    //View principal do APP
    <View style={styles.container}>
      {/* Titulo do APP */}
      <Text style={styles.titulo}>
        🎮 Contador Gamer
      </Text>
      {/* Mostra o valor dos pontos */}
      <Text style={styles.pontos}>{pontos}</Text>
      {/* Área dos botões +1 e -1 */}
      <View style={styles.areaBotoes}>
        <TouchableOpacity onPress={aumentar} style={styles.botao}>
            <Text style={styles.textoBotao}>+1</Text>
          </TouchableOpacity>
        <TouchableOpacity onPress={diminuir} style={styles.botao}>
            <Text style={styles.textoBotao}>-1</Text>
          </TouchableOpacity>
      </View>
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
    backgroundColor: '#121212',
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
    color: '#00ff88',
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

  //ESTILO DO BOTÃO RESETAR
  botaoReset: {
    //COR VERMELHA
    backgroundColor: '#ff3b30',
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
});
