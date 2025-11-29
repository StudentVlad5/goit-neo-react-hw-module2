export const saveToLocalStorage = data => {
  return window.localStorage.setItem('data', JSON.stringify(data));
};
export const readFromLocalStorage = () => {
  return window.localStorage.getItem('data');
};
