import { Client,ID,Databases,Storage,Query } from "appwrite";
import conf  from "../conf/conf.js";


class Service{
    client = new Client();
    databases ;
    bucket;
    constructor(){
        this.client
            .setEndpoint(conf.appwriteEndpoint)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
        
    }
    async createPost({title,content,slug,featuredImage,status,userId}){
        try{
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    status,
                    featuredImage,
                    userId,
                }

            );
        }catch(error){
            console.log("Error in app write config.js file(create) : "+error )
        }
    }
    async updatePost(slug,{title,content,featuredImage,status}){
        try{
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug,
                {
                    title,
                    content,
                    status,
                    featuredImage,
                }
            );
        }catch(error){
            console.log("Error in app write config.js file(update) : "+error )
        }
    }
    async deletePost(slug){
        try{
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
            return true;
        }catch(error){
            console.log("Error in app write config.js file(delete) : "+error )
            return false;
        }
    }   
    async getPost(slug){
        try{
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                slug
            );
            return true;
        }
        catch(error){
            console.log("Error in app write config.js file(getPost) : "+error );
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status","active")]){
        try{
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteCollectionId,
                // [
                //     Query.equal("status","active")
                // ]
                queries,
                100,
                0
                 
            )

        }catch(error){
            console.log("Error in app write config.js file(getPosts) : "+error );
            return false;
        }
    }
    async uploadFile(file){
        try{
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            );
        }catch(error){
            console.log("Error in app write config.js file(uploadImage) : "+error );
            return false;
        }
    }
    async deleteFile(fileId){
        try{
            return await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            );
        }catch(error){
            console.log("Error in app write config.js file(deleteFile) : "+error );
            return false;
        }
    }   
    // async getFilePreview(fileId){
    //     try{
    //         return await this.bucket.getFilePreview(
    //             conf.appwriteBucketId,
    //             fileId
    //         );
    //     }catch(error){
    //         console.log("Error in app write config.js file(getFilePreview) : "+error );
    //         return false;
    //     }
    // }
    getFileView(fileId) {
    try {
        return this.bucket.getFileView(
            conf.appwriteBucketId,
            fileId
        );
    } catch (error) {
        console.log("Error in app write config.js file(getFilePreview) : " + error);
        return null;
    }
}

    showFilePreview(fileId) {
    try {
        if (!fileId) {
            console.warn("No fileId provided to showFilePreview");
            return null;
        }
        return this.bucket.getFileView(conf.appwriteBucketId, fileId);
    } catch (error) {
        console.error("Error generating file preview:", error);
        return null;
    }
}






};

const appwriteService = new Service();
export default appwriteService;