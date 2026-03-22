import PageHero from "../components/PageHero";



export default function Contact() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <div className="pt-20"></div>

      <div className="bg-blue-900 text-white text-center py-16">
        <h1 className="text-4xl font-bold">Contact Us</h1>
      </div>

      <div className="p-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <input className="w-full border p-3 rounded" placeholder="Name"/>
          <input className="w-full border p-3 rounded" placeholder="Email"/>
          <textarea className="w-full border p-3 rounded" placeholder="Message"/>

          <button className="bg-orange-500 text-white w-full py-3 rounded">
            Send Message
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-bold text-xl mb-4">Contact Info</h2>
          <p>CEO: +91-8956575693</p>
          <p>Plant Head: +91-9096682903</p>
          <p className="mt-4">Chakan, Pune</p>
        </div>

      </div>

    </div>
  );
}