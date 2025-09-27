import Breadcrumb from '../components/Breadcrumbs/Breadcrumb';
import React from 'react';
import { useState, useEffect, useContext } from 'react';
import { getCookie } from '../utility/cookies';
import { getUserById, updateUserById } from '../service/userApi';
import { ProfileContext } from './ProfileProvider';
import { LuEye } from "react-icons/lu";



const MyProfile = () => {
  const { profileImage, handleFileChange, handleSaveImage, imgmessage } = useContext(ProfileContext);

  const [first_name, setfirst_name] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhone] = useState('');
  const [company_name, setcompany_name] = useState('');
  const [landline_number, setlandline_number] = useState('');
  const [address, setaddress] = useState('');
  const [profile, setProfile] = useState('');
  const [uin_no, setuin_no] = useState();
  const [user_pin, setuser_pin] = useState();
  const [showButton, setShowButton] = useState(false);
  const [isDisabled, setIsDisabled] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });
  const path = "http://localhost:3000/"



  useEffect(() => {

    const fetchUserData = async () => {
      const user_id = getCookie('user_id');
      console.log('user id from cookie:', user_id); // Log email
      if (user_id) {
        try {
          const { data } = await getUserById(user_id); // Ensure email is sent correctly
          console.log('User data:', data); // Log user data
          setfirst_name(data.first_name);
          setEmail(data.email);
          setPhone(data.phone_number)
          setcompany_name(data.company_name)
          setlandline_number(data.landline_number)
          setaddress(data.address)
          setuin_no(data.uin_no)
          setuser_pin(data.user_pin)
          const formattedFilePath = data.filePath.replace(/\\/g, '\\');
          setProfile(formattedFilePath)
          setShowButton(data.isEmailVerified)
          console.log("ismailverified", data.isEmailVerified)
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      }
    };

    fetchUserData();
  }, [profileImage]);

  // const handleFileChange = (event) => {
  //   setFile(event.target.files[0]);
  //   const files = event.target.files[0];
  //   console.log('File selected:', files);

  // };
  // const handleFileChange = (event) => {
  //   const selectedFile = event.target.files[0]; // Get the first file from the FileList
  //   if (selectedFile) {
  //     console.log('File selected:', selectedFile);
  //     setFile(selectedFile);
  //     const objectURL = URL.createObjectURL(selectedFile);
  //     console.log('Object URL:', objectURL); // Log the object URL
  //     setProfile(objectURL); // Create a temporary URL for the selected file
  //   } else {
  //     console.error('No file selected');
  //   }
  // };
  const toggleDisabled = () => {
    setIsDisabled(!isDisabled);
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const user_id = getCookie('user_id'); // Retrieve user_id from cookies
    if (!user_id) {
      console.error('User ID not found in cookies');
      return;
    }
    const updatedData = {
      first_name: first_name,
      email: email,
      phone_number: phoneNumber,

    };
    console.log('update data', updatedData)
    try {
      const { response, data } = await updateUserById(user_id, updatedData);
      console.log(updatedData)
      if (response.ok) {
        console.log('User updated successfully:', data);
        setMessage({ text: "updated user profile info", type: "success" })
        // Handle success (e.g., update state, show notification)
      } else {
        console.error('Failed to update user:', response.status);
        // Handle non-200 responses
        setMessage({ text: "updattion has failed user profile info", type: "error" })

      }
    } catch (error) {
      console.error('Error updating user:', error);
      // Handle error (e.g., show error message)
      setMessage({ text: "updattion has failed user profile info", type: "erro" })
    }
  };



  return (
    <>
      <div className="mx-auto max-w-270">
        <Breadcrumb pageName="MyProfile" />


        <div className="grid grid-cols-5 gap-8">
          <div className="col-span-5 xl:col-span-3">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                {message.text && (
                  <p className={`mt-4 text-center ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                    {message.text}
                  </p>
                )}
                <h3 className="font-medium text-black dark:text-white">
                  Personal Information
                </h3>
              </div>
              <div className="p-7">
                <form action="#">
                  <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">

                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="uin_no"
                      >
                        UIN
                      </label>
                      <div className="relative">

                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="number"
                          name="uin_no"
                          value={uin_no}
                          id="uin_no"
                          // onChange={(e) => setfirst_name(e.target.value)}
                          disabled
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="user_pin"
                      >
                        User Pin
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          className="flex-grow rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="number"
                          name="user_pin"
                          value={user_pin}
                          id="user_pin"
                          onChange={(e) => setPhone(e.target.value)}
                          disabled={isDisabled}
                        />
                        {/* <button className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-black dark:text-white"
                          onClick={toggleDisabled}><LuEye></LuEye></button> */}


                      </div>
                    </div>
                  </div>
                  <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">

                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="fullName"
                      >
                        Full Name
                      </label>
                      <div className="relative">

                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="fullName"
                          value={first_name}
                          id="fullName"
                          onChange={(e) => setfirst_name(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-1/3">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="phoneNumber"
                      >
                        Phone Number
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          className="flex-grow rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="phoneNumber"
                          value={phoneNumber}
                          id="phoneNumber"
                          onChange={(e) => setPhone(e.target.value)}
                        />
                        {showButton ?
                          (<button className="py-2 px-2 bg-primary text-white rounded">Verify</button>)
                          : (<button className="py-2 px-2 bg-primary text-white rounded">Verified</button>)
                        }

                      </div>
                    </div>


                  </div>

                  <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">
                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="address"
                      >
                        Address
                      </label>
                      <input
                        className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                        type="text"
                        name="address"
                        value={address}
                        id="address"
                        onChange={(e) => setaddress(e.target.value)}
                      />
                    </div>
                    <div className="w-full sm:w-1/3">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="phoneNumber"
                      >
                        Email
                      </label>
                      <div className="flex items-center space-x-2">

                        <input
                          className="flex-grow rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="email"
                          value={email}
                          id="email"
                          onChange={(e) => setEmail(e.target.value)}
                        />
                        {!showButton ?
                          (<button className="py-2 px-2 bg-primary text-white rounded">Verify</button>)
                          : (<button className="py-2 px-2 bg-primary text-white rounded">Verified</button>)
                        }

                      </div>
                    </div>


                  </div>

                  <div className="mb-5.5 flex flex-col gap-5.5 sm:flex-row">
                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="fullName"
                      >
                        Company Name
                      </label>
                      <div className="relative">

                        <input
                          className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                          type="text"
                          name="company_name"
                          value={company_name}
                          onChange={(e) => setcompany_name(e.target.value)}
                          id="company_name"
                        />
                      </div>
                    </div>

                    <div className="w-full sm:w-1/2">
                      <label
                        className="mb-3 block text-sm font-medium text-black dark:text-white"
                        htmlFor="landline_number"
                      >
                        Landline Number
                      </label>
                      <input
                        className="w-full rounded border border-stroke bg-gray py-3 px-4.5 text-black focus:border-primary focus-visible:outline-none dark:border-strokedark dark:bg-meta-4 dark:text-white dark:focus:border-primary"
                        type="text"
                        name="landline_number"
                        value={landline_number}
                        id="landline_number"
                        onChange={(e) => setlandline_number(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-4.5">
                    <button
                      className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"

                      type="submit"
                    >
                      Cancel
                    </button>

                    <button
                      className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-90"
                      type="submit"
                      onClick={handleSave}
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-span-5 xl:col-span-2">
            <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
              <div className="border-b border-stroke py-4 px-7 dark:border-strokedark">
                {imgmessage.text && (
                  <p className={`mt-4 text-center ${imgmessage.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                    {imgmessage.text}
                  </p>
                )}
                <h3 className="font-medium text-black dark:text-white">
                  Your Photo
                </h3>
              </div>
              <div className="p-7">
                <form action="#">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-14 w-14 rounded-full">
                      <img src={profileImage.startsWith('blob:') ? profileImage : path + profile} alt="User" />
                    </div>
                    <div>
                      <span className="mb-1.5 text-black dark:text-white">
                        Edit your photo
                      </span>
                      <span className="flex gap-2.5">
                        <button className="text-sm hover:text-primary">
                          Delete
                        </button>
                        <button className="text-sm hover:text-primary">
                          Update
                        </button>
                      </span>
                    </div>
                  </div>

                  <div
                    id="FileUpload"
                    className="relative mb-5.5 block w-full cursor-pointer appearance-none rounded border border-dashed border-primary bg-gray py-4 px-4 dark:bg-meta-4 sm:py-7.5"
                  >
                    <input
                      type="file"
                      accept="image/*"
                      className="absolute inset-0 z-50 m-0 h-full w-full cursor-pointer p-0 opacity-0 outline-none"
                      onChange={handleFileChange}
                    />
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke bg-white dark:border-strokedark dark:bg-boxdark">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M1.99967 9.33337C2.36786 9.33337 2.66634 9.63185 2.66634 10V12.6667C2.66634 12.8435 2.73658 13.0131 2.8616 13.1381C2.98663 13.2631 3.1562 13.3334 3.33301 13.3334H12.6663C12.8431 13.3334 13.0127 13.2631 13.1377 13.1381C13.2628 13.0131 13.333 12.8435 13.333 12.6667V10C13.333 9.63185 13.6315 9.33337 13.9997 9.33337C14.3679 9.33337 14.6663 9.63185 14.6663 10V12.6667C14.6663 13.1971 14.4556 13.7058 14.0806 14.0809C13.7055 14.456 13.1968 14.6667 12.6663 14.6667H3.33301C2.80257 14.6667 2.29387 14.456 1.91879 14.0809C1.54372 13.7058 1.33301 13.1971 1.33301 12.6667V10C1.33301 9.63185 1.63148 9.33337 1.99967 9.33337Z"
                            fill="#3C50E0"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7.5286 1.52864C7.78894 1.26829 8.21106 1.26829 8.4714 1.52864L11.8047 4.86197C12.0651 5.12232 12.0651 5.54443 11.8047 5.80478C11.5444 6.06513 11.1223 6.06513 10.8619 5.80478L8 2.94285L5.13807 5.80478C4.87772 6.06513 4.45561 6.06513 4.19526 5.80478C3.93491 5.54443 3.93491 5.12232 4.19526 4.86197L7.5286 1.52864Z"
                            fill="#3C50E0"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M7.99967 1.33337C8.36786 1.33337 8.66634 1.63185 8.66634 2.00004V10C8.66634 10.3682 8.36786 10.6667 7.99967 10.6667C7.63148 10.6667 7.33301 10.3682 7.33301 10V2.00004C7.33301 1.63185 7.63148 1.33337 7.99967 1.33337Z"
                            fill="#3C50E0"
                          />
                        </svg>
                      </span>
                      <p>
                        <span className="text-primary">Click to upload</span> or
                        drag and drop
                      </p>
                      <p className="mt-1.5">SVG, PNG, JPG or GIF</p>
                      <p>(max, 800 X 800px)</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-4.5">
                    <button
                      className="flex justify-center rounded border border-stroke py-2 px-6 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                      type="submit"
                    >
                      Cancel
                    </button>
                    <button
                      className="flex justify-center rounded bg-primary py-2 px-6 font-medium text-gray hover:bg-opacity-90"
                      type="submit"
                      onClick={handleSaveImage}
                    //onChange={handleSaveImage}
                    >
                      Save
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MyProfile;
