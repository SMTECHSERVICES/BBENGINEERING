import PageHero from "../components/PageHero";

// export default function Services() {
//   return (
//     <div>

//       <PageHero 
//         title="Our Services"
//         subtitle="Complete Manufacturing Solutions"
//       />

//       <div className="p-10 bg-gray-100">

//         <div className="grid md:grid-cols-3 gap-6">
//           {[
//             "Sheet Metal",
//             "Pipe Bending",
//             "Tool & Fixtures",
//             "Netting",
//             "Special Machines"
//           ].map((item, i) => (
//             <div key={i} className="bg-white p-6 shadow rounded hover:scale-105 transition">
//               <h2 className="font-bold">{item}</h2>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }


export default function Services() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="pt-20"></div>

      <div className="bg-blue-900 text-white text-center py-16">
        <h1 className="text-4xl font-bold">Our Services</h1>
      </div>

      <div className="p-10 grid md:grid-cols-3 gap-6">

        {[
          "Sheet Metal",
          "Pipe Bending",
          "Tool & Fixtures",
          "Netting",
          "Special Machines"
        ].map((item,i)=>(
          <div key={i} className="bg-white p-6 rounded-xl shadow hover:shadow-xl">
            {item}
          </div>
        ))}

      </div>

    </div>
  );
}