"use client";
import useProfile from "@/hooks/useProfile";
import { UserProfile } from "@/types/User_Type";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { sriracha } from "@/lib/font";
import useAuth from "@/hooks/useAuth";

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState<UserProfile>({
        id: 0,
        name: "",
        email: "",
        phone: "",
        address: "",
        dpURL: "",
    });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isPasswordChanging, setIsPasswordChanging] = useState(false);
    const [oldPassword, setOldPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const { getProfile, updateProfile, updateProfilePicture } = useProfile();
    const { change_password } = useAuth();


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

    return (
        <div className="min-h-screen flex flex-col md:flex-row p-2 md:p-5 bg-gray-100 rounded-lg shadow-lg">
            {/* Left Section: Profile Picture */}
            <div className="flex flex-col items-center justify-center md:w-1/3 bg-[var(--sec-bg)] p-4 rounded-lg">
                <div className="relative">
                    <img
                        src={
                            selectedFile
                                ? profileData?.dpURL
                                : profileData?.dpURL ? `${process.env.NEXT_PUBLIC_ENDPOINT}/${profileData?.dpURL}` : "/default_profile.jpg"
                        }
                        alt="Profile Pic"
                        className="w-36 h-36 md:w-60 md:h-60 rounded-full object-cover border-2 border-gray-300"
                    />
                    {isEditing && (
                        <div className="absolute bottom-2 right-2">
                            <label
                                htmlFor="file-input"
                                className="cursor-pointer  text-white font-bold bg-blue-500 hover:bg-white hover:text-blue-500 px-3 py-1 rounded-lg text-sm transform hover:scale-110 duration-300"
                            >
                                Edit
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
                <p className={`${sriracha.className} mt-4 md:mt-6 text-lg md:text-2xl font-semibold text-white`}>{profileData?.name}</p>
            </div>

            {/* Right Section: User Info */}

            <div className="flex-1 bg-white p-9 rounded-lg shadow-md mt-4 md:mt-0 md:ml-6">
                <h2 className="text-2xl font-bold mb-4 text-gray-700">
                    {isEditing ? "Edit Profile" : isPasswordChanging ? "Change Password" : "Profile"}
                </h2>

                {
                    !isPasswordChanging ? (
                        <div className="space-y-5">
                            <div>
                                <label className="block text-gray-600">Name</label>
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
                                    className={`w-full px-4 py-2 mt-1 rounded-lg border ${isEditing ? "border-blue-500" : "border-gray-300"
                                        }`}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-600">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData?.email}
                                    disabled={true}
                                    className={`w-full px-4 py-2 mt-1 rounded-lg border border-gray-300`}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-600">Phone</label>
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
                                    className={`w-full px-4 py-2 mt-1 rounded-lg border ${isEditing ? "border-blue-500" : "border-gray-300"
                                        }`}
                                />
                            </div>
                            <div>
                                <label className="block text-gray-600">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={profileData?.address}
                                    onChange={(e) => {
                                        if (profileData) {
                                            setProfileData({ ...profileData, address: e.target.value });
                                        }
                                    }
                                    }
                                    disabled={!isEditing}
                                    className={`w-full px-4 py-2 mt-1 rounded-lg border ${isEditing ? "border-blue-500" : "border-gray-300"
                                        }`}
                                />
                            </div>
                        </div>
                    ) :
                        (
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-gray-600">Old Password</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={oldPassword}
                                        onChange={(e) => setOldPassword(e.target.value)}
                                        disabled={!isPasswordChanging}
                                        className={`w-full px-4 py-2 mt-1 rounded-lg border ${isPasswordChanging ? "border-blue-500" : "border-gray-300"
                                            }`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-600">New Password</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        disabled={!isPasswordChanging}
                                        className={`w-full px-4 py-2 mt-1 rounded-lg border ${isPasswordChanging ? "border-blue-500" : "border-gray-300"
                                            }`}
                                    />
                                </div>
                            </div>

                        )

                }


                {/* Edit / Save Buttons */}
                <div className="mt-6 flex justify-end space-x-4">
                    {isEditing || isPasswordChanging ? (
                        <>
                            {
                                isEditing && (
                                    <button
                                        onClick={saveChanges}
                                        className="border-2 border-green-500 text-green-500 font-bold bg-transparent hover:bg-transparent hover:text-green-500 text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                                    >
                                        Save
                                    </button>
                                )
                            }
                            {
                                isPasswordChanging && (
                                    <button
                                        onClick={saveChanges}
                                        className="border-2 border-orange-500 text-orange-500 font-bold bg-transparent hover:bg-transparent hover:text-orange-500 text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                                    >
                                        Change
                                    </button>
                                )
                            }
                            <button
                                onClick={cancelEditing}
                                className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-transparent hover:text-red-500 text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                            >
                                Cancel
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="border-2 border-blue-500 text-blue-500 font-bold bg-transparent hover:bg-transparent hover:text-blue-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                            >
                                Edit Profile
                            </button>
                            <button
                                onClick={() => setIsPasswordChanging(true)}
                                className="border-2 border-orange-500 text-orange-500 font-bold bg-transparent hover:bg-transparent hover:text-orange-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                            >
                                Change Password
                            </button>
                        </>
                    )}
                </div>
            </div>
            <ToastContainer />
        </div>
    );
}