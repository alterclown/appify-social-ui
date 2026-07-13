import axios from "axios";
import { API_SERVER } from "../constants/ServerConfig";

export default class AuthActions {
    /**
     * POST: Register User
     */
    static registerUser(payload, history) {
        return axios({
            url: `${API_SERVER}/auth/register/`,
            method: "POST",
            data: payload
        }).then((response) => {
            if (history) history.push("/login");
            return response;
        });
    }

    /**
     * POST: Login User
     */
    static loginUser(payload, history) {
        return axios({
            url: `${API_SERVER}/auth/login/`,
            method: "POST",
            data: payload
        }).then((response) => {
            if (response.data && response.data.access_token) {
                localStorage.setItem("authToken", response.data.access_token);
            }
            if (history) history.push("/feed");
            return response;
        });
    }

    /**
     * GET: Get My Profile
     */
    static getMyProfile(directToken = null) {
    const token = directToken || localStorage.getItem("access_token");
    
    return axios({
        url: `${API_SERVER}/auth/me`, // Removed the trailing slash to match your curl blueprint
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}
}