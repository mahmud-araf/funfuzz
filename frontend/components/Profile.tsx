"use client";
import useProfile from "@/hooks/useProfile";
import { UserProfile } from "@/types/User_Type";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sriracha } from "@/lib/font";
import useAuth from "@/hooks/useAuth";
import { Story_Response } from "@/types/Story_Type";
import { useRouter } from "next/navigation";
import useStory from "@/hooks/useStory";
import { deleteStoryFiles } from "@/lib/storyUtils";

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState<UserProfile>({
        id: 0,
        name: "",
        email: "",
        phone: "",
        address: "",
        dpURL: "",
        role: "",
        banned: false
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isPasswordChanging, setIsPasswordChanging] = useState(false);
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [stories, setStories] = useState<Story_Response[]>([]);
    const router = useRouter();
    const { getUserStories, deleteStory } = useStory();

    const { getProfile, updateProfile, updateProfilePicture } = useProfile();
    const { change_password } = useAuth();

    useEffect(() => {
        const role = localStorage.getItem("role");
        setIsAdmin(role === "ROLE_ADMIN");
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getProfile();
            console.log(data);
            setProfileData(data || {
                id: 0,
                name: "",
                email: "",
                phone: "",
                address: "",
                dpURL: "",
            });
        };
        fetchData();
    }, []);

    useEffect(() => {
        const fetchStories = async () => {
            try {
                const userStories = await getUserStories();
                setStories(userStories);
            } catch (error) {
                console.error("Error fetching stories:", error);
                toast.error(
                    <div className="flex items-center gap-2">
                        <span>Failed to fetch stories</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                );
            }
        };

        if (!isAdmin) {
            fetchStories();
        }
    }, [isAdmin]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const previewURL = URL.createObjectURL(file);
            setSelectedFile(file);
            if (profileData) {
                setProfileData({ ...profileData, dpURL: previewURL });
            }
        }
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setIsPasswordChanging(false);
    };

    const saveChanges = async () => {
        // Save Profile Changes
        if (isEditing) {
            const res1 = await updateProfile(profileData?.name, profileData?.address, profileData?.phone);
            console.log(res1);

            if (selectedFile) {
                const res2 = await updateProfilePicture(selectedFile, profileData?.id);
                console.log(res2);

                if (res1?.type === "success" && res2?.type === "success") {

                    toast.success(
                        <div className="flex items-center gap-2">
                            <span>Profile Updated Successfully</span>
                        </div>,
                        {
                            position: "bottom-right",
                            autoClose: 3000,
                        }
                    );

                    setTimeout(() => {
                        cancelEditing();
                        window.location.reload();
                    }, 2000);

                    return;
                }
            }

            if (res1?.type === "success") {

                toast.success(
                    <div className="flex items-center gap-2">
                        <span>Profile Updated Successfully</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                );

                setTimeout(() => {
                    cancelEditing();
                    window.location.reload();
                }, 2000);

                return;
            }

            toast.error(
                <div className="flex items-center gap-2">
                    <span>Profile Update Failed. Try Again Later</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
        }
        // Change Password
        else if (isPasswordChanging) {

            const res = await change_password(oldPassword, newPassword);
            console.log(res);

            if (res?.type === "success") {
                toast.success(
                    <div className="flex items-center gap-2">
                        <span>Password Changed Successfully</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                );

                setTimeout(() => {
                    cancelEditing();
                    window.location.reload();
                }, 2000);

                return;
            }

            toast.error(
                <div className="flex items-center gap-2">
                    <span>{res.message}</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );

        }

    };

    const handleViewStory = (storyId: number) => {
        router.push(`/story_telling?id=${storyId}`);
    };

    const handleDeleteStory = async (story: Story_Response) => {
        try {
            // First delete the story from the database
            await deleteStory(story.id);
            
            // Then delete the story files
            await deleteStoryFiles(story);
            
            // Update the stories list
            const updatedStories = stories.filter(s => s.id !== story.id);
            setStories(updatedStories);
            
            toast.success(
                <div className="flex items-center gap-2">
                    <span>Story deleted successfully</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
        } catch (error) {
            console.error("Error deleting story:", error);
            toast.error(
                <div className="flex items-center gap-2">
                    <span>Failed to delete story</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
        }
    };

    return (
        <div className="min-h-screen mt-20 p-2 md:p-5 bg-[var(--third-bg)] rounded-lg shadow-lg">
            <div className="flex flex-col gap-6">
                {/* Profile Section */}
                <div className="flex flex-col md:flex-row lg:w-full gap-6">
                    {/* Left Section: Profile Picture */}
                    <div className={`flex flex-col items-center justify-center md:w-1/3 ${isAdmin ? "bg-[var(--admin-bg-secondary)]" : "bg-gradient-to-br from-[var(--p-bg)] to-[var(--sec-bg)]"} p-8 rounded-2xl shadow-xl transform hover:scale-[1.02] transition-all duration-300`}>
                        <div className="relative group">
                            <div className={`absolute -inset-0.5 ${isAdmin ? "bg-gradient-to-r from-[var(--admin-accent)] to-[var(--admin-accent-hover)]" : "bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)]"} rounded-full opacity-50 group-hover:opacity-100 transition duration-300 blur`}></div>
                            <img
                                src={
                                    selectedFile
                                        ? profileData?.dpURL
                                        : profileData?.dpURL ? `${process.env.NEXT_PUBLIC_ENDPOINT}/${profileData?.dpURL}` : "/default_profile.jpg"
                                }
                                alt="Profile Pic"
                                className={`relative w-36 h-36 md:w-48 md:h-48 lg:w-60 lg:h-60 rounded-full object-cover border-4 ${isAdmin ? "border-[var(--admin-accent)]" : "border-white"} shadow-xl transform group-hover:scale-105 duration-300`}
                            />
                            {isEditing && (
                                <div className="absolute bottom-2 right-2">
                                    <label
                                        htmlFor="file-input"
                                        className={`cursor-pointer ${isAdmin ? "bg-[var(--admin-bg-primary)] text-[var(--admin-accent)] hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)]" : "bg-white text-[var(--button-1)] hover:bg-[var(--button-1)] hover:text-white"} font-bold px-4 py-2 rounded-full text-sm transform hover:scale-110 duration-300 shadow-lg`}
                                    >
                                        Change Photo
                                    </label>
                                    <input
                                        type="file"
                                        id="file-input"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </div>
                            )}
                        </div>
                        <p className={`${sriracha.className} mt-6 text-2xl md:text-3xl font-bold ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-white"} drop-shadow-lg`}>{profileData?.name}</p>
                        <p className={`${isAdmin ? "text-[var(--admin-text-secondary)]" : "text-white/80"} mt-2 text-center`}>{profileData?.email}</p>
                    </div>

                    {/* Right Section: User Info */}
                    <div className={`flex-1 ${isAdmin ? "bg-[var(--admin-bg-secondary)]" : "bg-white"} p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300`}>
                        <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-6 ${isAdmin ? "text-[var(--admin-text-primary)] border-[var(--admin-accent)]" : "text-[var(--sec-bg)] border-[var(--button-2)]"} border-b-2 pb-2`}>
                            {isEditing ? "Edit Profile" : isPasswordChanging ? "Change Password" : "Profile Information"}
                        </h2>

                        {
                            !isPasswordChanging ? (
                                <div className="space-y-6">
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={profileData?.name}
                                            onChange={(e) => {
                                                if (profileData) {
                                                    setProfileData({ ...profileData, name: e.target.value });
                                                }
                                            }}
                                            disabled={!isEditing}
                                            className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 ${
                                                isAdmin 
                                                    ? `${isEditing ? "border-[var(--admin-accent)] focus:ring-[var(--admin-accent)]" : "border-[var(--admin-border)]"} bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)]` 
                                                    : `${isEditing ? "border-[var(--button-2)] focus:ring-[var(--button-2)]" : "border-gray-200"} ${!isEditing && "bg-gray-50"}`
                                            } outline-none`}
                                        />
                                    </div>
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={profileData?.email}
                                            disabled={true}
                                            className={`w-full px-4 py-3 rounded-xl border-2 ${
                                                isAdmin 
                                                    ? "border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-secondary)]"
                                                    : "border-gray-200 bg-gray-50"
                                            }`}
                                        />
                                    </div>
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>Phone</label>
                                        <input
                                            type="text"
                                            name="phone"
                                            value={profileData?.phone}
                                            onChange={(e) => {
                                                if (profileData) {
                                                    setProfileData({ ...profileData, phone: e.target.value });
                                                }
                                            }}
                                            disabled={!isEditing}
                                            className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 ${
                                                isAdmin 
                                                    ? `${isEditing ? "border-[var(--admin-accent)] focus:ring-[var(--admin-accent)]" : "border-[var(--admin-border)]"} bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)]` 
                                                    : `${isEditing ? "border-[var(--button-2)] focus:ring-[var(--button-2)]" : "border-gray-200"} ${!isEditing && "bg-gray-50"}`
                                            } outline-none`}
                                        />
                                    </div>
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={profileData?.address}
                                            onChange={(e) => {
                                                if (profileData) {
                                                    setProfileData({ ...profileData, address: e.target.value });
                                                }
                                            }}
                                            disabled={!isEditing}
                                            className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 ${
                                                isAdmin 
                                                    ? `${isEditing ? "border-[var(--admin-accent)] focus:ring-[var(--admin-accent)]" : "border-[var(--admin-border)]"} bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)]` 
                                                    : `${isEditing ? "border-[var(--button-2)] focus:ring-[var(--button-2)]" : "border-gray-200"} ${!isEditing && "bg-gray-50"}`
                                            } outline-none`}
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>Old Password</label>
                                        <input
                                            type="password"
                                            name="oldPassword"
                                            value={oldPassword}
                                            onChange={(e) => setOldPassword(e.target.value)}
                                            className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 outline-none ${
                                                isAdmin 
                                                    ? "border-[var(--admin-accent)] focus:ring-[var(--admin-accent)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)]"
                                                    : "border-[var(--button-2)] focus:ring-[var(--button-2)]"
                                            }`}
                                        />
                                    </div>
                                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                                        <label className={`block ${isAdmin ? "text-[var(--admin-text-primary)]" : "text-[var(--sec-bg)]"} font-semibold mb-1`}>New Password</label>
                                        <input
                                            type="password"
                                            name="newPassword"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className={`w-full px-4 py-3 rounded-xl border-2 focus:ring-2 outline-none ${
                                                isAdmin 
                                                    ? "border-[var(--admin-accent)] focus:ring-[var(--admin-accent)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)]"
                                                    : "border-[var(--button-2)] focus:ring-[var(--button-2)]"
                                            }`}
                                        />
                                    </div>
                                </div>
                            )
                        }

                        {/* Action Buttons */}
                        <div className="mt-8 flex flex-wrap justify-end gap-4">
                            {isEditing || isPasswordChanging ? (
                                <>
                                    {isEditing && (
                                        <button
                                            onClick={saveChanges}
                                            className={`border-2 ${isAdmin ? "border-[var(--admin-success)] text-[var(--admin-success)]" : "border-green-500 text-green-500"} font-bold bg-transparent hover:bg-transparent text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300`}
                                        >
                                            Save
                                        </button>
                                    )}
                                    {isPasswordChanging && (
                                        <button
                                            onClick={saveChanges}
                                            className={`border-2 ${isAdmin ? "border-[var(--admin-warning)] text-[var(--admin-warning)]" : "border-orange-500 text-orange-500"} font-bold bg-transparent hover:bg-transparent text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300`}
                                        >
                                            Change
                                        </button>
                                    )}
                                    <button
                                        onClick={cancelEditing}
                                        className={`border-2 ${isAdmin ? "border-[var(--admin-error)] text-[var(--admin-error)]" : "border-red-500 text-red-500"} font-bold bg-transparent hover:bg-transparent text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300`}
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                    onClick={() => setIsEditing(true)}
                                    className={`border-2 ${isAdmin ? "border-[var(--admin-accent)] text-[var(--admin-accent)]" : "border-blue-500 text-blue-500"} font-bold bg-transparent hover:bg-transparent text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300`}
                                >
                                    Edit Profile
                                </button>
                                <button
                                    onClick={() => setIsPasswordChanging(true)}
                                    className={`border-2 ${isAdmin ? "border-[var(--admin-warning)] text-[var(--admin-warning)]" : "border-orange-500 text-orange-500"} font-bold bg-transparent hover:bg-transparent text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300`}
                                >
                                    Change Password
                                </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Generated Stories Section - Only for Users */}
                {!isAdmin && (
                    <div className="w-full bg-white p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300">
                        <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-6 text-[var(--sec-bg)] border-[var(--button-2)] border-b-2 pb-2`}>
                            Generated Stories
                        </h2>
                        
                        {stories.length === 0 ? (
                            <p className="text-gray-500 text-center py-4">No stories generated yet</p>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {stories.map((story) => (
                                    <div 
                                        key={story.id}
                                        className="bg-[var(--third-bg)] p-4 flex flex-col justify-between rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                                    >
                                        <h3 className={`${sriracha.className} text-xl font-semibold text-[var(--sec-bg)] mb-3`}>
                                            {story.title}
                                        </h3>
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleViewStory(story.id)}
                                                className="border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-sm px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                                            >
                                                View Story
                                            </button>
                                            <button
                                                onClick={() => handleDeleteStory(story)}
                                                className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-white text-sm px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <ToastContainer />
        </div>
    );
}