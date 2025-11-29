import React from "react";
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    isLoading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
}

const CustomButton = ({ 
    title, 
    onPress, 
    variant = 'primary', 
    isLoading, 
    disabled,
    style 
}: CustomButtonProps) => {
    
    const getBackgroundColor = () => {
        if (disabled) return "#9ca3af";
        if (variant === 'primary') return "#4f46e5";
        if (variant === 'secondary') return "#10b981";
        return "transparent";
    };

    const getTextColor = () => {
        if (variant === 'outline') return "#4f46e5";
        return "#ffffff";
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || isLoading}
            activeOpacity={0.8}
            style={[
                styles.button,
                { 
                    backgroundColor: getBackgroundColor(),
                    borderColor: variant === 'outline' ? '#4f46e5' : 'transparent',
                    borderWidth: variant === 'outline' ? 1 : 0,
                },
                style
            ]}
        >
            {isLoading ? (
                <ActivityIndicator color="#fff" />
            ) : (
                <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#4f46e5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    text: {
        fontSize: 16,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
});

export default CustomButton;