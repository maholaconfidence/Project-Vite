import React from "react";
import Button from "../UI/Button";

export default function Hero() {
  return (
    <section className="mt-5 py-3 px-5  ">
      <p className="px-1">Upcoming Schedule</p>
      <div className="h-45 bg-blue-100/50 rounded-2xl mt-3">
        <div className="flex justify-between px-4 py-3">
          <div className="flex gap-3  ">
            <div>
              <img
                className="w-10 h-10 rounded-full"
                src="https://th.bing.com/th/id/OIP.PztowP3ljup0SM75tkDimQHaHa?w=168&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                alt="profile"
              />
            </div>
            <div>
              Elizabeth Henry <br />
              <span className="text-sm text-gray-500/100">
                Nixon care hospital
              </span>
            </div>
          </div>
          <div className="bg-white/100 px-3 py-2 rounded-full">
            <svg
              className=" rounded-full p-1"
              xmlns="http://www.w3.org/2000/svg"
              width="2em"
              height="2em"
              viewBox="0 0 24 24"
              fill="#0c72ff"
            >
              <title fill="#0c72ff">telephone-solid</title>
              <path
                fill="#0c72ff"
                d="M9.004 3.416C8.432 2.606 7.64 2.241 6.8 2.25c-.797.008-1.573.349-2.221.803A6.2 6.2 0 0 0 2.92 4.79c-.41.649-.706 1.416-.666 2.165c.193 3.603 2.22 7.453 5.067 10.302c2.845 2.846 6.644 4.824 10.48 4.446c.752-.074 1.463-.457 2.044-.945a5.8 5.8 0 0 0 1.443-1.84c.34-.692.543-1.49.431-2.267c-.116-.81-.569-1.534-1.402-2.014a16 16 0 0 1-.512-.31c-.15-.093-.31-.194-.504-.31a7.5 7.5 0 0 0-1.249-.618c-.447-.163-.958-.27-1.49-.197c-.551.076-1.063.336-1.506.802c-.341.36-.843.472-1.549.268c-.718-.208-1.526-.724-2.228-1.422c-.702-.696-1.233-1.51-1.46-2.245c-.224-.728-.125-1.263.225-1.632c.473-.498.725-1.052.778-1.638c.052-.57-.09-1.106-.293-1.574c-.304-.699-.82-1.394-1.224-1.936a22 22 0 0 1-.3-.41"
              />
            </svg>
          </div>
        </div>
        <div className="mt-12 flex justify-between px-4 border-2 border-gray-200/100 py-3 rounded-2xl">
          <div className="text-sm text-gray-500">
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              fill="#9fa2a7"
            >
              <title fill="#9fa2a7">calender</title>
              <path
                fill="#9fa2a7"
                d="M19.5 4h-3V2.5a.5.5 0 0 0-1 0V4h-7V2.5a.5.5 0 0 0-1 0V4h-3A2.503 2.503 0 0 0 2 6.5v13A2.503 2.503 0 0 0 4.5 22h15a2.5 2.5 0 0 0 2.5-2.5v-13A2.5 2.5 0 0 0 19.5 4M21 19.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5V11h18zm0-9.5H3V6.5C3 5.672 3.67 5 4.5 5h3v1.5a.5.5 0 0 0 1 0V5h7v1.5a.5.5 0 0 0 1 0V5h3A1.5 1.5 0 0 1 21 6.5z"
              />
            </svg>
          
           <div> November 30 2024</div>
          </div>
          <div className="text-sm text-gray-500">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              fill="#a9a9a9"
            >
              <title fill="#a9a9a9">clock</title>
              <path
                fill="#a9a9a9"
                d="M11.5 3a9.5 9.5 0 0 1 9.5 9.5a9.5 9.5 0 0 1-9.5 9.5A9.5 9.5 0 0 1 2 12.5A9.5 9.5 0 0 1 11.5 3m0 1A8.5 8.5 0 0 0 3 12.5a8.5 8.5 0 0 0 8.5 8.5a8.5 8.5 0 0 0 8.5-8.5A8.5 8.5 0 0 0 11.5 4M11 7h1v5.42l4.7 2.71l-.5.87l-5.2-3z"
              />
            </svg>
            10:00 to 13:00
          </div>
        </div>
      </div>
    </section>
  );
}
