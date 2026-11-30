import React from 'react';

import { TitleBanner } from '../../components';
import { CONTACT_EMAIL } from '../../constants/misc';
import styles from './styles';

/**
 * Privacy policy screen, accessible whether the user is logged in or not.
 */
const PrivacyScreen = () => {
  const contactEmailLink = (
    <a href={`mailto:${CONTACT_EMAIL}`} style={styles.link}>
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <>
      <TitleBanner />
      <main style={styles.contentContainer}>
        <h2 style={styles.title}>Política de Privacidad de Reseñas FADU</h2>
        <p style={styles.lastUpdate}>
          Última actualización: 22 de noviembre de 2026
        </p>
        <p style={styles.paragraph}>
          Reseñas FADU (https://reseñasfadu.com.ar) es un sitio donde
          estudiantes publican opiniones sobre cátedras universitarias. Esta
          política explica qué datos recopilamos, cómo los usamos y qué derechos
          tenés sobre ellos.
        </p>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>1. Datos que recopilamos</h3>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              Al iniciar sesión con Google: tu nombre y tu dirección de correo
              electrónico. No accedemos a ningún otro dato de tu cuenta de
              Google.
            </li>
            <li style={styles.listItem}>
              Al publicar una reseña: el contenido, la calificación, el año de
              cursada, la cátedra y tu correo electrónico como autor de la
              reseña.
            </li>
            <li style={styles.listItem}>
              Datos técnicos: cookies necesarias para mantener tu sesión
              iniciada.
            </li>
          </ul>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>2. Cómo usamos los datos</h3>
          <p style={styles.paragraph}>Usamos los datos únicamente para:</p>
          <ul style={styles.list}>
            <li style={styles.listItem}>
              autenticarte e identificarte en el sitio;
            </li>
            <li style={styles.listItem}>asociar cada reseña a su autor;</li>
            <li style={styles.listItem}>prevenir spam y abusos;</li>
            <li style={styles.listItem}>administrar y moderar el sitio.</li>
          </ul>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>
            3. Con quién compartimos los datos
          </h3>
          <p style={styles.paragraph}>
            No vendemos ni compartimos tus datos con terceros, excepto con los
            proveedores de infraestructura necesarios para operar el sitio
            (hosting y almacenamiento de copias de seguridad).
          </p>
          <p style={styles.paragraph}>
            El uso que hacemos de la información recibida de las APIs de Google
            cumple con la{' '}
            <a
              href='https://developers.google.com/terms/api-services-user-data-policy'
              target='_blank'
              rel='noopener noreferrer'
              style={styles.link}
              id='link-privacy-google-policy'
            >
              Política de Datos de Usuario de los Servicios de API de Google
            </a>
            , incluidos los requisitos de Uso Limitado.
          </p>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>4. Almacenamiento y seguridad</h3>
          <p style={styles.paragraph}>
            Los datos se almacenan en nuestra base de datos y en copias de
            seguridad diarias de acceso restringido. El acceso a la
            administración del sitio está limitado a los responsables del
            proyecto.
          </p>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>5. Conservación y eliminación</h3>
          <p style={styles.paragraph}>
            Conservamos las reseñas que publicás, junto con el correo
            electrónico asociado como autor, de forma indefinida. Podés pedir la
            eliminación de tus reseñas y de tus datos personales escribiendo a{' '}
            {contactEmailLink}. También podés revocar el acceso de Reseñas FADU
            a tu cuenta de Google en{' '}
            <a
              href='https://myaccount.google.com/permissions'
              target='_blank'
              rel='noopener noreferrer'
              style={styles.link}
              id='link-privacy-google-permissions'
            >
              https://myaccount.google.com/permissions
            </a>
            .
          </p>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>6. Cambios en esta política</h3>
          <p style={styles.paragraph}>
            Si modificamos esta política, publicaremos la versión actualizada en
            esta página con una nueva fecha.
          </p>
        </section>

        <section style={styles.section}>
          <h3 style={styles.sectionTitle}>7. Contacto</h3>
          <p style={styles.paragraph}>
            Para consultas sobre privacidad: {contactEmailLink}
          </p>
        </section>
      </main>
    </>
  );
};

export default PrivacyScreen;
