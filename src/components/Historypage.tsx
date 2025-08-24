"use client";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import Historycard from "./Historycard";

interface HistoryItem {
  date: string;
  open_at: string;
  close_at: string;
  open_time: string;
  close_time: string;
  predicted_trend: string;
  actual_trend: string;
}

export default function Historypage({
  historydata = [],
}: {
  historydata: HistoryItem[];
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView({ threshold: 0.3 });
  const [animate, setAnimate] = useState<boolean>(false);

  useEffect(() => {
    setAnimate(inView);
  }, [inView]);

  const scrollLeft = () => {
    if (scrollRef.current)
      scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    if (scrollRef.current)
      scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div
      ref={ref}
      className="relative h-screen w-screen flex items-center justify-center overflow-hidden"
    >
      <button
        onClick={scrollLeft}
        className="absolute left-4 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
      >
        ◀
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-4 z-10 bg-white p-2 rounded-full shadow-md hover:scale-110 transition"
      >
        ▶
      </button>

      <div
        ref={scrollRef}
        className={`pt-4 pb-4 flex w-screen gap-4 px-6 overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide ${
          animate ? "animate-slide-inr" : "opacity-0"
        }`}
      >
        {historydata.length === 0 ? (
          <div className="flex w-full justify-center items-center">
            <p className="text-red-600 text-lg">No History Found</p>
          </div>
        ) : (
          historydata.map((x, i) => (
            <div key={i} className="snap-center shrink-0">
              <Historycard
                date={x.date}
                open={x.open_at}
                close={x.close_at}
                opentime={x.open_time}
                closetime={x.close_time}
                predictedtrend={x.predicted_trend}
                actualtrend={x.actual_trend}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
