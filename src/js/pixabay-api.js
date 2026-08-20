import axios from 'axios';

const API_URL = 'https://pixabay.com/api/';
const API_KEY = '57215943';

export function getImagesByQuery(query) {
  return axios.get(API_URL, {
    params: {
      key: API_KEY,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: true,
    },
  });
}