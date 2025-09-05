import { MMKV } from 'react-native-mmkv';

export const imageSlidersStorage = new MMKV();

export const setImageSliders = (sliders) => {
  imageSlidersStorage.set('image_sliders', JSON.stringify(sliders));
};

export const getImageSliders = () => {
  const data = imageSlidersStorage.getString('image_sliders');
  return data ? JSON.parse(data) : [];
};

export const clearImageSliders = () => {
  imageSlidersStorage.delete('image_sliders');
};
