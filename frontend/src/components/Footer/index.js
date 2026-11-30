import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

import styles from './styles';
import Icon from '../Icon';
import { mergeStyles } from '../../helpers';

/**
 * Footer with the contact and cafecito links, plus the logout link when the user is logged in or, otherwise, the privacy policy link (or a link back to the login while on the privacy policy).
 * @param {bool} isBackendOffline if true, the logout link is not displayed
 */
const Footer = ({ isBackendOffline }) => {
  const careersList = useSelector((state) => state.reviews.careersList);
  const sessionId = useSelector((state) => state.session.sessionId);
  const { pathname } = useLocation();

  return (
    <footer style={styles.container}>
      <address style={styles.linkContainer}>
        <Icon name='cafecito' customStyles={styles.icon} />
        <a
          href='https://cafecito.app/ascendente_en_fadu'
          target='_blank'
          rel='noreferrer'
          style={styles.link}
          id='link-footer-cafecito'
        >
          Invitame un cafecito
        </a>

        {sessionId && careersList.length !== 0 && !isBackendOffline ? (
          <Link
            style={mergeStyles([styles.version, styles.pageLink])}
            to={'/logout'}
            id='link-footer-logout'
          >
            Cerrar sesión
          </Link>
        ) : pathname === '/privacidad' ? (
          <Link
            style={mergeStyles([styles.version, styles.pageLink])}
            to={'/login'}
            id='link-footer-back-to-login'
          >
            Volver al login
          </Link>
        ) : (
          <Link
            style={mergeStyles([styles.version, styles.pageLink])}
            to={'/privacidad'}
            id='link-footer-privacy'
          >
            Política de privacidad
          </Link>
        )}
      </address>
      <address style={styles.linkContainer}>
        <Icon name='instagram' customStyles={styles.icon} />
        <a
          href='https://www.instagram.com/ascendente_en_fadu/?hl=es'
          target='_blank'
          rel='noreferrer'
          style={styles.link}
          id='link-footer-ascendente'
        >
          @ascendente_en_fadu
        </a>
        <span style={styles.version}>
          {'Versión v' + process.env.REACT_APP_VERSION}
        </span>
      </address>
    </footer>
  );
};

Footer.propTypes = {
  isBackendOffline: PropTypes.bool,
};
export default Footer;
