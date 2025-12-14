import "./Reviews.css"
import { useState, useEffect } from 'react'

export default function Reviews() {
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments?_limit=3")
            .then(res => res.json())
            .then(data => {
                setReviews(data)
            }
        )
    }, [])
    
    return (
        <div className="reviews-wrapper">
            <h1 className="reviews-title">Reviews</h1>
            <ul className="reviews-list">
            {reviews.map(review => (
                <li className="reviews-list__item" key={review.id}>
                    <strong>{review.email}:</strong> {review.body}
                </li>
            ))}
            </ul>
        </div>
    )
}