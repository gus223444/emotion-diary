import React from 'react'
import './Viewer.css'
import { emotionList, foodList } from '../util/constants'
import { getEmotionImage } from '../util/getEmotionImage'
import { getFoodImage } from '../util/getFoodImage'
const Viewer = ({ emotionId, content, foodId }) => {

    const emotionItem = emotionList.find(
        (item) => String(item.emotionId) == String(emotionId)
    )
    const foodItem = foodList.find(
        (item) => String(item.foodId) == String(foodId)
    )
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>오늘의 식단</h4>
                <div className='image'>
                <div className={`emotion-img-wrapper img-${emotionId}`}>
                    <img src={getEmotionImage(emotionId)} alt={emotionItem.emotionName} />
                    <div>
                        {emotionItem.emotionName}
                    </div>
                </div>
                <div className={`food-img-wrapper img-${foodId}`}>
                    <img src={getFoodImage(foodId)} alt={foodItem.foodName}/>
                    <div>
                        {foodItem.foodName}
                    </div>
                </div>
                </div>
            </section>
            <section className="content-section">
                <h4>오늘의 일기</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer