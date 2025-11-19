import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import estilos from "../Estilos/Style";
import { Task } from "../Componentes/Tablero";

interface ItemProps {
    item: Task;
    markDone: (task: Task) => void;
    deleteFuntion: (task: Task) => void;
}

export default function RenderItem({ item, markDone, deleteFuntion }: ItemProps) {

    const formatDate = (date: Date) => {
        const d = date instanceof Date ? date : new Date(date);
        return d.toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });
    };

    return (
        <View style={estilos.itemcontainer}>

            <TouchableOpacity onPress={() => markDone(item)} style={{ flex: 1 }}>
                <Text style={item.done ? estilos.textDone : estilos.text}>{item.title}</Text>
                <Text style={estilos.dateText}>{formatDate(item.date)}</Text>
            </TouchableOpacity>

            {item.done && (
                <TouchableOpacity
                    style={estilos.removeBoton}
                    onPress={() => deleteFuntion(item)}
                >
                    <Text style={estilos.removeText}>Eliminar</Text>

                </TouchableOpacity>

            )}

        </View>
    );
}