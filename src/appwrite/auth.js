import conf from "../conf/conf";
import { Client, Account, ID, Storage } from "appwrite";

export class AuthService {
    client = new Client();
    account;
    storage;
    constructor() {
        this.client
            .setEndpoint(conf.appwriteEndpoint)
            .setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
        this.storage = new Storage(this.client);
    }
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(ID.unique(), email, password, name);
            if (userAccount) {
                //we will call another function
                return this.login({ email, password })
            } else {
                return userAccount;
            }

        }
        catch (error) {
            throw error;
        }
    }
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error;
        }
    }
    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            if (error.code === 401) return null; // return null when not logged in
            throw error; // re-throw other errors
        }
    }
    async logout() {
        try {
            return await this.account.deleteSession('current');
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;