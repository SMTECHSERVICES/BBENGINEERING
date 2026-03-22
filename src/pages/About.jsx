// import PageHero from "../components/PageHero";
// import { motion } from "framer-motion";

// export default function About() {
//   return (
//     <div>

//       <PageHero title="About Company" />

//       <div className="p-10 bg-gray-100 grid md:grid-cols-2 gap-6">

//         <motion.div 
//           initial={{opacity:0,x:-50}}
//           whileInView={{opacity:1,x:0}}
//           className="bg-white p-6 shadow rounded"
//         >
//           <h2 className="font-bold text-xl">Vision</h2>
//           <p>Deliver precision engineered solutions.</p>
//         </motion.div>

//         <motion.div 
//           initial={{opacity:0,x:50}}
//           whileInView={{opacity:1,x:0}}
//           className="bg-white p-6 shadow rounded"
//         >
//           <h2 className="font-bold text-xl">Mission</h2>
//           <p>High quality manufacturing with innovation.</p>
//         </motion.div>

//       </div>

//     </div>
//   );
// }
export default function About() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="pt-20"></div>

      <div className="bg-blue-900 text-white text-center py-16">
        <h1 className="text-4xl font-bold">About Company</h1>
      </div>

      <div className="p-10">

        <p className="text-center max-w-3xl mx-auto">
          B B Engineers is a leading manufacturing company providing stamping,
          tooling & assembly solutions.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold text-xl">Vision</h2>
            <p>Deliver precision engineered solutions.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-bold text-xl">Mission</h2>
            <p>High quality manufacturing with innovation.</p>
          </div>

        </div>

      </div>

    </div>
  );
}