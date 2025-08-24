"use client";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef, useState } from "react";
import Loading from "./Loading";
import axios from "axios";

type PredictionPageProps = {
  onPrediction: () => void;
};

export default function Predictionpage({ onPrediction }: PredictionPageProps) {
  const { ref, inView } = useInView({ threshold: 0.3 });
  const [animate, setAnimate] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");
  const [closingTime, setClosingTime] = useState<string>("");

  const currentdateref = useRef<HTMLSpanElement | null>(null);
  const currenttimeref = useRef<HTMLSpanElement | null>(null);
  const closetimeref = useRef<HTMLSpanElement | null>(null);

  const [fixeddate, setfixeddate] = useState<string>("");
  const [fixedopen, setfixedopen] = useState<string>("");
  const [fixedclose, setfixedclose] = useState<string>("");

  const [doc, setdoc] = useState<boolean>(false);
  const [load, setload] = useState<boolean>(false);
  const [openat, setopenat] = useState<string>("");
  const [closeat, setcloseat] = useState<string>("");
  const [trend, settrend] = useState<string>("");

  useEffect(() => {
    setAnimate(inView);
  }, [inView]);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const close = new Date(now.getTime() + 60 * 60 * 1000);

      setCurrentTime(now.toLocaleTimeString());
      setCurrentDate(now.toString().slice(0, 15));
      setClosingTime(close.toLocaleTimeString());
    };

    updateTimes();
    const interval: NodeJS.Timeout = setInterval(updateTimes, 1000);

    return () => clearInterval(interval);
  }, []);

  const predict = async (): Promise<void> => {
    setload(true);
    const date = currentdateref.current?.innerText ?? "";
    const open_time = currenttimeref.current?.innerText ?? "";
    const close_time = closetimeref.current?.innerText ?? "";
    const token = sessionStorage.getItem("token");
    setfixeddate(date);
    setfixedopen(open_time);
    setfixedclose(close_time);
    setdoc(true);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BURL}/predict`,
        {
          date,
          open_time,
          close_time,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setopenat(res.data.open);
      setcloseat(res.data.close);
      settrend(res.data.trend);

      onPrediction();
    } finally {
      setload(false);
    }
  };

  const clear = (): void => {
    setdoc(false);
  };

  return load ? (
    <Loading />
  ) : (
    <div ref={ref} className="h-screen flex justify-center items-center ">
      <div
        key={animate.toString()}
        className={`p-6 rounded-xl shadow-xl font-bold text-white w-fit backdrop-blur-md bg-white/10 border border-white/20 space-y-4 transition-all duration-700 ${
          animate ? "animate-slide-in" : "opacity-0"
        }`}
      >
        <div>
          Date :{" "}
          <span className="text-red-600" ref={currentdateref}>
            {doc ? fixeddate : currentDate}
          </span>
        </div>
        <div>
          Open At :{" "}
          <span className="text-green-400">
            {doc ? openat : "Based on Live"}
          </span>
        </div>
        <div>
          Close At :{" "}
          <span
            className={`${
              parseFloat(openat) < parseFloat(closeat)
                ? "text-green-400"
                : "text-red-600"
            }`}
          >
            {doc ? closeat : "Yet to Predict"}
          </span>
        </div>
        <div>
          Open-Time :{" "}
          <span className="text-green-400" ref={currenttimeref}>
            {doc ? fixedopen : currentTime}
          </span>
        </div>
        <div>
          Close-Time :{" "}
          <span className="text-red-600" ref={closetimeref}>
            {doc ? fixedclose : closingTime}
          </span>
        </div>
        <div
          className={`${
            trend == "BULL" ? "text-green-400" : "text-red-600"
          } text-center`}
        >
          {doc ? trend : "Yet to Predict"}
        </div>
        {doc ? (
          <button
            onClick={clear}
            className="border-2 border-[#000000] rounded-2xl px-4 py-2 bg-[linear-gradient(to_right,_red_50%,_green_50%)] text-black ml-14"
          >
            CLEAR
          </button>
        ) : (
          <button
            onClick={predict}
            className="border-2 border-[#000000] rounded-2xl px-4 py-2 bg-[linear-gradient(to_right,_red_50%,_green_50%)] text-black"
          >
            PREDICT NEXT HOUR
          </button>
        )}
      </div>
    </div>
  );
}
