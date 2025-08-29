'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { db } from '@/lib/firebase'
import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore'

export default function FirebaseTest() {
  const [status, setStatus] = useState('Testing Firebase connection...')
  const [testResults, setTestResults] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`])
  }

  const testFirebaseConnection = useCallback(async () => {
    setIsLoading(true)
    setTestResults([])
    
    try {
      // Test 1: Basic connection
      addTestResult('✅ Firebase imported successfully')
      
      // Test 2: Try to read from a collection
      const querySnapshot = await getDocs(collection(db, 'test'))
      addTestResult(`✅ Connected to Firestore (found ${querySnapshot.size} test documents)`)
      
      // Test 3: Try to write a test document
      const testDoc = {
        message: 'Test connection from EcoCollab',
        timestamp: Timestamp.now(),
        success: true
      }
      
      const docRef = await addDoc(collection(db, 'test'), testDoc)
      addTestResult(`✅ Write test successful (Document ID: ${docRef.id.substring(0, 8)}...)`)
      
      setStatus('🎉 Firebase is working perfectly!')
      
    } catch (error: any) {
      addTestResult(`❌ Error: ${error.message}`)
      setStatus('❌ Firebase connection failed')
      console.error('Firebase test error:', error)
    }
    
    setIsLoading(false)
  }, []) // Empty dependency array for useCallback

  useEffect(() => {
    // Auto-run test on component mount
    testFirebaseConnection()
  }, [testFirebaseConnection])

  return (
    <Card className="w-full max-w-2xl mx-auto bg-black/40 border-[#328CC1]/20">
      <CardHeader>
        <CardTitle className="text-[#328CC1]">🔥 Firebase Connection Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <p className="text-lg mb-4">{status}</p>
          <Button 
            onClick={testFirebaseConnection}
            disabled={isLoading}
            className="bg-[#328CC1] hover:bg-[#328CC1]/80"
          >
            {isLoading ? 'Testing...' : 'Test Firebase Connection'}
          </Button>
        </div>
        
        {testResults.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-300 mb-2">Test Results:</h3>
            <div className="bg-black/60 rounded-lg p-3 font-mono text-xs space-y-1 max-h-40 overflow-y-auto">
              {testResults.map((result, index) => (
                <div key={index} className="text-gray-300">
                  {result}
                </div>
              ))}
            </div>
          </div>
        )}
        
        <div className="text-xs text-gray-400 mt-4">
          <p><strong>Note:</strong> If you see connection errors:</p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>Check your .env.local file has correct Firebase config</li>
            <li>Ensure your Firebase project exists and is active</li>
            <li>Verify Firestore database is created in your Firebase console</li>
            <li>Check that your Firestore rules allow read/write operations</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  )
}
