import Colors from '../../constants/colors';
import { Fonts } from '../../fonts';

const styles = {
  contentContainer: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    padding: '18px 0px',
    gap: '12px',
    overflowY: 'auto',
    overflowWrap: 'anywhere',
  },
  title: {
    color: Colors.lightGray,
    fontSize: 22,
    fontFamily: Fonts.extraBold,
  },
  lastUpdate: {
    color: Colors.gray,
    fontSize: 14,
    fontFamily: Fonts.light,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '8px',
  },
  sectionTitle: {
    color: Colors.bannerText,
    fontSize: 18,
    fontFamily: Fonts.semiBold,
    fontWeight: 'normal',
    margin: 0,
  },
  paragraph: {
    color: Colors.lightGray,
    fontSize: 16,
    fontFamily: Fonts.light,
    lineHeight: 1.5,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    paddingLeft: '20px',
    listStyleType: 'disc',
  },
  listItem: {
    color: Colors.lightGray,
    fontSize: 16,
    fontFamily: Fonts.light,
    lineHeight: 1.5,
  },
  link: {
    color: Colors.lightGray,
  },
};

export default styles;
