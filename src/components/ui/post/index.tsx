import type { CommentType } from "../../../types/comment";
import Comment from "../comment";

type PostProps = {
    text: string
    comments: CommentType[]
}

function Post({text, comments}: PostProps) {
    return (
        <div>
            <p>{text}</p>
            {comments.length > 0 ? <ul>{comments.map((comment) => 
                <li><Comment text={comment.text}></Comment></li>)
            }</ul> : <></>}
        </div>
    )
}

export default Post