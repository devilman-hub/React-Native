import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";
import estilos from "../Estilos/Style";
import RenderItem from "../Page/RenderItem";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";

export interface Task {
    title: string;
    done: boolean;
    date: Date;
}

export default function Tablero() {

    const [text, setText] = useState("");
    const [tasks, setTasks] = useState<Task[]>([]);
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    // Guardar en AsyncStorage
    const storeData = async (value: Task[]) => {
        try {
            await AsyncStorage.setItem("my-todo", JSON.stringify(value));
        } catch (e) {
            console.log(e);
        }
    };

    // Cargar desde AsyncStorage
    const getData = async () => {
        try {
            const value = await AsyncStorage.getItem("my-todo");
            if (value != null) {
                const tasksLocal = JSON.parse(value).map((task: Task) => ({
                    ...task,
                    date: new Date(task.date) // reconstruir Date
                }));
                setTasks(tasksLocal);
            }
        } catch (e) {
            console.log(e);
        }
    
    };

    useEffect(() => {
        getData();
    }, []);

    // Selección de fecha
    const onDateChange = (_event: any, selectedDate: Date | undefined) => {
    setShowDatePicker(false);

    if (selectedDate) {
        setDate(selectedDate);
        setShowTimePicker(true);
    }
};

const onTimeChange = (_event: any, selectedTime: Date | undefined) => {
    setShowTimePicker(false);

    if (selectedTime) {
        const newDate = new Date(date);
        newDate.setHours(selectedTime.getHours());
        newDate.setMinutes(selectedTime.getMinutes());
        setDate(newDate);
    }
};

    // Agregar nueva tarea
    const addTask = () => {
        if (text.trim() === "") return;

        const tmp = [...tasks];
        const newTask: Task = {
            title: text,
            done: false,
            date: date
        };

        tmp.push(newTask);
        setTasks(tmp);
        storeData(tmp);

        setText("");
        setDate(new Date());
    };

    // Marcar como hecha/no hecha
    const markDone = (task: Task) => {
        const tmp = [...tasks];
        const index = tmp.findIndex(el => el.title === task.title);
        tmp[index].done = !tmp[index].done;

        setTasks(tmp);
        storeData(tmp);
    };

    // Borrar tarea
    const deleteFuntion = (task: Task) => {
        const tmp = [...tasks];
        const index = tmp.findIndex(el => el.title === task.title);
        tmp.splice(index, 1);

        setTasks(tmp);
        storeData(tmp);
    };

    return (
        <View style={estilos.container}>

            <Text style={estilos.title}>Hola care bolas</Text>

            <View style={estilos.inputcontainer}>
                <TextInput
                    placeholder="Escriba"
                    style={estilos.textinput}
                    value={text}
                    onChangeText={t => setText(t)}
                />

                <View style={estilos.ContenedorBoton}>
                    <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        style={estilos.boton}
                    >
                        <Text>📅</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={addTask}
                        style={estilos.boton}
                    >
                        <Text>Agregar</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Selector de fecha */}
            {showDatePicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={onDateChange}
                    minimumDate={new Date()}
                />
            )}

            {/* Selector de hora */}
            {showTimePicker && (
                <DateTimePicker
                    value={date}
                    mode="time"
                    display="default"
                    onChange={onTimeChange}
                />
            )}

            {/* Lista de tareas */}
            <FlatList
                data={tasks}
                renderItem={({ item }) => (
                    <RenderItem
                        item={item}
                        markDone={markDone}
                        deleteFuntion={deleteFuntion}
                    />
                )}
                keyExtractor={(item, index) => `${item.title}-${index}`}
            />
        </View>
    );
}
