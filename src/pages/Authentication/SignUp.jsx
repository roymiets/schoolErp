import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../../components/Breadcrumbs/Breadcrumb';
import LogoDark from '../../images/logo/logo-dark.svg';
import Logo from '../../images/logo/logo.svg';
import { register } from '../../service/userApi';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const SignUp = () => {
  const [message, setMessage] = useState({ text: '', type: '' }); // { text: 'Message text', type: 'success' or 'error' }
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      first_name: '',
      phone_number: '',
      email: '',
      password: '',
      confirm_password: ''
    },
    validationSchema: Yup.object({
      first_name: Yup.string()
        .min(2, 'Name must be at least 2 characters')
        .required('Name is required'),
      email: Yup.string()
        .email('Invalid email address')
        .required('Email is required'),
      phone_number: Yup.string()
        .matches(/^[0-9]{10}$/, 'Mobile number must be 10 digits')
        .required('Mobile number is required'),
      company_name: Yup.string()
        .required('comapany name is required'),
      address: Yup.string()
        .required("address is required"),
      password: Yup.string()
        .matches(/[A-Z]/, 'Password must contain at least one capital letter')
        .min(8, 'Password must be at least 8 characters')
        .required('Password is required'),
      confirm_password: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm Password is required'),

    }),
    onSubmit: async (values) => {
      // setIsLoading(true);
      try {


        const { response, data } = await register(values);

        if (response.ok) {
          setMessage({ text: 'Registeration  successful!', type: 'success' });
          navigate('/auth/EmailRegistration', { state: { email: values.email } });


        } else {
          setMessage({ text: data.message, type: 'error' });
        }
      } catch (error) {
        console.error('Error:', error);
        setMessage({ text: 'An error occurred. Please try again.', type: 'error' });
      }
      finally {
        // setIsLoading(false);
      }
    },
  });

  return (
    <>

      <div className="dark:bg-boxdark-2 dark:text-bodydark">
        <div className="flex h-screen overflow-hidden">
          <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">

            <main>
              {/* <div className="mx-auto  max-w-screen-2xl px-10 md:px-40 py-1 2xl:px- 40"> */}
              <div className="mx-auto max-w-screen-sm px-4 md:px-16 py-2 2xl:px-16">

                <div className="rounded-sm border  border-stroke bg-white shadow-default  dark:border-strokedark dark:bg-boxdark">
                  <div className="flex flex-wrap items-center">


                    <div className="w-full border-stroke dark:border-strokedark xl:border-l-2">
                      <div className="w-full p-4 sm:p-1.5 xl:p-17.5">

                        <h2 className="mb-9 text-2xl font-bold text-black dark:text-white sm:text-title-xl2">
                          Sign Up to UConnect
                        </h2>
                        {message.text && (
                          <p className={`mt-4 text-center ${message.type === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                            {message.text}
                          </p>
                        )}
                        <form onSubmit={formik.handleSubmit}>
                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Enter Your Name
                            </label>
                            <div className="relative">
                              <input
                                type="first_name"
                                placeholder="Enter your full name"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('first_name')}
                              />
                              {formik.touched.first_name && formik.errors.first_name ? (
                                <p className="text-red-500">{formik.errors.first_name}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                                <svg class=" text-gray-500"
                                  height="22"
                                  width="22"
                                  viewBox="0 0 22 22" fill="none"

                                  stroke="currentColor"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round">
                                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                  <circle cx="12" cy="7" r="4" /></svg>
                              </span>
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Email
                            </label>
                            <div className="relative">
                              <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('email')}
                              />
                              {formik.touched.email && formik.errors.email ? (
                                <p className="text-red-500">{formik.errors.email}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">

                                <svg class=" text-gray-500"
                                  height="22"
                                  width="22"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round">
                                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                  <polyline points="22,6 12,13 2,6" />
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Mobile Number
                            </label>
                            <div className="relative">
                              <input
                                type="phone_number"
                                placeholder="Enter your Mobile"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('phone_number')}
                              />
                              {formik.touched.phone_number && formik.errors.phone_number ? (
                                <p className="text-red-500">{formik.errors.phone_number}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">

                                <svg class="text-gray-500"
                                  width="22" height="22"
                                  viewBox="0 0 22 22"
                                  stroke-width="2"
                                  stroke="currentColor"
                                  fill="none" stroke-linecap="round"
                                  stroke-linejoin="round">
                                  <path stroke="none" d="M0 0h24v24H0z" />
                                  <rect x="7" y="4" width="10"
                                    height="16" rx="1" />
                                  <line x1="11" y1="5" x2="13" y2="5" />
                                  <line x1="12" y1="17" x2="12" y2="17.01" />
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Company Name
                            </label>
                            <div className="relative">
                              <input
                                type="company_name"
                                placeholder="Enter Company Name"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('company_name')}
                              />
                              {formik.touched.phone_number && formik.errors.company_name ? (
                                <p className="text-red-500">{formik.errors.company_name}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                                <svg class=" text-gray-500"
                                  height="22"
                                  width="22"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  stroke-width="2"
                                  stroke-linecap="round"
                                  stroke-linejoin="round">
                                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                  <polyline points="22,6 12,13 2,6" />
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Address
                            </label>
                            <div className="relative">
                              <input
                                type="address"
                                placeholder="Enter your Address"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('address')}
                              />
                              {formik.touched.phone_number && formik.errors.address ? (
                                <p className="text-red-500">{formik.errors.address}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                                <svg class=" text-gray-500"
                                  width="22"
                                  height="22"
                                  fill="none"
                                  viewBox="0 0 22 22"
                                  stroke="currentColor">
                                  <path stroke-linecap="round"
                                    stroke-linejoin="round" stroke-width="2"
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                  <path stroke-linecap="round"
                                    stroke-linejoin="round" stroke-width="2"
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>

                              </span>
                            </div>
                          </div>

                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Landline number
                            </label>
                            <div className="relative">
                              <input
                                type="landline_number"
                                placeholder="Enter Landline Number"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('landline_number')}
                              />
                              {formik.touched.phone_number && formik.errors.landline_number ? (
                                <p className="text-red-500">{formik.errors.landline_number}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                                <svg class=" text-gray-500"
                                  width="22"
                                  height="22"
                                  viewBox="0 0 24 24" fill="none"
                                  stroke="currentColor" stroke-width="2"
                                  stroke-linecap="round" stroke-linejoin="round">
                                  <polyline points="19 1 23 5 19 9" />  <line x1="15" y1="5" x2="23" y2="5" />
                                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                              </span>
                            </div>
                          </div>


                          <div className="mb-4">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Password
                            </label>
                            <div className="relative">
                              <input
                                type="password"
                                placeholder="Enter your password"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('password')}
                              />
                              {formik.touched.password && formik.errors.password ? (
                                <p className="text-red-500">{formik.errors.password}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                                <svg class=" text-gray-500"
                                  height="22"
                                  width="22"
                                  fill="none"
                                  viewBox="0 0 22 22"
                                  stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>

                              </span>
                            </div>
                          </div>

                          <div className="mb-6">
                            <label className="mb-2.5 block font-medium text-black dark:text-white">
                              Confirm  Password
                            </label>
                            <div className="relative">
                              <input
                                type="confirm_password"
                                placeholder="Enter confirm password"
                                className="w-full rounded-lg border border-stroke bg-transparent py-4 pl-6 pr-10 text-black outline-none focus:border-primary focus-visible:shadow-none dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                                {...formik.getFieldProps('confirm_password')}
                              />
                              {formik.touched.confirm_password && formik.errors.confirm_password ? (
                                <p className="text-red-500">{formik.errors.confirm_password}</p>
                              ) : null}
                              <span className="absolute right-4 top-4">
                              
                                <svg class=" text-gray-500"
                                  height="22"
                                  width="22"
                                  fill="none"
                                  viewBox="0 0 22 22"
                                  stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                              </span>
                            </div>
                          </div>

                          <div className="mb-5">
                            <input
                              type="submit"
                              value="Create account"
                              className="w-full cursor-pointer rounded-lg border border-primary bg-primary p-4 text-white transition hover:bg-opacity-90"
                            />
                          </div>
                          <div className="mt-6 text-center">
                            <p>
                              Already have an account?{' '}
                              <Link to="/" className="text-primary">
                                Sign in
                              </Link>
                            </p>
                          </div>
                        </form>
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

export default SignUp;
