import { StyleSheet } from 'react-native'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Fonts from '../../themes/font';
import Colors from '../../themes/colors';

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: Colors.bgprimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginTop: hp('5%'),
    alignItems: 'center',
  },
  button1: {
    width: wp('85%'),
    height: hp('7.5%'),
    borderRadius: 15,
    overflow: 'hidden',
  },
  buttonBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: wp('6.5%'),
    height: hp('6.5%'),
    tintColor: Colors.fontsecondary,
    resizeMode: 'contain',
  },
  selectContainer: {
    backgroundColor: Colors.bgsecondary,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('85%'),
    height: hp('7.5%'),
    borderRadius: 40,
    paddingHorizontal: 15,
    borderWidth: 1,
    marginBottom: hp('3.5%'),
    justifyContent: 'space-between',
  },
  txt: {
    fontFamily: Fonts.secondary,
    fontSize: wp('4.5%'),
    color: Colors.fontsecondary,
  },
});


export default styles;