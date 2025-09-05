import React, { useCallback } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "..";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react"; // 🟢 Added import for useState and useEffect

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const [preview, setPreview] = useState(null);
    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);

    // 🟢 CORRECTED: Use a dedicated effect to load the existing image.
    useEffect(() => {
        const loadPreview = async () => {
            if (post?.featuredImage) {
                try {
                    const url = await appwriteService.getFilePreview(post.featuredImage);
                    if (url) {
                        setPreview(url.href);
                    }
                } catch (error) {
                    console.error("Failed to load existing image preview:", error);
                    setPreview(null);
                }
            }
        };

        loadPreview();
    }, [post]); // The effect depends on the 'post' object.

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };
    
    const submit = async (data) => {
        let fileId = post?.featuredImage;

        if (data.image && data.image[0]) {
            const file = await appwriteService.uploadFile(data.image[0]);
            if (file) {
                if (post?.featuredImage) {
                    await appwriteService.deleteFile(post.featuredImage);
                }
                fileId = file.$id;
            }
        }

        if (post) {
            const dbPost = await appwriteService.updatePost(post.$id, {
                ...data,
                featuredImage: fileId,
            });
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        } else {
            const dbPost = await appwriteService.createPost({
                ...data,
                userId: userData.$id,
                featuredImage: fileId,
            });
            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        return "";
    }, []);

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                    onChange={(e) => {
                        handleImageChange(e);
                        register("image").onChange(e);
                    }}
                />
                {preview && (
                    <div className="w-full mb-4">
                        <img
                            src={preview}
                            alt={post?.title || "Preview"}
                            className="rounded-lg"
                        />
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    );
}

// import React, { useCallback } from "react";
// import { useForm } from "react-hook-form";
// import { Button, Input, RTE, Select } from "..";
// import appwriteService from "../../appwrite/config";
// import { useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { useState } from "react";
// import { useEffect } from "react";

// export default function PostForm({ post }) {
//     const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
//         defaultValues: {
//             title: post?.title || "",
//             slug: post?.$id || "",
//             content: post?.content || "",
//             status: post?.status || "active",
//         },
//     });
//     const [preview, setPreview] = useState(null);
//     useEffect(() => {
//         if (post?.featuredImage) {
//             appwriteService.getFilePreview(post.featuredImage)
//                 .then(url => {
//                     if (url) {
//                         setPreview(url.href);
//                     }
//                 })
//                 .catch(error => {
//                     console.error("Failed to load existing image preview:", error);
//                     setPreview(null);
//                 });
//         }
//     }, [post]);

//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setPreview(URL.createObjectURL(file));
//         }
//     };


//     const navigate = useNavigate();
//     const userData = useSelector((state) => state.auth.userData);

//     const submit = async (data) => {
//         let fileId = post?.featuredImage;

//         if (data.image && data.image[0]) {
//             const file = await appwriteService.uploadFile(data.image[0]);
//             if (file) {

//                 if (post?.featuredImage) {
//                     await appwriteService.deleteFile(post.featuredImage);
//                 }
//                 fileId = file.$id;
//             }
//         }

//         if (post) {
//             const dbPost = await appwriteService.updatePost(post.$id, {
//                 ...data,
//                 featuredImage: fileId,
//             });

//             if (dbPost) {
//                 navigate(`/post/${dbPost.$id}`);
//             }
//         } else {
//             const dbPost = await appwriteService.createPost({
//                 ...data,
//                 userId: userData.$id,
//                 featuredImage: fileId,
//             });

//             if (dbPost) {
//                 navigate(`/post/${dbPost.$id}`);
//             }
//         }
//     };


//     const slugTransform = useCallback((value) => {
//         if (value && typeof value === "string")
//             return value
//                 .trim()
//                 .toLowerCase()
//                 .replace(/[^a-zA-Z\d\s]+/g, "-")
//                 .replace(/\s/g, "-");

//         return "";
//     }, []);

//     React.useEffect(() => {
//         const subscription = watch((value, { name }) => {
//             if (name === "title") {
//                 setValue("slug", slugTransform(value.title), { shouldValidate: true });
//             }
//         });

//         return () => subscription.unsubscribe();
//     }, [watch, slugTransform, setValue]);

//     return (
//         <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
//             <div className="w-2/3 px-2">
//                 <Input
//                     label="Title :"
//                     placeholder="Title"
//                     className="mb-4"
//                     {...register("title", { required: true })}
//                 />
//                 <Input
//                     label="Slug :"
//                     placeholder="Slug"
//                     className="mb-4"
//                     {...register("slug", { required: true })}
//                     onInput={(e) => {
//                         setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
//                     }}
//                 />
//                 <RTE label="Content :" name="content" control={control} defaultValue={getValues("content")} />
//             </div>
//             <div className="w-1/3 px-2">
//                 <Input
//                     label="Featured Image :"
//                     type="file"
//                     className="mb-4"
//                     accept="image/png, image/jpg, image/jpeg, image/gif"
//                     {...register("image", { required: !post })}
//                     onChange={(e) => {
//                         handleImageChange(e);
//                         register("image").onChange(e);
//                     }}
//                 />
//                 {preview && (
//                     <div className="w-full mb-4">
//                         <img
//                             src={preview}
//                             alt={post?.title || "Preview"}
//                             className="rounded-lg"
//                         />
//                     </div>
//                 )}
//                 <Select
//                     options={["active", "inactive"]}
//                     label="Status"
//                     className="mb-4"
//                     {...register("status", { required: true })}
//                 />
//                 <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full">
//                     {post ? "Update" : "Submit"}
//                 </Button>
//             </div>
//         </form>
//     );
// }