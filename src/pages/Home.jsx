

import { motion } from "framer-motion";

// 🔥 IMPORT REAL IMAGES
import plant from "../assets/images/plant.jpg";
import machine1 from "../assets/images/machine.jpg";
import welding from "../assets/images/welding.jpg";

export default function Home() {
  return (
    <div className="bg-gray-100">

      {/* HEADER SPACE */}
      <div className="pt-20"></div>

      {/* 🔥 HERO SECTION (REAL IMAGE) */}
      <div className="relative h-[85vh]">

        <img
          src={plant}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-black/60 flex items-center px-10">

          <div className="text-white max-w-xl">
            <h1 className="text-5xl font-bold leading-tight">
              Advanced Manufacturing <br />
              <span className="text-orange-400">Solutions</span>
            </h1>

            <p className="mt-4 text-gray-200">
              Precision engineering for automotive & industrial sectors
            </p>

            <button className="mt-6 bg-orange-500 px-6 py-3 rounded shadow hover:bg-orange-600">
              Explore Services
            </button>
          </div>

        </div>
      </div>

      {/* 🔧 SERVICES */}
      <div className="p-10 grid md:grid-cols-3 gap-6">
        {["Sheet Metal","Pipe Bending","Tooling"].map((item,i)=>(
          <motion.div
            key={i}
            initial={{opacity:0, y:50}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.5, delay:i*0.2}}
            className="bg-white p-6 rounded-xl shadow hover:shadow-2xl hover:-translate-y-2 transition duration-300"
          >
            <h2 className="font-bold text-lg">{item}</h2>
          </motion.div>
        ))}
      </div>

      {/* 🖼️ IMAGE + TEXT SECTION */}
      <div className="p-10 grid md:grid-cols-2 gap-6 items-center">

        <img
          src={machine1}
          className="rounded-xl shadow-lg hover:scale-105 transition duration-300"
        />

        <div>
          <h2 className="text-2xl font-bold">
            Advanced Manufacturing Facility
          </h2>

          <p className="mt-4 text-gray-600">
            Equipped with modern machines like laser cutting, robotic welding
            and high precision tooling for best quality production.
          </p>
        </div>

      </div>

      {/* 🏭 GALLERY SECTION */}
      <div className="p-10 bg-gray-100">

        <h2 className="text-2xl font-bold text-center mb-6">
          Our Manufacturing Facility
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {[plant, machine1, welding].map((img,i)=>(
            <div key={i} className="overflow-hidden rounded-xl shadow">
              <img
                src={img}
                className="hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </div>

      {/* 📊 STATS */}
      <div className="bg-blue-900 text-white p-10 grid md:grid-cols-4 text-center">

        {[
          {num:"2+", label:"Plants"},
          {num:"50+", label:"Machines"},
          {num:"100+", label:"Clients"},
          {num:"22Cr+", label:"Turnover"}
        ].map((item,i)=>(
          <div key={i}>
            <h2 className="text-3xl font-bold">{item.num}</h2>
            <p>{item.label}</p>
          </div>
        ))}

      </div>

      {/* 🏢 CLIENTS */}
      <div className="p-10 text-center">

        <h2 className="text-2xl font-bold mb-6">Our Clients</h2>

        <div className="flex flex-wrap justify-center gap-6">
          {["Tata","Mahindra","Ashok Leyland","Bajaj"].map((c,i)=>(
            <div key={i} className="bg-white p-4 shadow rounded">
              {c}
            </div>
          ))}
        </div>

      </div>

      {/* 🚀 CTA */}
      <div className="bg-gradient-to-r from-blue-900 to-black text-white p-10 text-center">

        <h2 className="text-2xl font-bold">
          Ready to Start Your Project?
        </h2>

        <button className="mt-4 bg-orange-500 px-6 py-3 rounded hover:bg-orange-600">
          Contact Now
        </button>

      </div>

    </div>
  );
}