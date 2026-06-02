import { Outlet, Link } from "react-router-dom";

const MainLayoutLogin = () => {
    return (
        <div>
            <div className="p-4 bg-amber-100">
               
                <div className="p-4 bg-amber-100 flex">
                    <Link className=" text-center text-2xl p-4 hover:bg-blue-500 bg-blue-300 m-3 rounded-lg" to="/Register">Register</Link>
                    <Link className=" text-center text-2xl p-4 hover:bg-blue-500 bg-blue-300 m-3 rounded-lg" to="/login">Login</Link>
                </div>
            </div>
            <div className="bg-red-500 w-full h-96">
                <Outlet />
            </div>
        </div>
    )
}
export default MainLayoutLogin;