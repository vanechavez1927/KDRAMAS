import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonImg,
  IonCardTitle,
  IonCardSubtitle,
  IonButton,
  IonIcon
} from '@ionic/react';
import { trashBin } from 'ionicons/icons';
import { useEffect, useState } from 'react';

const kdramasBase = [
  {
    titulo: 'Goblin',
    sinopsis: 'Un inmortal guerrero maldito busca a su novia destinada para poner fin a su eterna vida, encontrando en el camino amor y redención.',
    portada: '/goblin.jpg'
  },
  {
    titulo: 'Belleza Verdadera',
    sinopsis: 'Una joven insegura que domina el maquillaje para ocultar su rostro sin maquillaje descubre el amor y la aceptación genuina más allá de las apariencias.',
    portada: '/beauty.png'
  },
  {
    titulo: 'Love Alarm',
    sinopsis: 'En un mundo donde una app avisa si alguien cerca te ama, una chica se ve atrapada en un triángulo amoroso que pone a prueba la sinceridad de los sentimientos.',
    portada: '/lovealarm.jpg'
  },
  {
    titulo: 'King the Land',
    sinopsis: 'Un heredero frío de un hotel de lujo y una recepcionista siempre sonriente se enfrentan a sus diferencias mientras el amor florece entre malentendidos y competencia.',
    portada: '/king.jpg'
  }
];

export default function ExploraKdramas() {
  const [kdramas, setKdramas] = useState([]);

  useEffect(() => {
    const kdramasGuardados = JSON.parse(localStorage.getItem('kdramas')) || [];
    const kdramasCombinados = [...kdramasBase, ...kdramasGuardados];
    setKdramas(kdramasCombinados);
  }, []);

  const eliminarKdrama = (titulo) => {
    const kdramasGuardados = JSON.parse(localStorage.getItem('kdramas')) || [];
    const nuevosKdramas = kdramasGuardados.filter(k => k.titulo !== titulo);
    localStorage.setItem('kdramas', JSON.stringify(nuevosKdramas));
    const kdramasCombinados = [...kdramasBase, ...nuevosKdramas];
    setKdramas(kdramasCombinados);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Explora Kdramas</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding gradient-bg">
        {kdramas.map((kdrama, index) => {
          const esPersonalizado = !kdramasBase.some(base => base.titulo === kdrama.titulo);

          return (
            <IonCard key={index} className="hud-card">
              <IonImg
                src={kdrama.portada || '/default.jpg'}
                alt={kdrama.titulo}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
              <div className="hud-card-content" style={{ padding: '1rem' }}>
                <IonCardTitle>{kdrama.titulo}</IonCardTitle>
                <IonCardSubtitle>
                  {esPersonalizado ? '🎯 Agregado por ti' : 'Romance / Drama'}
                </IonCardSubtitle>
                <p style={{ color: '#d0d0d0', marginTop: '0.5rem' }}>{kdrama.sinopsis}</p>

                {esPersonalizado && (
                  <IonButton
                    fill="outline"
                    color="danger"
                    size="small"
                    onClick={() => eliminarKdrama(kdrama.titulo)}
                    style={{ marginTop: '0.8rem' }}
                  >
                    <IonIcon icon={trashBin} slot="start" />
                    Eliminar
                  </IonButton>
                )}
              </div>
            </IonCard>
          );
        })}
      </IonContent>
    </IonPage>
  );
}
