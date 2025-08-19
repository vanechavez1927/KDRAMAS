import { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonTextarea,
  IonButton,
  IonLabel,
  IonItem,
  IonList,
  IonToast
} from "@ionic/react";

export default function FormularioKdramas() {
  const [nombre, setNombre] = useState("");
  const [kdrama, setKdrama] = useState("");
  const [reseña, setReseña] = useState("");
  const [showToast, setShowToast] = useState(false);

  const guardarDatos = () => {
    const nuevaReseña = { nombre, kdrama, reseña };
    const reseñasGuardadas = JSON.parse(localStorage.getItem("reseñasKdramas") || "[]");
    reseñasGuardadas.push(nuevaReseña);
    localStorage.setItem("reseñasKdramas", JSON.stringify(reseñasGuardadas));
    setShowToast(true);
    setNombre("");
    setKdrama("");
    setReseña("");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonTitle style={{ fontFamily: "'Poppins', sans-serif" }}>📝 Crear Reseña de Kdrama</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding gradient-bg">
        <div
          style={{
            backgroundColor: "#1a1a1a",
            borderRadius: "12px",
            padding: "2rem",
            margin: "2rem auto",
            maxWidth: "640px",
            border: "1px solid #2a2a2a",
            boxShadow: "0 0 12px rgba(255, 153, 204, 0.3)",
            fontFamily: "'Poppins', sans-serif"
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "#ff99cc" }}>
            🎬 Comparte tu reseña de Kdrama
          </h2>

          <IonList>
            <IonItem style={{ background: "transparent" }}>
              <IonLabel position="stacked" style={{ color: "#ffd1dc" }}>
                Tu nombre
              </IonLabel>
              <IonInput
                value={nombre}
                onIonChange={(e) => setNombre(e.detail.value || "")}
                style={{
                  backgroundColor: "#2a2a2a",
                  color: "#ffffff",
                  borderRadius: "8px",
                  padding: "0.75rem",
                  border: "1px solid #444"
                }}
              />
            </IonItem>

            <IonItem style={{ background: "transparent" }}>
              <IonLabel position="stacked" style={{ color: "#ffd1dc" }}>
                Kdrama reseñado
              </IonLabel>
              <IonInput
                value={kdrama}
                onIonChange={(e) => setKdrama(e.detail.value || "")}
                style={{
                  backgroundColor: "#2a2a2a",
                  color: "#ffffff",
                  borderRadius: "8px",
                  padding: "0.75rem",
                  border: "1px solid #444"
                }}
              />
            </IonItem>

            <IonItem style={{ background: "transparent" }}>
              <IonLabel position="stacked" style={{ color: "#ffd1dc" }}>
                Tu reseña
              </IonLabel>
              <IonTextarea
                value={reseña}
                onIonChange={(e) => setReseña(e.detail.value || "")}
                rows={5}
                style={{
                  backgroundColor: "#2a2a2a",
                  color: "#ffffff",
                  borderRadius: "8px",
                  padding: "0.75rem",
                  border: "1px solid #444",
                  fontSize: "0.95rem"
                }}
              />
            </IonItem>
          </IonList>

          <IonButton
            expand="block"
            onClick={guardarDatos}
            color="dark"
            style={{
              backgroundColor: "#2f2f2f",
              color: "#ff99cc",
              borderRadius: "8px",
              fontWeight: "bold",
              marginTop: "2rem",
              fontFamily: "'Poppins', sans-serif"
            }}
          >
            🚀 Guardar Reseña
          </IonButton>
        </div>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="✅ Reseña de Kdrama guardada con éxito"
          duration={2000}
          color="dark"
        />
      </IonContent>
    </IonPage>
  );
}
