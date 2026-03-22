import PageHero from "../components/PageHero";

// export default function Infrastructure() {
//   return (
//     <div>

//       <PageHero 
//         title="Infrastructure"
//         subtitle="Advanced Machinery & Facilities"
//       />

//       <div className="p-10 bg-gray-100">

//         <ul className="max-w-2xl mx-auto space-y-3 bg-white p-6 shadow rounded">
//           <li>Power Press Machines (110T to 250T)</li>
//           <li>2D Laser Cutting Machine</li>
//           <li>Robotic Welding (ABB, Panasonic)</li>
//           <li>3-Axis Pipe Bending</li>
//           <li>Hydraulic Riveting Machine</li>
//         </ul>

//       </div>
//     </div>
//   );
// }

export default function Infrastructure() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="pt-20"></div>

      <div className="bg-blue-900 text-white text-center py-16">
        <h1 className="text-4xl font-bold">Infrastructure</h1>
      </div>

      <div className="p-10 max-w-3xl mx-auto">

        <div className="bg-white p-6 rounded-xl shadow space-y-3">
          <p>Power Press Machines (110T to 250T)</p>
          <p>2D Laser Cutting Machine</p>
          <p>Robotic Welding</p>
          <p>Pipe Bending Machines</p>
        </div>

      </div>

    </div>
  );
}