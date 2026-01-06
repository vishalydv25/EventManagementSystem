export default function ChartPage() {
  return (
    <div className="min-h-screen bg-[#f3f4f6] p-10 flex flex-col items-center">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800">System Flow Chart</h2>
        <p className="text-gray-500 mt-2">Visual representation of application logic</p>
      </div>
      
      <div className="bg-white p-4 rounded-3xl shadow-lg border border-gray-200 max-w-5xl w-full">
        <div className="bg-gray-50 rounded-2xl overflow-hidden flex justify-center p-10 min-h-[500px] items-center">
            {/* Make sure you put the image file in your 'client/public' folder */}
            <img 
              src="/chart.png" 
              alt="System Flow Chart" 
              className="max-w-full h-auto shadow-sm rounded" 
            />
        </div>
      </div>
    </div>
  );
}