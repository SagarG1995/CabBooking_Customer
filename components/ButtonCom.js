import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

const ButtonCom = ({
	title,
	onPress,
	buttonColor,
	titleColor,
	buttonStyle,
	textStyle,
}) => {
	return (
		<TouchableOpacity
			style={{
				...styles.container,
				...buttonStyle,
				backgroundColor: buttonColor || "",
			}}
			onPress={onPress}
		>
			<Text
				style={{
					...styles.title,
					...textStyle,
					color: titleColor,
				}}
			>
				{title}
			</Text>
		</TouchableOpacity>
	);
};

export default ButtonCom;

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		justifyContent: "center",
	},
});

