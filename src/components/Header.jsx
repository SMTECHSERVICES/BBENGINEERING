// // import { Link } from "react-router-dom";
// // import logo from "../assets/logo.png";

// // export default function Header() {
// //   return (
// //     <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

// //       {/* LOGO */}
// //       <div className="flex items-center gap-2">
// //         <img src={logo} className="h-10 object-contain" />
// //         <span className="font-bold text-blue-900 text-lg">
// //           B B Engineers
// //         </span>
// //       </div>

// //       {/* MENU */}
// //       <div className="space-x-6 font-medium text-gray-700">
// //         <Link to="/" className="hover:text-orange-500">Home</Link>
// //         <Link to="/about" className="hover:text-orange-500">About</Link>
// //         <Link to="/services" className="hover:text-orange-500">Services</Link>
// //         <Link to="/infrastructure" className="hover:text-orange-500">Infrastructure</Link>
// //         <Link to="/contact" className="hover:text-orange-500">Contact</Link>
// //       </div>

// //       {/* CTA */}
// //       <button className="bg-orange-500 text-white px-4 py-2 rounded">
// //         Get Quote
// //       </button>

// //     </div>
// //   );
// // }

// import { Link } from "react-router-dom";
// import logo from "../assets/logo.png";

// export default function Header() {
//   return (
//     <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center sticky top-0 z-50">

//       {/* LOGO */}
//       <div className="flex items-center gap-2">
//         <img src={logo} className="h-10 object-contain" />
//         <span className="font-bold text-blue-900 text-lg">
//           B B Engineers
//         </span>
//       </div>

//       {/* MENU */}
//       <div className="space-x-6 font-medium text-gray-700">
//         <Link to="/" className="hover:text-orange-500">Home</Link>
//         <Link to="/about" className="hover:text-orange-500">About</Link>
//         <Link to="/services" className="hover:text-orange-500">Services</Link>
//         <Link to="/infrastructure" className="hover:text-orange-500">Infrastructure</Link>
//         <Link to="/contact" className="hover:text-orange-500">Contact</Link>
//       </div>

//       {/* CTA */}
//       <button className="bg-orange-500 text-white px-4 py-2 rounded shadow">
//         Get Quote
//       </button>

//     </div>
//   );
// }
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  return (
    <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center fixed w-full top-0 z-50">

      {/* LOGO */}
      <div className="flex items-center gap-2">
        <img src={logo} className="h-10 object-contain" />
        <span className="font-bold text-blue-900 text-lg">
          B B Engineers
        </span>
      </div>

      {/* MENU */}
      <div className="space-x-6 font-medium text-gray-700">
        <Link to="/" className="hover:text-orange-500">Home</Link>
        <Link to="/about" className="hover:text-orange-500">About</Link>
        <Link to="/services" className="hover:text-orange-500">Services</Link>
        <Link to="/infrastructure" className="hover:text-orange-500">Infrastructure</Link>
        <Link to="/contact" className="hover:text-orange-500">Contact</Link>
      </div>

      <button className="bg-orange-500 text-white px-4 py-2 rounded">
        Get Quote
      </button>
    </div>
  );
}