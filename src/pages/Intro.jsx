import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonImg,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonFab,
  IonFabButton,
  IonIcon,
  IonFabList,
  IonAlert
} from '@ionic/react';
import { useState } from 'react';
import { add, filmOutline, tvOutline, heartOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';

export default function Intro() {
  const [segmentValue, setSegmentValue] = useState('catalogo');
  const [showAlert, setShowAlert] = useState(false);
  const history = useHistory();

  const irAExplora = () => history.push('/explora');
  const irASoporte = () => history.push('/soporte');
  const mostrarMensaje = () => setShowAlert(true);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Bienvenida a Pankdrama</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding gradient-bg">
        <IonImg
          src="/propuestalabo.jpg"
          alt="Portada de PanKdrama"
          style={{ maxHeight: '40vh', objectFit: 'cover' }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            background: 'rgba(0, 0, 0, 0.5)',
            padding: '1.5rem',
            borderRadius: '12px',
            margin: '2rem auto',
            maxWidth: '600px',
            boxShadow: '0 0 12px rgba(0, 255, 255, 0.3)',
            backdropFilter: 'blur(4px)',
            color: '#ffffff',
            lineHeight: '1.6'
          }}
        >
          <h1 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>
            ¡Explora, comparte y disfruta tus K-dramas favoritos!
          </h1>
          <p style={{ fontSize: '1rem', color: '#e0e0e0' }}>
            PanKdrama es la app perfecta para descubrir, reseñar y enamorarte de los mejores K-dramas del momento.
          </p>
        </div>

        <IonSegment
          value={segmentValue}
          onIonChange={(e) => setSegmentValue(e.detail.value || 'catalogo')}
          className="ion-margin-top segment-kdrama"
        >
          <IonSegmentButton value="catalogo">
            <IonLabel>Catálogo de Kdramas</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="proyecto">
            <IonLabel>Sobre PanKdrama</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {segmentValue === 'catalogo' && (
          <div className="ion-padding-top">
            <h3>Kdramas más Destacados:</h3>
            <ul>
              <li>Love Alarm: Romance y tecnología que revela sentimientos</li>
              <li>King the Land: Amor en un hotel de lujo con comedia</li>
              <li>Belleza Verdadera: Autoaceptación y romance juvenil</li>
              <li>Goblin: Fantasía, amor eterno y destino</li>
            </ul>
            <p>¡Explora más en la sección "Explora Kdramas"!</p>
          </div>
        )}

        {segmentValue === 'proyecto' && (
          <div className="ion-padding-top">
            <h3>¿Qué es PanKdrama?</h3>
            <p>
              Es una app hecha para fans de los K-dramas que quieren compartir reseñas, descubrir nuevas historias y disfrutar del contenido más popular de Corea del Sur.
            </p>
            <p>¡Tu viaje en el mundo de los K-dramas empieza aquí!</p>
          </div>
        )}

        {/* FAB adaptado a Kdramas */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton>
            <IonIcon icon={add} />
          </IonFabButton>
          <IonFabList side="top">
            <IonFabButton onClick={irAExplora}>
              <IonIcon icon={filmOutline} />
            </IonFabButton>
            <IonFabButton onClick={irASoporte}>
              <IonIcon icon={tvOutline} />
            </IonFabButton>
            <IonFabButton onClick={mostrarMensaje}>
              <IonIcon icon={heartOutline} />
            </IonFabButton>
          </IonFabList>
        </IonFab>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'¡Bienvenida!'}
          message={'Prepárate para sumergirte en las mejores historias coreanas.'}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
