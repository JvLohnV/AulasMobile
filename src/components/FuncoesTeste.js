import { Text } from "react-native";

function Aleatorio({ max, min }) {
    const numero = Math.floor(Math.random() * (max - min + 1)) + min;
    return (
        <Text>
            O numero Sorteado foi {numero}
        </Text>
    )
}

function EscreveOrdem({ num }) {
    const greaterLess = num[0] < num[1] ?
        `Maior Num:${num[1]}\n Menor Num:${num[0]}` : `Maior Número:${num[0]}\n Menor Número:${num[1]}`
    return (
        <Text>
            {greaterLess}
        </Text>
    )
}

function Ordene({ num }) {
    const orde = num.slice().sort((a, b) => a - b);

    return (
        <>
            <Text>Números ordenados:{orde.join(', ')}</Text>
        </>
    );
}

export default Aleatorio
export { EscreveOrdem, Ordene }