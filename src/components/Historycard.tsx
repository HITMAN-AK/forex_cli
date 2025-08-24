type historycard = {
  date:string;
  open: string;
  close: string;
  opentime: string;
  closetime: string;
  predictedtrend: string;
  actualtrend:string;
};
export default function Historycard({
  date,
  open,
  close,
  opentime,
  closetime,
  predictedtrend,
  actualtrend
}: historycard) {
  return (
    <div className="grid grid-cols-1 space-y-4 p-6 rounded-xl shadow-xl font-bold  text-white shadow-black w-fit backdrop-blur-md bg-white/10 border border-white/20 hover:scale-105 hover:bg-white hover:text-black">
      <div>
        Date : <span className="text-red-600">{date}</span>
      </div>
      <div>
        Open At : <span className="text-green-700">{open}</span>
      </div>
      <div>
        Close At : <span className={`${parseFloat(open)<parseFloat(close)?"text-green-700":"text-red-600"}`}>{close}</span>
      </div>
      <div>
        Open-Time : <span className="text-green-700">{opentime}</span>
      </div>
      <div>
        Close-Time : <span className="text-red-600">{closetime}</span>
      </div>
      <div>
        Predicted-Trend : <span className={`${predictedtrend=="BEAR"?"text-red-600":"text-green-700"}`}>{predictedtrend}</span>
      </div>
      <div>
        Actual-Trend : <span className={`${actualtrend=="BEAR"||actualtrend=="Yet to Predict"?"text-red-600":"text-green-700"}`}>{actualtrend}</span>
      </div>
    </div>
  );
}
