const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT || '';


const useAuth = () => {

    const signUp = async (name:string, email:string, password:string, phone:string, address:string) => {

        const input = {
            name: name,
            email: email,
            password: password,
            phone: phone,
            address: address,
        };

        const response = await fetch(`${ENDPOINT}/auth/signup`, {
            method: "POST",
            body: JSON.stringify(input),
            headers: {
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });
        const data = await response.json();

        return data;
    }

    const signIn = async (email:string, password:string) => {

        const input = {
            email: email,
            password: password
        };
        const response = await fetch(`${ENDPOINT}/auth/signin`, {
            method: "POST",
            body: JSON.stringify(input),
            headers: {
                "Content-Type": "application/json",
                "ngrok-skip-browser-warning": "true",
            },
        });

        const data = await response.json();

        return data;
    }
      
    const change_password = async (oldPassword:string, newPassword:string) => {
        
        const token = localStorage.getItem("token") || "";

        const input = {
            oldPassword: oldPassword,
            newPassword: newPassword,
        };

        const response = await fetch(`${ENDPOINT}/auth/change-password`, {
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

    const forget_password = async (email:string, code:number) =>
    {
        const input =
            {
                email: email,
                code: code
            }

            const response = await fetch(`${ENDPOINT}/auth/forgot-password`, {
                method: 'POST',
                body: JSON.stringify(input),
                headers: {
                    'Content-Type': 'application/json',
                    "ngrok-skip-browser-warning": "true",
                }
            });

            const data = await response.json()

            return data;
    }

    const confirm_code = async (email:string, code:number) => {
        const input =
            {
                email: email,
                code: code
            }

            const response = await fetch(`${ENDPOINT}/auth/confirm-code`, {
                method: 'POST',
                body: JSON.stringify(input),
                headers: {
                    'Content-Type': 'application/json',
                    "ngrok-skip-browser-warning": "true",
                }
            });

            const data = await response.json()

            return data;
    }

    const reset_password = async (email:string, password:string) => {
        const input = {
            email: email,
            password: password
        }

        const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;
        const response = await fetch(`${ENDPOINT}/auth/reset-password`, {
            method: 'POST',
            body: JSON.stringify(input),
            headers: {
                'Content-Type': 'application/json',
                "ngrok-skip-browser-warning": "true",
            }
        });

        const data = await response.json();

        return data;
    }



    return { signUp, signIn, change_password, forget_password, confirm_code, reset_password };
}

export default useAuth;
