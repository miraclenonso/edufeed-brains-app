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
  header: {
    marginBottom: hp('6%'),
  },
  headerText: {
    fontSize: wp('7%'),
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
  },
  inputContainer: {
    width: wp('85%'),
    marginBottom: hp('3.5%'),
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.fontprimary,
    height: hp('7.5%'),
    borderRadius: 40,
    paddingHorizontal: 15,
    fontFamily: Fonts.secondary,
    backgroundColor: Colors.bgsecondary,
    fontSize: wp('4.5%'),
    color: Colors.fontprimary,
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

  //STYLE FOR THE BOTTOM SHEET

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  bottomSheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
    alignItems: "center",
  },
  dragHandle: {
    width: 50,
    height: 5,
    backgroundColor: "#ccc",
    borderRadius: 5,
    alignSelf: "center",
    marginBottom: 10,
  },
  option: {
    paddingVertical: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    width: "100%",
  },
  optionText: {
    fontSize: 16,
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
  },
  
});


export default styles;