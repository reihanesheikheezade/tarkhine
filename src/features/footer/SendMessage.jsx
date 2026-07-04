import { useState } from "react";

function SendMessage() {
  const [email, setEmail] = useState("");
  return (
    <div className="flex flex-col  ">
      <h5 className="text-xl font-bold mb-4">پیام به ترخینه</h5>
      <div className="flex items-start gap-x-6 mb-7">
        <div className="flex flex-col text-sm font-normal gap-y-3">
          <input
            type="text"
            placeholder="نام و نام خانوادگی"
            className="w-[17.25rem] px-4 py-2 rounded-lg bg-transparent placeholder:text-neutralColor-100 border border-neutralColor-700 outline-none"
          />
          <input
            type="number"
            placeholder="شماره تماس"
            className="w-[17.25rem] px-4 py-2 rounded-lg bg-transparent placeholder:text-neutralColor-100 border border-neutralColor-700 outline-none"
          />
          <div className="relative">
            {!email && (
              <span className="absolute flex items-center right-4 -translate-y-1/2 top-1/2 text-neutralColor-100 pointer-events-none ">
                <span>آدرس ایمیل</span>
                <span className="text-[0.625rem] font-bold mr-1">
                  (اختیاری)
                </span>
              </span>
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-[17.25rem] px-4 py-2 rounded-lg bg-transparent placeholder:text-neutralColor-100 border border-neutralColor-700 outline-none"
            />
          </div>
        </div>
      
          <textarea
            placeholder="پیام شما"
            className="w-72 h-36 px-4 py-2 rounded-lg bg-transparent placeholder:text-neutralColor-100 border border-neutralColor-700 outline-none"
          />
         
        
      </div>
      <div className="w-full flex justify-end">
        <button type="submit" className="w-[11.5rem] rounded-lg border border-neutralColor-700 font-medium text-sm px-4 py-2">ارسال پیام</button>
      </div>
             
    </div>
  );
}

export default SendMessage;

