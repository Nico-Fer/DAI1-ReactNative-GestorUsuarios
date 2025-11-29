import CustomButton from '@/components/ui/CustomButton';
import UserForm from '@/components/userForm';
import UserList from '@/components/userList';
import { clearSuccessMessage, createUser, fetchUsers } from '@/reducers/usersSlice';
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

const HomeScreen = () => {
	const dispatch = useDispatch<any>();
	const { items, status, currentPage, totalPages, successMessage } = useSelector(
		(state: any) => state.users
	);

	const [name, setName] = useState("");
	const [job, setJob] = useState("");

	useEffect(() => {
		dispatch(fetchUsers(1));
	}, [dispatch]);

	useEffect(() => {
		if (successMessage) {
			const timer = setTimeout(() => {
				dispatch(clearSuccessMessage());
			}, 3000);
			return () => clearTimeout(timer);
		}
	}, [successMessage, dispatch]);

	const handleCreateUser = () => {
		if (!name.trim() || !job.trim()) {
			return;
		}

		dispatch(createUser({ name, job }));
		setName("");
		setJob("");
	};


	const isLoadingUsers = status === "loading-users";
	const isSendingUser = status === "sending-user";

    const renderError = () => {
        if (status.includes('failed')) {
            return (
               <View style={styles.errorBanner}>
                   <Text style={styles.errorText}>Hubo un error de conexión</Text>
               </View>
            )
       }
       return null;
    }

    const renderSuccess = () => {
        if (!successMessage) {
            return null;
        }
        return (
            <View style={styles.successBanner}>
                <Text style={styles.successText}>{successMessage}</Text>
            </View>
        );
    }

        return (
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView 
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    style={styles.container}
                >
                    {/* Header de Estado */}
                    <View style={styles.statusContainer}>
                        {renderError()}
                        {renderSuccess()}
                    </View>
    
                    {/* Lista de Usuarios (Ocupa el espacio disponible) */}
                    <View style={styles.listSection}>
                        {isLoadingUsers ? (
                            <View style={styles.loadingContainer}>
                                <ActivityIndicator size="large" color="#4f46e5" />
                                <Text style={styles.loadingText}>Cargando equipo...</Text>
                            </View>
                        ) : (
                            <UserList users={items} isLoading={isLoadingUsers} />
                        )}
                    </View>
    
                    {/* Paginación */}
                    {totalPages > 1 && (
                        <View style={styles.pagination}>
                            <CustomButton
                                title="← Anterior"
                                onPress={() => dispatch(fetchUsers(currentPage - 1))}
                                disabled={currentPage === 1 || isLoadingUsers}
                                variant="outline"
                                style={styles.pageBtn}
                            />
                            <Text style={styles.pageInfo}>{currentPage} / {totalPages}</Text>
                            <CustomButton
                                title="Siguiente →"
                                onPress={() => dispatch(fetchUsers(currentPage + 1))}
                                disabled={currentPage === totalPages || isLoadingUsers}
                                variant="outline"
                                style={styles.pageBtn}
                            />
                        </View>
                    )}
    
                    {/* Formulario (Fijo abajo) */}
                    <UserForm
                        name={name}
                        job={job}
                        onNameChange={setName}
                        onJobChange={setJob}
                        onSubmit={handleCreateUser}
                        isLoading={isSendingUser}
                    />
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f3f4f6",
    },
    container: {
        flex: 1,
        paddingHorizontal: 16,
    },
    statusContainer: {
        minHeight: 10,
        marginBottom: 10,
    },
    listSection: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 10,
        color: '#6b7280',
        fontWeight: '600',
    },
    errorBanner: {
        backgroundColor: '#fee2e2',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
    },
    errorText: { color: '#b91c1c', fontWeight: 'bold', textAlign: 'center' },
    successBanner: {
        backgroundColor: '#d1fae5',
        padding: 10,
        borderRadius: 8,
        marginBottom: 8,
    },
    successText: { color: '#047857', fontWeight: 'bold', textAlign: 'center' },
    
    pagination: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
    },
    pageBtn: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        minWidth: 100,
    },
    pageInfo: {
        fontSize: 14,
        fontWeight: "700",
        color: "#4b5563",
    },
});

export default HomeScreen;
