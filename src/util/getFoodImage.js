import emotion1 from './../assets/free-icon-sun-1788911.png'
import emotion2 from './../assets/free-icon-cloudy-1163661.png'
import emotion3 from './../assets/free-icon-night-2007907.png'

export const getFoodImage = (foodId) => {
    switch (foodId) {
        case 1: return emotion1;
        case 2: return emotion2;
        case 3: return emotion3;
        default: return null
    }
} 