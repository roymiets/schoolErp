import React from 'react';
import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import { registerForm, updateUserById } from '../service/userApi';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCookie } from '../utility/cookies';
import { getUserById } from '../service/userApi';
const apiUrl = import.meta.env.VITE_API_URL;
const USER_URL = `${apiUrl}/api/v1/user`;


const ApiCredential = () => {
    const [message, setMessage] = useState({ text: '', type: '' }); // { text: 'Message text', type: 'success' or 'error' }
    const navigate = useNavigate();
    const [user_name, setuser_name] = useState('')
    const [password, setpassword] = useState('')
    
    useEffect(() => {

        const fetchUserData = async () => {
            const user_id = getCookie('user_id');
            console.log('user id from cookie:', user_id); // Log email
            if (user_id) {
                try {
                    const { data } = await getUserById(user_id);
                    console.log('User data:', data); // Log user data
                    setuser_name(user_id)
                    setpassword(data.api_pwd)
                } catch (error) {
                    console.error('Error fetching user data:', error);
                }
            }
        };

        fetchUserData();
    }, []);
    const resetPassword = async () => {
        try {
            const response = await fetch(`${USER_URL}/reset_pass`, {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
            });
            if (!response.ok) {
                setMessage({ text: `api_pwd Update failed!`, type: 'error' });
                throw new Error('Failed to reset password');
            }
            const result = await response.json();
            setpassword(result.reset_pass.password);
            setMessage({ text: `api_pwd Update successful!`, type: 'success' });
        } catch (error) {
            console.error('Error resetting password:', error);
            setMessage({ text: `api_pwd Update failed!`, type: 'error' });
        }
        setTimeout(() => {
            setMessage({ text: '', type: '' });
          }, 1000);
    };


    return (
        <>
            <Breadcrumb pageName="Api Crendential" />
            <div className="dark:bg-boxdark-2 dark:text-bodydark">
                <div >
                    <div>

                        <main>
                            {/* <div className="mx-auto  max-w-screen-2xl px-10 md:px-40 py-1 2xl:px- 40"> */}
                            <div className="">

                                <div className="rounded-sm border  border-stroke bg-white shadow-default  dark:border-strokedark dark:bg-boxdark">
                                    <div className="flex flex-wrap items-center">


                                        <div className="w-full border-stroke dark:border-strokedark xl:border-l-2">
                                            <div className="w-full p-4 sm:p-1.5 xl:p-14">
                                                {message.text && (
                                                    <p className={`mt-4 text-center ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                                                        {message.text}
                                                    </p>
                                                )}


                                                <div className="mb-4">
                                                    <label className="mb-2.5 block font-medium text-black dark:text-white">
                                                        UserName & Auth UserName
                                                    </label>
                                                    <div className="relative">
                                                        {/* <input
                                                                type="user_name"
                                                                placeholder="UserName"
                                                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                                readOnly
                                                            /> */}
                                                        {user_name}
                                                    </div>
                                                </div>

                                                <div className="mb-4">
                                                    <label className="mb-2.5 block font-medium text-black dark:text-white">
                                                        Password
                                                    </label>
                                                    <div className="relative">
                                                        {/* <input
                                                                type="password"
                                                                placeholder="Password"
                                                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                                                readOnly
                                                            /> */}
                                                        {password}
                                                    </div>
                                                </div>

                                                <div className="mb-5">
                                                    <div class="flex justify-end gap-2">
                                                        <input
                                                            type="submit"
                                                            value="Reset Password"
                                                            className="text-white transition-all duration-200 ease-linear btn bg-blue-500 border-blue-500 hover:text-white hover:bg-blue-600 hover:border-blue-600 focus:text-white focus:bg-blue-600 focus:border-blue-600 focus:ring focus:ring-blue-100 active:text-white active:bg-blue-600 active:border-blue-600 active:ring active:ring-blue-100"
                                                            onClick={resetPassword}
                                                        />
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </main>

                    </div>

                </div>

            </div>





        </>
    );
};

export default ApiCredential;
