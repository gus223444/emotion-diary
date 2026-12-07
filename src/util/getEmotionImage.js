import emotion1 from './../assets/free-icon-star-1331244.png'
import emotion2 from './../assets/free-icon-like-4837029.png'
import emotion3 from './../assets/free-icon-expressionless-2341928.png'
import emotion4 from './../assets/free-icon-dislike-1721990.png'
import emotion5 from './../assets/free-icon-letter-x-16083454.png'

export const getEmotionImage=(emotionId)=>{
    switch(emotionId){
        case 1 :return emotion1;
        case 2 :return emotion2;
        case 3 :return emotion3;
        case 4 :return emotion4;
        case 5 :return emotion5;
        default:return null
    }
} 