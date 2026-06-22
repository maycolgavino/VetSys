import axios from 'axios';

class AuthService {
    constructor() {
        this.api = axios.create({
            baseURL: '/api/',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });
    }

    async login(credentials) {
        const response = await this.api.post('login', credentials);
        if (response.data.token) {
            localStorage.setItem('auth_token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    }

    async logout() {
        const token = localStorage.getItem('auth_token');
        if (token) {
            await this.api.post('logout', {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
        }
    }

    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }

    isAuthenticated() {
        return !!localStorage.getItem('auth_token');
    }
}

export default new AuthService();
