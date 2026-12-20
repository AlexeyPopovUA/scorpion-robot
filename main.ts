basic.showIcon(IconNames.Asleep)
neZha.setServoAngel(neZha.ServoTypeList._360, neZha.ServoList.S1, 180)
basic.forever(function () {
    if (PlanetX_Basic.ultrasoundSensor(PlanetX_Basic.DigitalRJPin.J1, PlanetX_Basic.Distance_Unit_List.Distance_Unit_cm) > 2 && PlanetX_Basic.ultrasoundSensor(PlanetX_Basic.DigitalRJPin.J1, PlanetX_Basic.Distance_Unit_List.Distance_Unit_cm) < 20) {
        neZha.stopAllMotor()
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J3, true)
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J4, false)
        neZha.setServoAngel(neZha.ServoTypeList._360, neZha.ServoList.S1, 220)
        basic.pause(1000)
        neZha.setServoAngel(neZha.ServoTypeList._360, neZha.ServoList.S1, 140)
        basic.pause(1000)
    } else {
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J3, false)
        PlanetX_Display.ledBrightness(PlanetX_Display.DigitalRJPin.J4, true)
        if (PlanetX_Basic.soilHumidity(PlanetX_Basic.AnalogRJPin.J2) > 20) {
            neZha.setMotorSpeed(neZha.MotorList.M1, -30)
            neZha.setMotorSpeed(neZha.MotorList.M2, -30)
            music.play(music.stringPlayable("G F G A - F E D ", 120), music.PlaybackMode.UntilDone)
        }
    }
})
