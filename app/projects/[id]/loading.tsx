export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0B3C5D] to-black text-[#F6F6F6] flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-[#328CC1]/20 rounded-full animate-spin border-t-[#328CC1] mx-auto mb-4"></div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-[#145214]/20 rounded-full animate-spin border-t-[#145214] mx-auto mt-2 ml-2 animate-reverse"></div>
        </div>
        <h2 className="text-xl font-semibold mb-2">Loading Project Details</h2>
        <p className="text-gray-400">Fetching environmental data and project insights...</p>
      </div>
    </div>
  )
}
