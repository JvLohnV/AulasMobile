import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import Comp1 from './components/Comp1';
import Comp4 from './components/Comp4';
import Comp2, { Comp2A, Comp2B, Comp2C, Comp2D } from './components/Comp2';
import Parametro, { ParametroValor, ParametroValor3 } from './components/Parametro';
import Aleatorio, { EscreveOrdem, Ordene } from './components/FuncoesTeste';
import Estilo1 from './styles/Estilo1';
import CompEstiloso from './components/CompEstiloso';
import NegritoExe from './Exercicios3/TextoNegrito1';

export default function App() {
  return (
    <View style={Estilo1.container}>
      {/*      <Comp2 />
      <Comp2A />
      <Comp2B />
      <Comp2C />
      <Comp2D />
      <StatusBar style="auto" />
      <Parametro v1={114 + 2} v2={22} />
      <ParametroValor v1={112} v2={22} />
      <ParametroValor3 box={[1, 2, 3, "test", false]} />
      <Aleatorio min={10} max={15} />
      <EscreveOrdem num={[6, 4]} />
      <Ordene num={[6, 5, 2, 1, 9]} /> */}
      {/* <CompEstiloso /> */}
      <NegritoExe/>
    </View>
  );
}
