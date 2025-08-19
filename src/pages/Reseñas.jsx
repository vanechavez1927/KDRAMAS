import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonTextarea,
  IonButton,
  IonAlert,
  IonList,
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonCardSubtitle
} from '@ionic/react';

export default function ReseñasKdrama() {
  const [nuevaReseña, setNuevaReseña] = useState('');
  const [reseñas, setReseñas] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const enviarReseña = () => {
    if (nuevaReseña.trim() === '') {
      setAlertMessage('Por favor, escribe tu reseña antes de enviarla.');
      setShowAlert(true);
      return;
    }

    const nueva = {
      texto: nuevaReseña,
      fecha: new Date().toLocaleDateString()
    };

    setReseñas([...reseñas, nueva]);
    setAlertMessage('¡Gracias! Tu reseña ha sido enviada.');
    setShowAlert(true);
    setNuevaReseña('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>💖 Reseñas de K-Dramas</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding" style={{ background: 'linear-gradient(135deg, #ffe6f0, #fff0f5)' }}>
        {/* Formulario */}
        <div
          style={{
            backgroundColor: '#ffffffdd',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            marginBottom: '2rem'
          }}
        >
          <IonCardTitle style={{ color: '#d63384', fontSize: '1.3rem', marginBottom: '0.5rem' }}>
            Deja tu Reseña
          </IonCardTitle>
          <IonCardSubtitle style={{ color: '#6f42c1', marginBottom: '1rem' }}>
            ¿Qué te pareció el K-Drama que viste?
          </IonCardSubtitle>

          <IonTextarea
            value={nuevaReseña}
            onIonChange={(e) => setNuevaReseña(e.detail.value || '')}
            rows={6}
            placeholder="Escribe aquí tu opinión..."
            style={{
              backgroundColor: '#f8f0fc',
              color: '#333',
              borderRadius: '8px',
              padding: '0.75rem',
              border: '1px solid #e599f7',
              marginBottom: '1rem'
            }}
          />

          <IonButton
            expand="block"
            onClick={enviarReseña}
            style={{
              backgroundColor: '#d63384',
              color: '#fff',
              borderRadius: '8px',
              fontWeight: 'bold'
            }}
          >
            💌 Enviar Reseña
          </IonButton>
        </div>

        {/* Lista de reseñas */}
        <IonList>
          {reseñas.map((r, index) => (
            <IonCard
              key={index}
              style={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                boxShadow: '0 3px 6px rgba(0,0,0,0.1)',
                marginBottom: '1rem'
              }}
            >
              <IonCardContent style={{ color: '#555' }}>
                <p>{r.texto}</p>
                <small style={{ color: '#888' }}>📅 {r.fecha}</small>
              </IonCardContent>
            </IonCard>
          ))}
        </IonList>

        {/* Alerta */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Reseña"
          message={alertMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
