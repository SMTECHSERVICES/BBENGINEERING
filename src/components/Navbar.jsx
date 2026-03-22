import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <div className="fixed w-full bg-black/80 backdrop-blur text-white flex justify-between items-center px-8 py-4 z-50">
      <img src={logo} className="h-10" />
      {/* <h1 className="text-xl font-bold">B B Engineers</h1> */}

      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/about" className="hover:text-blue-400">About</Link>
        <Link to="/services" className="hover:text-blue-400">Services</Link>
        <Link to="/infrastructure" className="hover:text-blue-400">Infrastructure</Link>
        <Link to="/contact" className="hover:text-blue-400">Contact</Link>
      </div>
    </div>
  );
}