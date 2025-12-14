import "./Description.css"

export default function Description({ description }) {
    return (
        <>
            <p className="description"><strong>Description: </strong>{ description }</p>
        </>
    )
}