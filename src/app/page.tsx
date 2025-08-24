"use client";
import { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Livechartpage from "../components/Livechartpage";
import Predictionpage from "../components/Predictionpage";
import Historypage from "../components/Historypage";
import Navigation from "../components/Navigation";
import Loading from "../components/Loading";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const [load, setload] = useState<boolean>(false);
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState<boolean>(false);

  interface HistoryItem {
    date: string;
    open_at: string;
    close_at: string;
    open_time: string;
    close_time: string;
    predicted_trend: string;
    actual_trend: string;
  }
  const [historydata, sethistorydata] = useState<HistoryItem[]>([]);

  const { ref: liveRef, inView: liveInView } = useInView({ threshold: 0.6 });
  const { ref: predRef, inView: predInView } = useInView({ threshold: 0.6 });
  const { ref: histRef, inView: histInView } = useInView({ threshold: 0.6 });

  const history = async (): Promise<void> => {
    const token = sessionStorage.getItem("token");
    try {
      setload(true);
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BURL}/history`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      sethistorydata(res.data);
    } finally {
      setload(false);
    }
  };

  useEffect(() => {
    history();
  }, []);

  useEffect(() => {
    const checkauth = async (): Promise<void> => {
      const token = sessionStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_BURL}/protected`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data?.status !== true) {
          router.push("/login");
        } else {
          setAuthChecked(true);
        }
      } catch (err) {
        router.push("/login");
      }
    };

    checkauth();
  }, [router]);

  if (!authChecked) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loading />
      </div>
    );
  }

  if (liveInView && activeSection !== "lpg") setActiveSection("lpg");
  else if (predInView && activeSection !== "ppg") setActiveSection("ppg");
  else if (histInView && activeSection !== "hpg") setActiveSection("hpg");

  return (
    <>
      <Navigation activeSection={activeSection} />
      <div className="w-screen flex flex-col bg-[url('/images/background.png')] bg-cover bg-no-repeat bg-center bg-fixed min-h-screen pt-16 scroll-smooth">
        <section id="lpg" ref={liveRef} className="min-h-screen scroll-mt-16">
          <Livechartpage />
        </section>
        <section id="ppg" ref={predRef} className="min-h-screen scroll-mt-16">
          <Predictionpage onPrediction={history} />
        </section>
        <section id="hpg" ref={histRef} className="min-h-screen scroll-mt-16">
          {load ? <Loading /> : <Historypage historydata={historydata} />}
        </section>
      </div>
    </>
  );
}
