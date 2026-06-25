function Register() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">

                <div className="text-center">
                    <h1 className="text-2xl font-semibold mb-6">Register Form</h1>
                </div>

                <div className="flex flex-col gap-4">

                    {/* Full Name */}
                    <div>
                        <p className="mb-1 text-sm">Full Name</p>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <p className="mb-1 text-sm">Email Address</p>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    {/* Phone + DOB */}
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <p className="mb-1 text-sm">Phone Number</p>
                            <input
                                type="tel"
                                placeholder="Phone"
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            />
                        </div>

                        <div className="w-1/2">
                            <p className="mb-1 text-sm">Date of Birth</p>
                            <input
                                type="date"
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            />
                        </div>
                    </div>

                    {/* Gender */}
                    <div>
                        <p className="mb-1 text-sm">Gender</p>
                        <div className="flex gap-4">
                            <label className="flex items-center">
                                <input type="radio" name="gender" className="accent-purple-600" />
                                <span className="ml-2 text-sm">Male</span>
                            </label>

                            <label className="flex items-center">
                                <input type="radio" name="gender" className="accent-purple-600" />
                                <span className="ml-2 text-sm">Female</span>
                            </label>

                            <label className="flex items-center">
                                <input type="radio" name="gender" className="accent-purple-600" />
                                <span className="ml-2 text-sm">Other</span>
                            </label>
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <p className="mb-1 text-sm">Password</p>
                        <input
                            type="password"
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <p className="mb-1 text-sm">Confirm Password</p>
                        <input
                            type="password"
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        />
                    </div>

                    {/* Checkbox */}
                    <label className="flex items-center text-sm">
                        <input type="checkbox" className="accent-blue-600" />
                        <span className="ml-2">
                            I agree to the{" "}
                            <a href="#" className="text-blue-500 hover:underline">
                                Terms and Conditions
                            </a>
                        </span>
                    </label>

                    {/* Button */}
                    <button className="w-full mt-2 bg-gradient-to-r from-pink-300 to-blue-600 text-white py-2 rounded-lg hover:opacity-90 transition-all">
                        Register
                    </button>

                </div>
            </div>
        </div>
    );
}

export default Register;