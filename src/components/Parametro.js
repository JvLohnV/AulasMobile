import { Text } from "react-native";



function Parametro(props) {
  return (
    <Text>
      O valor {props.v1} e {props.v2}
    </Text>
  )
}

function ParametroValor(props) {
  const valores = Object.values(props)
  return (
    <Text>
      O valor {valores[0]} e {valores[1]}, no total tem {valores.length} valores
    </Text>
  )
}

function ParametroValor3({ box }) {
  const total = box.length;

  return (
    <>
      <Text>Total de parâmetros passados: {total}</Text>
    </>
  );
}


export default Parametro
export { ParametroValor, ParametroValor3 };