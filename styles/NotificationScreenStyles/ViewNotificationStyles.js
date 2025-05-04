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
});

export default styles;