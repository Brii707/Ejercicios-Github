const batteryLevel = 100;
const isCharging = false;

if (isCharging) {
    console.log(`Cargando (${batteryLevel}%)`)
} else if (!isCharging && batteryLevel <= 5 ) {
    console.log("Batería Crítica: el móvil se apagará pronto")
} else if (!isCharging && batteryLevel <= 20 ) {
    console.log("Batería baja")
} else {
    console.log("Batería correcta")
}