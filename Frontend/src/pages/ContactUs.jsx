import { IoMail } from "react-icons/io5"; // Mail icon (Ionicons)
import { FaPhoneAlt } from "react-icons/fa"; // Phone icon (Font Awesome)
import { HiOutlineArrowNarrowRight } from "react-icons/hi"; // Arrow icon (Heroicons)

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-3">
      <div className="max-w-6xl w-full bg-white rounded-[40px] shadow-sm p-4 md:p-16 flex flex-col md:flex-row gap-12 items-center">
        {/* Left Side: Content */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <p className="text-gray-400 uppercase tracking-widest text-sm font-medium">
              We're here to help you
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0A1D37] leading-tight">
              Discuss <span className="text-gray-500 font-normal">Your</span>{" "}
              <br />
              Chemical Solution Needs
            </h1>
            <p className="text-gray-500 max-w-md leading-relaxed">
              Are you looking for top-quality clothing brands? Congrats you
              found right place
            </p>
          </div>

          <div className="space-y-6">
            {/* Email Info */}
            <div className="flex items-center gap-4">
              <div className="bg-[#007BFF] p-3 rounded-lg text-white">
                <IoMail size={24} />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">E-mail</p>
                <p className="font-semibold text-[#0A1D37]">
                  hammad.shop@gmail.com
                </p>
              </div>
            </div>

            {/* Phone Info */}
            <div className="flex items-center gap-4">
              <div className="text-[#007BFF] p-1">
                <FaPhoneAlt size={24} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-gray-400 uppercase">Phone number</p>
                <p className="font-semibold text-[#0A1D37]">+92 309 8877665</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="flex-1 w-full max-w-lg bg-white border border-gray-100 rounded-[30px] shadow-2xl p-4 md:p-10">
          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">Name</label>
              <input
                type="text"
                placeholder="Ali Ahmad"
                className="w-full bg-[#F8F9FA] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">Email</label>
              <input
                type="email"
                placeholder="abc@gmail.com"
                className="w-full bg-[#F8F9FA] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">
                Industry
              </label>
              <select className="w-full bg-[#F8F9FA] border-none rounded-xl p-4 text-sm  focus:ring-1 focus:ring-blue-500 outline-none appearance-none">
                <option>Select...</option>
                <option>Retail and E-commerce</option>
                <option>Information Technology (IT)</option>
                <option>Healthcare and Pharmaceuticals</option>
                <option>Automotive</option>
                <option>Financial Services and Banking</option>
                <option>Construction</option>
                <option>Real Estate</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-600">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Type your message"
                className="w-full bg-[#F8F9FA] border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none resize-none"
              ></textarea>
            </div>

            <button className="flex items-center gap-3 bg-[#007BFF] hover:bg-blue-600 text-white px-2 py-2 rounded-full pr-8 transition-all group">
              <div className="bg-white text-blue-600 p-2 rounded-full group-hover:translate-x-1 transition-transform">
                <HiOutlineArrowNarrowRight size={20} />
              </div>
              <span className="font-semibold">Get a Solution</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
