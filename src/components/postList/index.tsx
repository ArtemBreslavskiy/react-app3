import { useState } from "react"
import type { PostType } from "../../types/post"
import Post from "../ui/post"

function PostList() {
    const [posts, setPosts] = useState<PostType[]>([])
    
}