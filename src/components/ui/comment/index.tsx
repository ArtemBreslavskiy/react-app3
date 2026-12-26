type CommentProps = {
    author?: string
    text: string
}

function Comment({author, text}: CommentProps) {
    return (
        <div>
            {typeof(author) == "string" ? <p className="author-str">{author}</p> : <></>}
            <p className="comment-str">{text}</p>
        </div>
    )
}

export default Comment