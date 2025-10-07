import React, { useEffect, useState } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db, storage } from "./firebase";
import { getDownloadURL, ref } from "firebase/storage";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessages, setErrorMessages] = useState([]);

  useEffect(() => {
    const fetchPhotos = async () => {
      setLoading(true);
      const q = query(collection(db, "door_photos"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const errors = [];

      const urls = await Promise.all(
        snapshot.docs.map(async (doc) => {
          const data = doc.data();
          try {
            const filePath = data.filePath.startsWith("door_photos")
              ? data.filePath
              : `door_photos${data.filePath}`;
            const url = await getDownloadURL(ref(storage, filePath));
            return {
              id: doc.id,
              url,
              deviceId: data.deviceId,
              createdAt: data.createdAt?.toDate(),
            };
          } catch (error) {
            console.error("Chyba při načítání:", data.filePath, error.code);
            errors.push(`${data.filePath}: ${error.code}`);
            return null;
          }
        })
      );

      setPhotos(urls.filter(Boolean));
      setErrorMessages(errors);
      setLoading(false);
    };

    fetchPhotos();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Door Security Gallery</h1>

      {loading && <p>Načítám fotky...</p>}

      {errorMessages.length > 0 && (
        <div style={{ background: "#ffe0e0", padding: 10, borderRadius: 8 }}>
          <h3> Některé fotky se nepodařilo načíst:</h3>
          <ul>
            {errorMessages.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {photos.map((photo) => (
          <div key={photo.id} style={{ margin: 10, textAlign: "center" }}>
            <img
              src={photo.url}
              alt={photo.deviceId}
              width={200}
              style={{ borderRadius: 10 }}
            />
            <p>{photo.deviceId}</p>
            <p>{photo.createdAt?.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {!loading && photos.length === 0 && errorMessages.length === 0 && (
        <p>Žádné fotky zatím nejsou k dispozici.</p>
      )}
    </div>
  );
};

export default Gallery;
