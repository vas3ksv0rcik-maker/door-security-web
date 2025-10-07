import React, { useEffect, useState } from "react";
import { ref, listAll, getDownloadURL } from "firebase/storage";
import { storage } from "./firebase";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  // 🔹 Funkce pro načtení fotek ze Storage
  const fetchPhotos = async () => {
    try {
      const folderRef = ref(storage, "door_photos/");
      const result = await listAll(folderRef);
      const urls = await Promise.all(result.items.map((item) => getDownloadURL(item)));

      setPhotos(urls);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Chyba při načítání fotek:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Načtení při prvním spuštění
  useEffect(() => {
    fetchPhotos();

    // 🔹 Automatické aktualizace každých 30 sekund
    const interval = setInterval(fetchPhotos, 30000);
    return () => clearInterval(interval);
  }, []);

  // 🔹 Indikátor načítání
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "30vh", fontSize: 18 }}>
        🔄 Načítám fotky ze Storage...
      </div>
    );
  }

  // 🔹 Pokud nejsou žádné fotky
  if (photos.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "30vh", fontSize: 18 }}>
        ⚠️ Žádné fotky zatím nejsou ve složce <b>door_photos/</b>.
      </div>
    );
  }

  // 🔹 Zobrazení galerie
  return (
    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>📸 Galerie fotek ze Storage</h3>
        {lastUpdated && (
          <span style={{ fontSize: 14, color: "#555" }}>
            ⏱️ Naposledy aktualizováno: {lastUpdated}
          </span>
        )}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 20,
          marginTop: 20,
        }}
      >
        {photos.map((url, index) => (
          <div
            key={index}
            style={{
              borderRadius: 10,
              boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              overflow: "hidden",
            }}
          >
            <img
              src={url}
              alt={`door-${index}`}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
