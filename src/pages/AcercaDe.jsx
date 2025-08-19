import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonCard,
  IonImg,
  IonCardTitle,
  IonCardSubtitle
} from '@ionic/react';

export default function AcercaDe() {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Sobre PanKdrama🐼</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonCard className="hud-card">
          <IonImg src="/propuestalabo.jpg" alt="Acerca de PanKdrama" />
          <div className="hud-card-content">
            <IonCardTitle>¿Qué es PanKdrama?🐼</IonCardTitle>
            <IonCardSubtitle>Tu mundo hacia el mundo de los kdramas</IonCardSubtitle>
            <p>
              PanKdrama no solo es una simple app, sino que aqui te muestra lo maravilloso que son los kdramas y cuales podrias ver por primera vez.
            </p>
            <p>
                Los Doramas son series Coreanas, Chinas, Japonesas, Tailandesas, tiene gran variedad el mundo de los doramas 
            </p>
            <p>
              Este proyecto nació como parte de una evaluación académica.
            </p>
            <p className="glow-text">
              Bienvenido a PanKdrama.
            </p>
          </div>
        </IonCard>
      </IonContent>
    </IonPage>
  );
}
