import { useState, useEffect } from 'react'
import   { Zap, X, Send, Mail, Phone } from 'lucide-react'   

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', text: 'Hello! Welcome to Help & Support. How can I assist you today?' }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Close chatbox if notification is opened
  useEffect(() => {
    const handleNotificationToggle = () => {
      if (isOpen) {
        setIsOpen(false)
      }
    }
    document.addEventListener('notification-opened', handleNotificationToggle)
    return () => document.removeEventListener('notification-opened', handleNotificationToggle)
  }, [isOpen]) 

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = { id: Date.now(), type: 'user', text: inputValue }
    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Generate AI response
    try {
      const aiResponse = await generateAIResponse(userMessage.text)
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'ai', text: aiResponse }])
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'ai', text: "I'm sorry, I encountered an error. Please try again." }])
    }
    setIsLoading(false) 
  }

  // Gemini AI API + fallback responses
  const generateAIResponse = async (userText) => {
    try {
      const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyA6AIhJ3ZRt1I2A14D5VewtJBL_Ui_O2pA'
      
      const response = await fetch(`https://hooks.jdoodle.net/proxy?url=${encodeURIComponent(apiUrl)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: `You are a helpful support assistant for a recruitment platform. Question: ${userText}` }
              ]
            }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      const data = await response.json();
      if (data?.candidates?.[0]?.content?.parts?.[0]?.text) {
        return data.candidates[0].content.parts[0].text;
      }
    } catch (error) {
      console.error('Gemini API error:', error);
    } 

    // Fallback smart responses if Gemini API fails
    const responses = {
      default: "I'm here to help! You can ask me about using the dashboard, uploading files, analyzing resumes, or managing applications.",
      upload: "To upload files, go to the 'Upload Files' section in your dashboard. You can upload job descriptions (JD) in PDF format and multiple resume files.",
      analyze: "After uploading your JD and resumes, click 'Analyze Resumes' to get semantic similarity scores and candidate rankings.",
      ranking: "The ranking table shows candidates sorted by their compatibility scores. You can export this data as CSV and share it with requestors.",
      profile: "You can edit your profile by clicking on your avatar in the top-right corner and selecting 'Edit Profile'.",
      messages: "Use the messaging system to communicate with other team members. You can find it in the 'Messages' section of your dashboard.",
      theme: "Toggle between light and dark themes using the sun/moon icon in the top navigation bar.",
      recruiter: "As a recruiter, you can upload job descriptions, analyze candidate resumes, and rank them based on similarity scores. The system will help you identify the best matches for your positions.",
      candidate: "As a candidate, you can upload your resume, analyze it against different job roles, and see how well you match. The system provides detailed feedback and improvement suggestions.",
      requestor: "As an AR requestor, you can view the analysis results from recruiters, track workflow progress, and see the top candidate matches for your projects.",
      email: "The system can automatically send emails to top candidates. Make sure their email addresses are available in their resumes for this feature to work.",
      export: "You can export ranking data as CSV files from the results table. Look for the 'Export CSV' button in the recruiter dashboard.",
      score: "Similarity scores are calculated using advanced AI models that compare job descriptions with candidate resumes. Scores above 80% indicate strong matches.",
      workflow: "The workflow shows the progress from JD upload through resume analysis to candidate ranking and email notifications. Each step is tracked with timestamps.",
      feedback: "AI feedback provides detailed analysis of resume-job fit, including improvement suggestions and compatibility assessment.",
      applications: "Track your job applications in the candidate dashboard. You can see application status, dates, and company information."
    }

    const text = userText.toLowerCase()
    if (text.includes('upload') || text.includes('file')) return responses.upload
    if (text.includes('analyz') || text.includes('resume')) return responses.analyze
    if (text.includes('rank') || text.includes('score') || text.includes('similarity')) return responses.score
    if (text.includes('profile') || text.includes('edit')) return responses.profile
    if (text.includes('message') || text.includes('chat')) return responses.messages
    if (text.includes('theme') || text.includes('dark') || text.includes('light')) return responses.theme
    if (text.includes('recruiter') || text.includes('recruit')) return responses.recruiter
    if (text.includes('candidate')) return responses.candidate
    if (text.includes('requestor') || text.includes('ar')) return responses.requestor
    if (text.includes('email') || text.includes('send') || text.includes('notification')) return responses.email
    if (text.includes('export') || text.includes('csv') || text.includes('download')) return responses.export
    if (text.includes('workflow') || text.includes('progress') || text.includes('step')) return responses.workflow
    if (text.includes('feedback') || text.includes('ai') || text.includes('suggestion')) return responses.feedback
    if (text.includes('application') || text.includes('apply') || text.includes('job')) return responses.applications
    if (text.includes('help') || text.includes('support')) return "I can help you navigate the platform, understand features, troubleshoot issues, and optimize your recruitment process."

    return responses.default
  }

  return (
    <>
      {/* AI Help & Support Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-3xl transform transition-all duration-300 hover:scale-110 focus:outline-none z-50 animate-pulse-glow flex items-center justify-center"
        title="AI Help & Support"
      >
               {isOpen ? <X className="w-6 h-6" /> : <Zap className="w-6 h-6" />} 
      </button> 

      {/* AI Help & Support Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 z-40">
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-2">
                           <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div> 
              <h3 className="font-medium text-gray-900 dark:text-white">AI Help & Support</h3>
            </div> 
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="flex flex-col h-80">
            <div className="flex-1 p-4 overflow-y-auto space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs p-3 rounded-2xl text-sm ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-2xl">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input field */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>

            {/* Contact Info */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center mb-2">
                For any queries Contact Us
              </p>
              <div className="flex items-center justify-center space-x-4 text-xs">
                <a 
                  href="mailto:gokulakrishnans431@gmail.com" 
                  className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors"
                >
                  <Mail className="w-3 h-3" />
                  <span>gokulakrishnans431@gmail.com</span>
                </a>
                <a 
                  href="tel:9788362699" 
                  className="flex items-center space-x-1 text-green-600 dark:text-green-400 hover:text-green-700 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  <span>9788362699</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )} 
    </>
  )
}

export default AIAssistant
