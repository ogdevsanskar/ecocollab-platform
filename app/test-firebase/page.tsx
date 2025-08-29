import FirebaseTest from '@/components/firebase-test'

export default function TestFirebasePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0B3C5D] to-black text-[#F6F6F6] py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#328CC1] to-[#145214] bg-clip-text text-transparent">
            Firebase Integration Test
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Test your Firebase connection and ensure everything is configured correctly for your EcoCollab platform.
          </p>
        </div>
        
        <FirebaseTest />
        
        <div className="mt-12 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#328CC1] mb-6">🚀 Getting Started with Firebase</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/40 rounded-lg p-6 border border-[#328CC1]/20">
              <h3 className="text-lg font-semibold text-[#145214] mb-3">📋 Setup Checklist</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>✅ Firebase project created</li>
                <li>✅ Firestore database enabled</li>
                <li>✅ Environment variables configured</li>
                <li>✅ Security rules deployed</li>
                <li>✅ Sample data loaded</li>
              </ul>
            </div>
            
            <div className="bg-black/40 rounded-lg p-6 border border-[#328CC1]/20">
              <h3 className="text-lg font-semibold text-[#145214] mb-3">🔧 Available Commands</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><code className="bg-black/60 px-2 py-1 rounded">npm run firebase:init</code> - Setup sample data</li>
                <li><code className="bg-black/60 px-2 py-1 rounded">npm run firebase:rules</code> - Deploy security rules</li>
                <li><code className="bg-black/60 px-2 py-1 rounded">npm run firebase:emulator</code> - Start local emulator</li>
                <li><code className="bg-black/60 px-2 py-1 rounded">npm run db:seed</code> - Add sample projects</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 bg-black/40 rounded-lg p-6 border border-[#328CC1]/20">
            <h3 className="text-lg font-semibold text-[#145214] mb-3">📚 Next Steps</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>1. <strong>Configure your environment:</strong> Update <code className="bg-black/60 px-1 rounded">.env.local</code> with your Firebase project credentials</p>
              <p>2. <strong>Deploy security rules:</strong> Run <code className="bg-black/60 px-1 rounded">npm run firebase:rules</code> to secure your database</p>
              <p>3. <strong>Add sample data:</strong> Run <code className="bg-black/60 px-1 rounded">npm run db:seed</code> to populate your database</p>
              <p>4. <strong>Start building:</strong> Use the provided hooks and services to integrate Firebase into your components</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
