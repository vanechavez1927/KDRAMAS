import { useState, useEffect } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonCardSubtitle,
  IonGrid
} from "@ionic/react";

export default function FiltroKdramas() {
  const [genero, setGenero] = useState("");
  const [kdramas, setKdramas] = useState([]);
  const [kdramasFiltrados, setKdramasFiltrados] = useState([]);

  useEffect(() => {
    const kdramasGuardados = JSON.parse(localStorage.getItem("kdramas")) || [];
    setKdramas(kdramasGuardados);
  }, []);

  const aplicarFiltro = () => {
    if (genero) {
      const filtrados = kdramas.filter(k => k.genero?.toLowerCase() === genero);
      setKdramasFiltrados(filtrados);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonTitle>🎯 Filtrar Kdramas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding gradient-bg">
        <IonItem>
          <IonLabel>Género</IonLabel>
          <IonSelect
            value={genero}
            placeholder="Selecciona un género"
            onIonChange={(e) => setGenero(e.detail.value)}
          >
            <IonSelectOption value="romance">Romance</IonSelectOption>
            <IonSelectOption value="drama">Drama</IonSelectOption>
            <IonSelectOption value="comedia">Comedia</IonSelectOption>
            <IonSelectOption value="fantasia">Fantasía</IonSelectOption>
            <IonSelectOption value="accion">Acción</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonButton
          expand="block"
          onClick={aplicarFiltro}
          className="ion-margin-top"
          color="dark"
          style={{
            backgroundColor: "#2f2f2f",
            color: "#ff99cc",
            borderRadius: "8px",
            fontWeight: "bold"
          }}
        >
          🔍 Aplicar Filtro
        </IonButton>

        {kdramasFiltrados.length > 0 ? (
          <IonGrid style={{ marginTop: "1rem" }}>
            {kdramasFiltrados.map((kdrama, index) => (
              <IonCard
                key={index}
                style={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  borderRadius: "12px",
                  marginBottom: "1rem",
                  fontFamily: "'Poppins', sans-serif"
                }}
              >
                <IonImg src={kdrama.portada || "/default.jpg"} alt={kdrama.titulo} />
                <IonCardHeader>
                  <IonCardTitle style={{ color: "#ff99cc" }}>{kdrama.titulo}</IonCardTitle>
                  <IonCardSubtitle style={{ color: "#ffd1dc" }}>
                    Género: {kdrama.genero?.toUpperCase() || "N/A"}
                  </IonCardSubtitle>
                </IonCardHeader>
                <IonCardContent style={{ color: "#ccc" }}>{kdrama.sinopsis}</IonCardContent>
              </IonCard>
            ))}
          </IonGrid>
        ) : genero ? (
          <p style={{ textAlign: "center", color: "#ccc", marginTop: "2rem" }}>
            No se encontraron kdramas para el género seleccionado.
          </p>
        ) : null}
      </IonContent>
    </IonPage>
  );
}
