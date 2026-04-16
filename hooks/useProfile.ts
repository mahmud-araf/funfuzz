const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useProfile = () => {

    const getProfile = async () => {

        const token = localStorage.getItem("token") || "";

        const response = await fetch(`${ENDPOINT}/user/me`, {
            method: "GET",
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();

        return data;
    }

    const updateProfile = async (name:string, address:string, phone:string) => {
        
        const token = localStorage.getItem("token") || "";

        const input = {
            name: name,
            address: address,
            phone: phone,
        };

        console.log(input);

        const response = await fetch(`${ENDPOINT}/user/me`, {
            method: "PUT",
            body: JSON.stringify(input),
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();

        return data;
    }

    const updateProfilePicture = async (file:File,id:number) => { 
            
            const token = localStorage.getItem("token") || "";
    
            const formData = new FormData();
            formData.append("file", file);
    
            const response = await fetch(`${ENDPOINT}/user/profile-pic/${id}`, {
                method: "PUT",
                body: formData,
                headers: {
                    Authorization: token,
                    "ngrok-skip-browser-warning": "true",
                },
            });
    
            const data = await response.json();
    
            return data

    }

    const getUserProfiles = async () => {

        const token = localStorage.getItem("token") || "";

        const response = await fetch(`${ENDPOINT}/user/all`, {
            method: "GET",
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();

        return data;
    }

    const toggleUserBan = async (userId:number) => {

        const token = localStorage.getItem("token") || "";

        const response = await fetch(`${ENDPOINT}/user/${userId}/toggle-ban`, {
            method: "PUT",
            headers: {
                Authorization: token,
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();

        return data;
    }

    const adminSignup = async (email: string, name: string, password: string, phone: string, address: string) => {
        const token = localStorage.getItem("token") || "";

        const input = {
            email,
            name,
            password,
            phone,
            address
        };

        const response = await fetch(`${ENDPOINT}/auth/admin/signup`, {
            method: "POST",
            body: JSON.stringify(input),
            headers: {
                Authorization: token,
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();
        return data;
    }

    return { getProfile, updateProfile, updateProfilePicture, getUserProfiles, toggleUserBan, adminSignup };
}

export default useProfile;
    
    