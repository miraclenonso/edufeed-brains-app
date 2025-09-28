import { StyleSheet, Text, View, Image, Pressable, FlatList, ActivityIndicator, Animated, TouchableWithoutFeedback } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../../../themes/colors';
import Fonts from '../../../../themes/font';
import ShimmerLoading from './ShimmerLoading';
import supabase from '../../../../supabase/supabase';
import NetInfo from '@react-native-community/netinfo';
import { getUserData } from '../../../../storage/userData';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const Notification = ({ navigation }) => {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [readNotificationIds, setReadNotificationIds] = useState([]);
  const pageSize = 10;
  const [userId, setUserId] = useState(null);
  const [readsLoaded, setReadsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);


  // ✅ FOR UPDATING TIME AFTER NOTIFICATION BELL IS BEING CLICKED
  const markNotificationScreenOpened = async (userId) => {
    await supabase
      .from('notification_opens')
      .upsert(
        {
          user_id: userId,
          last_opened: new Date().toISOString(),
        },
        { onConflict: ['user_id'] } // 🔁 Update if exists
      );
  };  

  // ✅ Load user ID from MMKV Storage
  useEffect(() => {
    let unsubscribe;

    const checkConnectionAndLoad = async () => {
      const netState = await NetInfo.fetch();
      if (!netState.isConnected) {
        console.warn("🚫 No internet connection");
        setInitialLoading(true);
        return;
      }

      try {
        const localData = getUserData(); // Already parsed JSON
        if (localData) {
          setUserId(localData.id);
          await fetchReadNotifications(localData.id);
          await fetchNotifications(0);

          // ✅ New logic: mark all as read if it's a new user
          if (readNotificationIds.length === 0) {
            const { data: allNotif, error: notifErr } = await supabase
              .from('notifications')
              .select('id');

            if (notifErr) {
              console.error("❌ Failed to fetch all notifications:", notifErr.message);
            } else if (allNotif && allNotif.length > 0) {
              const readEntries = allNotif.map(n => ({
                user_id: localData.id,
                notification_id: n.id,
              }));

              const { error: insertError } = await supabase
                .from('notification_reads')
                .insert(readEntries);

              if (insertError) {
                console.error("❌ Bulk insert failed:", insertError.message);
              } else {
                setReadNotificationIds(readEntries.map(entry => entry.notification_id));
                console.log("✅ First time: marked all as read");
              }
            }
          }
          setInitialLoading(false);
        }
      } catch (err) {
        console.error("❌ Error in notification useEffect:", err.message);
      }
    };

    checkConnectionAndLoad();

    // ✅ Listen for internet reconnection
    unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        console.log("✅ Internet restored, refetching...");
        checkConnectionAndLoad();
      }
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (userId) {
        markNotificationScreenOpened(userId); // ✅ Now runs only when screen is visible
      }
   }, [userId])
  );

  // ✅ Fetch already read notifications for this user
  const fetchReadNotifications = async (uid) => {
    const { data, error } = await supabase
      .from('notification_reads')
      .select('notification_id')
      .eq('user_id', uid);

    if (!error && data) {
      const readIds = data.map(item => item.notification_id);
      setReadNotificationIds(readIds);
    }
  };

  // ✅ Fetch paginated notifications
  const fetchNotifications = async (pageNumber) => {
    if (!hasMore && pageNumber !== 0) return;

    setLoading(true);
    const from = pageNumber * pageSize;
    const to = from + pageSize - 1;

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false })
      .range(from, to);

    if (!error && data) {
      if (data.length < pageSize) setHasMore(false);
      setNotifications(prev => {
        const newData = pageNumber === 0 ? data : [...prev, ...data];
        // Remove duplicates by id
        return newData.filter((item, index, self) => 
          index === self.findIndex(t => t.id === item.id)
        );
      });
    } else {
      console.error("❌ Error fetching notifications:", error?.message);
    }
    setLoading(false);
  };

  const handleLoadMore = () => {
    if (hasMore && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchNotifications(nextPage);
    }
  };

  // ✅ When user clicks a notification
  const markAsRead = async (notifId) => {
    if (!userId || !notifId) return;
  
    if (!readNotificationIds.includes(notifId)) {
      const { error } = await supabase
        .from('notification_reads') // ✅ corrected table name
        .insert([{ user_id: userId, notification_id: notifId }]);
  
      if (!error) {
        setReadNotificationIds(prev => [...prev, notifId]);
      } else {
        console.error("❌ Error marking as read:", error.message);
      }
    }
  };  

  const renderItem = ({ item }) => {
    const scaleAnim = new Animated.Value(1);
    const isRead = readNotificationIds.includes(item.id);

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.97,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    };

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableWithoutFeedback
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={async () => {
            navigation.navigate("ViewNotificationScreen", {
              title: item.title,
              message: item.message,
              image_url: item.image_url,
              created_at: item.created_at,
            });
            await markAsRead(item.id); // ✅ Mark as read
          }}
        >
          <View style={styles.notificationUI}>
            <View>
              <Image style={styles.notificationIcon} source={{ uri: item.icon_url || "https://iili.io/JZOfiLx.jpg" }} />
            </View>
            <View style={styles.allwrapUI}>
              <View style={styles.titleUI}>
                <Text numberOfLines={1} ellipsizeMode="tail" style={styles.titleTxt}>{item.title}</Text>
                {!isRead && <View style={styles.dot}><Text>.</Text></View>}
              </View>
              <View style={styles.descriptionUI}>
                <Text style={styles.descriptionTxt} numberOfLines={2}>{item.message}</Text>
              </View>
              <View style={styles.timeUI}>
                <Image style={styles.timeIcon} source={require("../../../../assets/images/PracticeIcons/clock-icon.png")} />
                <Text style={styles.timeTxt}>{dayjs(item.created_at).fromNow()}</Text>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Animated.View>
    );
  };

  return (
    <View style={styles.mainBG}>
      {initialLoading ? (
        <ShimmerLoading />
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ gap: hp('2%'), paddingBottom: hp('3%') }}
          showsVerticalScrollIndicator={false}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={() =>
            hasMore && page > 0 && loading && (
              <View style={{ padding: 10 }}>
                <ActivityIndicator size="small" color={Colors.fontprimary} />
              </View>
            )
          }
        />
      )}
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  notificationUI: {
    backgroundColor: 'white',
    width: wp("88%"),
    borderRadius: 20,
    display: 'flex',
    flexDirection: 'row',
    overflow: 'hidden',
    padding: wp("2.5%"),
  },
  mainBG: {
    flex: 1,
    alignItems: 'center',
    marginTop: "8%",
  },
  notificationIcon: {
    width: wp("8.5%"),
    height: wp("8.5%"),
    borderRadius: 50,
  },
  titleTxt: {
    color: Colors.fontprimary,
    fontFamily: Fonts.primary,
    fontSize: wp("4.3%"),
    opacity: 0.9,
    width: wp("60%"),
  },
  descriptionTxt: {
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    fontSize: wp("3.5%"),
    width: wp("68%"),
  },
  timeTxt: {
    color: Colors.fontprimary,
    fontFamily: Fonts.secondary,
    fontSize: wp("3.5%"),
    opacity: 0.6,
    marginLeft: 4,
  },
  timeUI: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  timeIcon: {
    width: wp("3.5%"),
    height: wp("3.5%"),
    resizeMode: 'contain',
    opacity: 0.6,
    tintColor: Colors.fontsecondary,
  },
  titleUI: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    backgroundColor: '#E53935',
    width: wp("2%"),
    height: wp("2%"),
    borderRadius: 20,
    marginLeft: 7,
    marginTop: 2.5,
  },
  allwrapUI: {
    marginLeft: 5,
  },
  descriptionUI: {
    paddingRight: "4%",
  },
});
