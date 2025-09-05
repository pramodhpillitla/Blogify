import React, { useEffect, useState } from "react";
import authService from '../appwrite/auth';
import { Link } from 'react-router-dom';
import appwriteService from '../appwrite/config';

export default function PostCard({ $id, title, featuredImage }) {
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
  if (featuredImage) {
    console.log("featuredImage from DB:", featuredImage);

    const url = appwriteService.getFileView(featuredImage);
    console.log("Generated preview URL:", url);

    setPreviewUrl(url.toString());
  }
}, [featuredImage]);

    return (
        <div>
            <Link to={`/post/${$id}`}>
                <div className="w-full bg-gray-100 rounded-xl p-4 ">
                    <div className="w-full justify-center mb-4">
                        {previewUrl ? (
                            <img src={previewUrl} alt={title} className="rounded-xl" />
                        ) : (
                            <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
                                No image
                            </div>
                        )}

                    </div>
                    <h2 className="text-xl font-bold">{title}</h2>
                </div>
            </Link>
        </div>
    );
}
