import express from "express";

const app = express();
app.use(express.json());

// Lista que simula la base de datos
const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

// 1. Registrar una nueva partida
app.post("/partidas", (req, res) => {
    const { jugador } = req.body;

    if (!jugador || typeof jugador !== "string" || jugador.trim() === "") {
        return res.status(400).json({ mensaje: "El nombre del jugador es obligatorio." });
    }

    const nuevoId = partidas.length > 0 ? Math.max(...partidas.map(p => p.id)) + 1 : 1;
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nuevoId,
        jugador: jugador.trim(),
        numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    res.status(201).json(nuevaPartida);
});

// 2. Consultar todas las partidas
app.get("/partidas", (req, res) => {
    res.status(200).json(partidas);
});

// 3. Adivinar número en una partida específica
app.post("/partidas/:id/adivinar", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { numero } = req.body;

    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return res.status(404).json({ mensaje: "Partida no encontrada." });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ mensaje: "No se puede jugar en una partida finalizada." });
    }

    if (typeof numero !== "number" || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "Debes enviar un número válido entre 1 y 10." });
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es mayor",
            intentos: partida.intentos
        });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({
            mensaje: "El número secreto es menor",
            intentos: partida.intentos
        });
    }

    // Si acierta
    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return res.status(200).json({
        mensaje: "¡Felicidades! Adivinaste el número secreto.",
        partida
    });
});

export default app;