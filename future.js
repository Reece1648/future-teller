const randomNumOfLen = length => {
     return Math.floor(Math.random() * length);
}

const getRandomFutureDate = daysAhead => {
    const now = new Date().getTime();
    const future = now + daysAhead * 24 * 60 * 60 * 1000;
    const randomTime = now + Math.random() * (future - now);
    return new Date(randomTime).toLocaleDateString();
}

const getRandomPerson = () => {
    const people = ["Mother", "Father", "Brother", "Grandmother", "Grandmother", "Aunt", "Uncle", "Cousin", "Niece", "Nephew", "Partner", "Friend"]
    const person = people[randomNumOfLen(people.length)]
    return person
}




console.log(getRandomFutureDate(3));
console.log(getRandomPerson());













const generateJoke = () => {
    



}