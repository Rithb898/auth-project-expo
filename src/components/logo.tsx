import { StyleSheet, View } from "react-native";

export default function Logo() {
    return (
        <View style={styles.logoContainer}>
            <View style={styles.logoCenter}>
                <View style={[styles.logoDot, styles.logoDotTop]} />
                <View style={[styles.logoDot, styles.logoDotBottom]} />
                <View style={[styles.logoDot, styles.logoDotLeft]} />
                <View style={[styles.logoDot, styles.logoDotRight]} />
                <View style={[styles.logoDot, styles.logoDotCenter]} />
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    logoContainer: {
        marginBottom: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    logoCenter: {
        width: 50,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    logoDot: {
        position: "absolute",
        width: 15,
        height: 15,
        borderRadius: 7.5,
        backgroundColor: "#A5DC1A",
    },
    logoDotTop: { top: 0 },
    logoDotBottom: { bottom: 0 },
    logoDotLeft: { left: 0 },
    logoDotRight: { right: 0 },
    logoDotCenter: { width: 12, height: 12, borderRadius: 6 },
})