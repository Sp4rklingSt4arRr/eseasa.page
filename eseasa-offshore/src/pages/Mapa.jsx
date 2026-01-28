// Mapa.jsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";


export default function Mapa() {
  return (
    <div style={{ marginTop: "10px" }}>
      <MapContainer
        center={[22.21575, -97.89222]} 
        zoom={15}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
        <Marker position={[22.21575, -97.89222]}>
          <Popup>Congregación Anáhuac Km 18.7</Popup>
        </Marker>    </MapContainer>
    </div>
  );
}