import food1 from './../assets/free-icon-sun-1788911.png'
import food2 from './../assets/free-icon-cloudy-1163661.png'
import food3 from './../assets/free-icon-night-2007907.png'

export const getFoodImage = (foodId) => {
    switch (foodId) {
        case 1: return food1;
        case 2: return food2;
        case 3: return food3;
        default: return null
    }
} 