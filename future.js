const randomNumOfLen = length => {
     return Math.floor(Math.random() * (length + 1));
}

const getRandomFutureDate = daysAhead => {
    const now = new Date().getTime();
    const future = now + daysAhead * 24 * 60 * 60 * 1000;
    const randomTime = now + Math.random() * (future - now);
    return new Date(randomTime).toLocaleDateString();
}



console.log(getRandomFutureDate(3));













const generateJoke = () => {
    



}