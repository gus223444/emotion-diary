import React from 'react'
import './FoodItem.css'
import { getFoodImage } from '../util/getFoodImage'

const FoodItem = ({ foodId, foodName, isSelected, onClick }) => {
    return (
        <div onClick={onClick}
            className={`FoodItem ${isSelected ? `item_on_${foodId}` : ''}`}>
            <img src={getFoodImage(foodId)} alt={foodName} />
            <div>{foodName}</div>
        </div>
    )
}


export default FoodItem