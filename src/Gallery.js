import React, { useEffect, useState } from "react";
import { ref, listAll, getDownloadURL } from "firebase/storage";
import { storage } from "./firebase";

export default function Gallery() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAllFiles = async (path = "door_photos/") => {
    const root = ref(storage, path);
    const out = [];
    const walk = async (folderRef) => {
      const res = await listAll(folderRef);
      res.items.forEach((i) => out.push(i));
      for (const p of res.prefixes) await walk(p);
    };
    await walk(root);
    return out;
  };

  const load = async () => {
    try {
      const items = await fetchAllFiles();
      const urls = await Promise.all(items.map((i) => getDownloadURL(i)));
      setPhotos(urls.reverse());
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (e) {
      console.error("Načítání selhalo:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    const id = setInterval(load, 30000);
    return () => clearInterval(id);
  }, []);

  if (loading) return <div className="center-note">🔄 Načítám fotky…</div>;
  if (!photos.length) return <div className="center-note">Žádné fotky zatím nejsou k dispozici.</div>;

  return (
    <div className="gallery">
      <div className="gallery-top">
        {lastUpdated && <span className="updated">⏱️ Aktualizováno: {lastUpdated}</span>}
      </div>

      <div className="gallery-grid">
        {photos.map((url, i) => (
          <div key={i} className="gallery-card">
            <img className="gallery-img" src={url} alt={`photo-${i}`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
