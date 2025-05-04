import { StyleSheet } from 'react-native';
import Colors from '../../themes/colors';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const styles = StyleSheet.create({
    mainBG: {
        flex: 1,
        backgroundColor: Colors.bgprimary,
        paddingTop: wp("1.5%"),
        paddingHorizontal: wp("6%"),
    },
    inputUI: {
        position: 'absolute',
        bottom: '11%',
    },
    bottomUI: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
    }
});

export default styles;