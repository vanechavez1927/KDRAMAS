import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/react';
import { useState } from 'react';
import { useIonViewWillEnter } from '@ionic/react';

export default function DatosGuardados() {
  const [reseñas, setReseñas] = useState([]);

  useIonViewWillEnter(() => {
    const datos = JSON.parse(localStorage.getItem('reseñas') || '[]');
    setReseñas(datos);
  });

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar style={{ backgroundColor: '#ffb6c1' }}>
          <IonTitle
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 'bold',
              color: '#fff'
            }}
          >
            📖 Reseñas K-Drama
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding" style={{ backgroundColor: '#fff0f5' }}>
        <div
          style={{
            maxWidth: '700px',
            margin: '2rem auto',
            padding: '1rem'
          }}
        >
          <h2
            style={{
              textAlign: 'center',
              color: '#ff69b4',
              marginBottom: '1.5rem',
              fontFamily: "'Playfair Display', serif"
            }}
          >
            💌 Archivo de Reseñas
          </h2>

          {reseñas.length === 0 ? (
            <p
              style={{
                textAlign: 'center',
                fontStyle: 'italic',
                color: '#888'
              }}
            >
              No hay reseñas guardadas aún.
            </p>
          ) : (
            reseñas.map((r, i) => (
              <IonCard
                key={i}
                style={{
                  backgroundColor: '#fff',
                  border: '1px solid #ffe4e9',
                  borderRadius: '14px',
                  boxShadow: '0 4px 10px rgba(255, 182, 193, 0.3)',
                  marginBottom: '1.5rem',
                  fontFamily: "'Poppins', sans-serif"
                }}
              >
                <IonCardHeader>
                  <IonCardTitle style={{ fontSize: '1.1rem', color: '#ff69b4' }}>
                    🎬 {r.juego}
                  </IonCardTitle>
                </IonCardHeader>
                <IonCardContent style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>
                  <strong style={{ color: '#d87093' }}>{r.nombre}:</strong> {r.reseña}
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}
