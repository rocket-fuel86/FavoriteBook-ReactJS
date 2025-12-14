import "./Genre.css"

export default function Genre({ genre }) {
    return (
        <>
            <p className="genre"><strong>Genre: </strong>{ genre }</p>
        </>
    )
}