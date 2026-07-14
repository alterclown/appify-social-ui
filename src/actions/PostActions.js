import axios from "axios";
import { API_SERVER } from "../constants/ServerConfig";

export default class PostActions {
    /**
     * POST: Create Post
     */
    static createPost(payload) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts`,
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: payload
        });
    }

    /**
     * GET: Get Main Feed
     */
    static getMainFeed(params = {}) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts`,
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            },
            params: params // Supports pagination/limit queries if needed
        });
    }

    /**
     * POST: Toggle Like on Post
     */
    static toggleLikeOnPost(postId) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts/${postId}/like`,
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }

    /**
     * GET: Get Post Engagement (Likers)
     */
    static getPostEngagement(postId) {
        const token = localStorage.getItem("access_token");
        return axios({
            url: `${API_SERVER}/posts/${postId}/likes`,
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
    }
}