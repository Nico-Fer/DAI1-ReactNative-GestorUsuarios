import { User } from "@/types/user.types";
import React from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";


interface UserListProps {
	users: User[];
	isLoading: boolean;
}

const UserList = ({ users, isLoading }: UserListProps) => {
	if (isLoading && users.length === 0) {
		return null;
	}

	return (
        <FlatList
            data={users}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Image 
                        source={{ uri: item.avatar }} 
                        style={styles.avatar} 
                    />
                    <View style={styles.infoContainer}>
                        <Text style={styles.name}>
                            {item.first_name} {item.last_name}
                        </Text>
                        <Text style={styles.email}>{item.email}</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>ID: {item.id}</Text>
                    </View>
                </View>
            )}
            ListEmptyComponent={
                !isLoading && (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyTitle}>📭</Text>
                        <Text style={styles.emptyText}>No hay usuarios disponibles</Text>
                    </View>
                ) as any
            }
        />
    );
};

const styles = StyleSheet.create({
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 12,
        marginBottom: 12,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#e0e7ff", 
    },
    infoContainer: {
        flex: 1,
        marginLeft: 12,
    },
    name: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1f2937",
    },
    email: {
        fontSize: 13,
        color: "#6b7280",
        marginTop: 2,
    },
    badge: {
        backgroundColor: "#f3f4f6",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 10,
        color: "#6b7280",
        fontWeight: "bold",
    },
    emptyContainer: {
        alignItems: "center",
        marginTop: 40,
        opacity: 0.5,
    },
    emptyTitle: { fontSize: 40, marginBottom: 10 },
    emptyText: { fontSize: 16, color: "#6b7280" },
});

export default UserList;

