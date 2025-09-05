import { MMKV } from 'react-native-mmkv';

export const userDataStorage = new MMKV();

export const setUserData = (user) => {
  userDataStorage.set('user_data', JSON.stringify(user));
};

export const getUserData = () => {
  const data = userDataStorage.getString('user_data');
  return data ? JSON.parse(data) : null;
};

export const clearUserData = () => {
  userDataStorage.delete('user_data');
};
