import axios from "axios";
import { API_SERVER } from "../constants/ServerConfig";

export default class CommentActions {
    /**
     * POST: Add Comment to Post
     */
    static addCommentToPost(postId, payload) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts/${postId}/comments`,
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: payload
        });
    }

    /**
     * GET: Get Comments for Post
     */
    static getCommentsForPost(postId) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts/${postId}/comments`,
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    /**
     * POST: Toggle Like on Comment
     */
    static toggleLikeOnComment(commentId) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/comments/${commentId}/like`,
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    /**
     * GET: Get Comment Engagement (Likers)
     */
    static getCommentEngagement(commentId) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/comments/${commentId}/likes`,
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
}