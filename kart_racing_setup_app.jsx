import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function KartSetupApp() {
  const [track, setTrack] = useState("");
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [tirePressure, setTirePressure] = useState("");
  const [gearRatio, setGearRatio] = useState("");
  const [carbSetting, setCarbSetting] = useState("");
  const [notes, setNotes] = useState("");
  const [log, setLog] = useState([]);

  function saveSetup() {
    const entry = {
      track,
      temperature,
      humidity,
      tirePressure,
      gearRatio,
      carbSetting,
      notes,
      date: new Date().toLocaleString()
    };
    setLog([entry, ...log]);
    setTrack("");
    setTemperature("");
    setHumidity("");
    setTirePressure("");
    setGearRatio("");
    setCarbSetting("");
    setNotes("");
  }

  function getSuggestions() {
    let suggestion = "";
    const temp = parseFloat(temperature);
    if (!isNaN(temp)) {
      if (temp >= 85) {
        suggestion += "Tire Pressure: 10-12 psi (hot track)\n";
      } else if (temp >= 70) {
        suggestion += "Tire Pressure: 11-13 psi (medium track)\n";
      } else {
        suggestion += "Tire Pressure: 12-14 psi (cool track)\n";
      }
    }
    suggestion += "Carb: Start with needle 1 clip from top, adjust 1/8 turn for smooth running.";
    return suggestion;
  }

  return (
    <div className="p-4 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-center">Kart Setup Logger</h1>

      <Card className="p-4 space-y-2">
        <CardContent className="space-y-2">
          <Input placeholder="Track" value={track} onChange={(e) => setTrack(e.target.value)} />
          <Input placeholder="Temperature (°F)" value={temperature} onChange={(e) => setTemperature(e.target.value)} />
          <Input placeholder="Humidity (%)" value={humidity} onChange={(e) => setHumidity(e.target.value)} />
          <Input placeholder="Tire Pressure (psi)" value={tirePressure} onChange={(e) => setTirePressure(e.target.value)} />
          <Input placeholder="Gear Ratio (e.g. 17/62)" value={gearRatio} onChange={(e) => setGearRatio(e.target.value)} />
          <Input placeholder="Carb Setting" value={carbSetting} onChange={(e) => setCarbSetting(e.target.value)} />
          <Textarea placeholder="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button className="w-full" onClick={saveSetup}>Save Setup</Button>
        </CardContent>
      </Card>

      <Card className="p-4">
        <CardContent>
          <h2 className="text-lg font-semibold">Setup Suggestions</h2>
          <pre className="whitespace-pre-wrap mt-2">{getSuggestions()}</pre>
        </CardContent>
      </Card>

      <Card className="p-4">
        <CardContent>
          <h2 className="text-lg font-semibold mb-2">Setup History</h2>
          {log.length === 0 ? (
            <p className="text-sm text-gray-500">No setups saved yet.</p>
          ) : (
            <ul className="space-y-2">
              {log.map((entry, index) => (
                <li key={index} className="border p-2 rounded-xl shadow-sm">
                  <strong>{entry.track}</strong> ({entry.date})<br />
                  Temp: {entry.temperature}°F | Humidity: {entry.humidity}%<br />
                  Tire: {entry.tirePressure} psi | Gear: {entry.gearRatio}<br />
                  Carb: {entry.carbSetting}<br />
                  Notes: {entry.notes}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
