import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import CustomButton from "./ui/CustomButton";

interface UserFormProps {
	name: string;
	job: string;
	onNameChange: (text: string) => void;
	onJobChange: (text: string) => void;
	onSubmit: () => void;
	isLoading: boolean;
}

const UserForm = ({
	name,
	job,
	onNameChange,
	onJobChange,
	onSubmit,
	isLoading,
}: UserFormProps) => {

	return (
        <View style={styles.container}>
            <Text style={styles.header}>Crear nuevo usuario</Text>
            
            <View style={styles.inputGroup}>
                <Text style={styles.label}>NOMBRE COMPLETO</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej. Juan Pérez"
                    placeholderTextColor="#9ca3af"
                    value={name}
                    onChangeText={onNameChange}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>PUESTO / ROL</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ej. Desarrollador"
                    placeholderTextColor="#9ca3af"
                    value={job}
                    onChangeText={onJobChange}
                />
            </View>

            <CustomButton 
                title="Guardar Usuario"
                onPress={onSubmit}
                isLoading={isLoading}
                disabled={!name.trim() || !job.trim()}
                variant="secondary"
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#ffffff",
        padding: 20,
        borderRadius: 20,
        marginTop: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        fontSize: 18,
        fontWeight: "800",
        color: "#111827",
        marginBottom: 20,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 11,
        fontWeight: "700",
        color: "#6b7280",
        marginBottom: 6,
        letterSpacing: 0.5,
    },
    input: {
        backgroundColor: "#f9fafb",
        borderWidth: 1,
        borderColor: "#e5e7eb",
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        color: "#1f2937",
    },
});

export default UserForm;

