"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

function Navigation({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const getLinkClass = (id: string) =>
    `hover:text-red-600 transition-colors ${
      activeSection === id ? "text-red-600" : ""
    }`;
  const logout=():void=>{
    sessionStorage.removeItem("token");
    router.push("/login")
  }
  return (
    <>
      <div className="hidden md:flex h-16 w-screen fixed justify-between p-4 bg-gray-900 z-50 text-green-600 font-bold text-xl">
        <div className="text-green-600">FOREX-PREDICTOR</div>
        <div className="flex flex-row gap-x-10 mr-4">
          <Link href="#lpg" className={getLinkClass("lpg")}>
            Live-Chart
          </Link>
          <Link href="#ppg" className={getLinkClass("ppg")}>
            Prediction
          </Link>
          <Link href="#hpg" className={getLinkClass("hpg")}>
            History
          </Link>
          <button className="hover:text-red-600" onClick={logout}>Log-Out</button>
        </div>
      </div>
      <div className="flex md:hidden h-16 fixed justify-between p-4 bg-gray-900 z-50 text-green-600 font-bold text-xl w-screen">
        <div className="text-green-600">FOREX-PREDICTOR</div>
        <button onClick={() => setMenuOpen(!menuOpen)} className="text-green-600">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 sm:w-1/2 bg-gray-900 text-green-600 p-6 pt-20 transform transition-transform duration-300 ease-in-out z-50 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-y-6 text-xl font-bold">
          <Link href="#lpg" className={getLinkClass("lpg")} onClick={() => setMenuOpen(false)}>
            Live-Chart
          </Link>
          <Link href="#ppg" className={getLinkClass("ppg")} onClick={() => setMenuOpen(false)}>
            Prediction
          </Link>
          <Link href="#hpg" className={getLinkClass("hpg")} onClick={() => setMenuOpen(false)}>
            History
          </Link>
          <button className="hover:text-red-600" onClick={logout}>Log-Out</button>
        </div>
      </div>
    </>
  );
}

export default Navigation;
