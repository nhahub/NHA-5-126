import { useState } from "react";

// بنستخدم useState عشان نخزن البيانات اللي اليوزر بيكتبها
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");


  function handleSubmit(e) {
    e.preventDefault(); // بنمنع الصفحة إنها تعمل Reload

    alert("Thank you! Your message has been received.");

    // بنفضي كل الخانات بعد ال send
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  }

  return (
    <div className="bg-[#F6F3EC] min-h-screen px-5 py-16 md:px-12">
      <div className="max-w-7xl mx-auto">

       
        <div className="mb-14">
          <p className="text-[#E8714A] font-semibold tracking-[3px] text-sm mb-5">
            TECHVAULT / CONTACT US
          </p>

          <h1 className="text-5xl md:text-8xl font-bold text-[#2B3039] leading-tight">
            LET'S TALK
            <span className="text-[#E8714A]"> TECH.</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mt-6">
            <p className="text-gray-600 max-w-md text-lg">
              Every great connection starts with a conversation.
              Tell us what's on your mind!
            </p>

            <p className="text-[#2B3039] font-semibold text-sm tracking-widest">
              WE'D LOVE TO HEAR FROM YOU ↘
            </p>
          </div>
        </div>

        {/* الجزء الرئيسي اللي فيه الكارت والفورم */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

       
          <div className="lg:col-span-2 bg-[#161B22] text-white rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[420px]">
            <div>
              <p className="text-[#E8714A] text-sm tracking-widest mb-6">
                HAVE SOMETHING TO SAY?
              </p>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                YOUR IDEAS.
                <br />
                OUR
                <span className="text-[#E8714A]"> ATTENTION.</span>
              </h2>

              <p className="text-gray-400 leading-7">
                Whether you have a question, need help with an order,
                or just want to know more about our products,
                we're here to listen.
              </p>
            </div>

            <div className="mt-12">
              <div className="border-t border-gray-700 pt-5 flex justify-between items-center">
                <p className="text-gray-400 text-sm">TECHVAULT SUPPORT</p>
                <p className="text-[#E8714A] text-2xl">✳</p>
              </div>
            </div>
          </div>

          {/* الفورم اللي اليوزر هيكتب فيه بياناته ورسالته */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-white rounded-2xl p-7 md:p-10"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-[#2B3039]">
                Send a Message
              </h2>

              <span className="text-[#E8714A] text-sm font-semibold">
                01 / 01
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

           
              <div>
                <label className="block font-medium mb-2 text-[#2B3039]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full bg-[#F6F3EC] border border-transparent focus:border-[#E8714A] outline-none rounded-lg p-4"
                />
              </div>

             
              <div>
                <label className="block font-medium mb-2 text-[#2B3039]">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full bg-[#F6F3EC] border border-transparent focus:border-[#E8714A] outline-none rounded-lg p-4"
                />
              </div>

   
              <div>
                <label className="block font-medium mb-2 text-[#2B3039]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone number"
                  required
                  className="w-full bg-[#F6F3EC] border border-transparent focus:border-[#E8714A] outline-none rounded-lg p-4"
                />
              </div>

          
              <div>
                <label className="block font-medium mb-2 text-[#2B3039]">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is it about?"
                  required
                  className="w-full bg-[#F6F3EC] border border-transparent focus:border-[#E8714A] outline-none rounded-lg p-4"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="block font-medium mb-2 text-[#2B3039]">
                Your Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us more..."
                rows="5"
                required
                className="w-full bg-[#F6F3EC] border border-transparent focus:border-[#E8714A] outline-none rounded-lg p-4 resize-none"
              />
            </div>

           
            <button
              type="submit"
              className="mt-6 w-full bg-[#E8714A] text-white font-semibold py-4 rounded-lg hover:bg-[#d65e38] transition"
            >
              SEND MESSAGE →
            </button>

            <p className="text-gray-400 text-xs text-center mt-4">
              We appreciate you taking the time to contact us.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;