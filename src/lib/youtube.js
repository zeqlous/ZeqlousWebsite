// works with any kind of YouTube link: watch, youtu.be, shorts, embed, live
export const videoId = (url = '') => url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/)?.[1];
export const still = (id, size = 'maxresdefault') => `https://i.ytimg.com/vi/${id}/${size}.jpg`;
