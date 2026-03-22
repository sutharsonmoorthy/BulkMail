import { useState, useEffect } from "react"
import axios from "axios"
import * as XLSX from "xlsx"
import EmailForm from "./components/EmailForm"
import EmailHistory from "./components/EmailHistory"

function App() {
  const [msg, setMsg] = useState("")
  const [subject, setSubject] = useState("")
  const [status, setstatus] = useState(false)
  const [emailList, setEmailList] = useState([])
  const [history, setHistory] = useState([])

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000"

  useEffect(function () {
    fetchHistory()
  }, [])

  function fetchHistory() {
    axios.get(`${API_BASE_URL}/history`)
      .then(function (res) {
        setHistory(res.data)
      })
      .catch(function (err) {
        console.log(err)
      });
  }

  function handleFile(event) {
    const file = event.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = function (e) {
      const data = new Uint8Array(e.target.result)
      const workbook = XLSX.read(data, { type: "array" })
      const json = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]], { header: 'A' })
      const emails = json.map(function (item) { return item.A; })
      setEmailList(emails)
    }
    reader.readAsArrayBuffer(file)
  }

  function handleSend() {
    if (!subject || !msg || emailList.length === 0) {
      alert("Please fill the fields and upload a file.");
      return
    }
    setstatus(true);
    axios.post(`${API_BASE_URL}/sendemail`, { 
      msg, subject, emailList
    })
      .then(function (res) {
        if (res.data) {
          alert("Success: All emails have been sent!")
          fetchHistory()
          setMsg("")
          setSubject("")
          setEmailList([])
        } else {
          alert("Error: Failed to send emails.")
        }
        setstatus(false)
      })
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-900 mb-2">BulkMail Admin</h1>
          <p className="text-slate-500">Manage your bulk emails effortlessly.</p>
        </div>

        <EmailForm
          onSend={handleSend}
          loading={status}
          emailCount={emailList.length}
          onFileChange={handleFile}
          setSubject={setSubject}
          setMsg={setMsg}
          subject={subject}
          msg={msg}
        />

        <EmailHistory history={history} />
      </div>
    </div>
  );
}

export default App;