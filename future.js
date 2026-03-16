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
    const people = ["You", "Mother", "Father", "Brother", "Grandmother", "Grandmother", "Aunt", "Uncle", "Cousin", "Niece", "Nephew", "Partner", "Friend"]
    const person = people[randomNumOfLen(people.length)]
    return person
}

const getRandomEvent = () => {
    const events = ["move to a new home or city", 
                    "meet a new romantic interest",
                    "attend an important social event",
                    "receive a financial windfall",
                    "experience a personal achievement",
                    "face a minor accident or setback",
                    "make a new close friend",
                    "offer unexpected guidance",
                    "start a new hobby or project",
                    "travel for work or leisure",
                    "experience health changes",
                    "introduce a major workplace change",
                    "receive unexpected news from the past",
                    "discover a new talent or skill",
                    "start a business or side project",
                    "have a reunion with a family member",
                    "celebrate an academic achievement",
                    "present a surprising opportunity",
                    "make peace or resolve a past conflict",
                    "experience an unexpected joy or surprise"]
    const pickedEvent = events[randomNumOfLen(events.length)]
    return pickedEvent;
}



const generateJoke = () => {
    const person =getRandomPerson();
    if (person === "You") {
        console.log(`On ${getRandomFutureDate(365)} ${person} will ${getRandomEvent()}.`)
    } else { 
        console.log(`On ${getRandomFutureDate(365)} your ${person} will ${getRandomEvent()}.`)

    }
}

generateJoke();