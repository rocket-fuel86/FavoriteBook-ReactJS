import "./Author.css"

export default function Author({ author }) {
    return (
        <>
            <p className="author"><strong>Author: </strong>{ author }</p>
        </>
    )
}