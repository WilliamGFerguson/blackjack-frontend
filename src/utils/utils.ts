const utils = {
   getRandomNumber: (min: number, max: number) => {
      return Math.floor(Math.random() * (max - min + 1) + min);
   },

   wait: (ms: number) => {
      return new Promise(resolve => setTimeout(resolve, ms))
   }
};

export default utils;