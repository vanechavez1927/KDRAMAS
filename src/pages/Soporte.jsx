import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonItem,
  IonInput,
  IonTextarea,
  IonButton,
  IonAlert,
  IonCard,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent
} from '@ionic/react';

export default function SoporteKdrama() {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const enviarMensaje = () => {
    if (nombre.trim() === '' || mensaje.trim() === '') {
      setAlertMessage('Por favor, completa todos los campos antes de enviar.');
      setShowAlert(true);
      return;
    }

    console.log(`Mensaje enviado por ${nombre}: ${mensaje}`);
    setAlertMessage('¡Mensaje enviado! Gracias por compartir tu amor por los K-dramas 💖.');
    setShowAlert(true);
    setNombre('');
    setMensaje('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>📬 Soporte K-Drama</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding gradient-bg">
        <IonCard
          style={{
            backgroundColor: '#1a1a1a',
            borderRadius: '12px',
            padding: '1.5rem',
            border: '1px solid #2a2a2a',
            marginBottom: '2rem'
          }}
        >
          <IonCardTitle style={{ color: '#ff66b3', fontSize: '1.2rem' }}>
            ¿Quieres contarnos algo sobre tu K-drama favorito?
          </IonCardTitle>
          <IonCardSubtitle style={{ color: '#ffd1e8', marginBottom: '1rem' }}>
            Tu opinión importa. Déjanos tus dudas, recomendaciones o comentarios y te responderemos pronto.
          </IonCardSubtitle>

          <IonCardContent>
            <IonItem lines="inset">
              <IonInput
                value={nombre}
                onIonChange={(e) => setNombre(e.detail.value || '')}
                placeholder="Tu nombre"
              />
            </IonItem>

            <IonItem lines="inset">
              <IonTextarea
                value={mensaje}
                onIonChange={(e) => setMensaje(e.detail.value || '')}
                rows={6}
                placeholder="Escribe aquí tu mensaje..."
              />
            </IonItem>

            <IonButton
              expand="block"
              onClick={enviarMensaje}
              color="dark"
              style={{
                backgroundColor: '#2f2f2f',
                color: '#ff66b3',
                borderRadius: '8px',
                fontWeight: 'bold',
                marginTop: '1rem'
              }}
            >
              💌 Enviar mensaje
            </IonButton>
          </IonCardContent>
        </IonCard>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Soporte"
          message={alertMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
