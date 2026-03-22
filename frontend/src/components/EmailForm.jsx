function EmailForm({ onSend, loading, emailCount, onFileChange, setSubject, setMsg, subject, msg }) {
    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 mb-10">

            <input
                type="text"
                placeholder="Enter Email Subject"
                className="w-full p-3 mb-4 border border-slate-300 rounded-lg outline-none"
                value={subject}
                onChange={function (e) {
                    setSubject(e.target.value)
                }}
            />

            <textarea
                className="w-full h-40 p-3 mb-4 border border-slate-300 rounded-lg outline-none resize-none"
                placeholder="Write your message here..."
                value={msg}
                onChange={function (e) {
                    setMsg(e.target.value)
                }}>
            </textarea>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <input type="file" onChange={onFileChange} className="text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                </div>
                <p className="text-sm font-semibold text-slate-700">Total Recipients: <span className="text-indigo-600 text-lg">{emailCount}</span></p>
            </div>

            <button
                onClick={onSend}
                disabled={loading}
                className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all shadow-md disabled:bg-slate-400"
            >
                {loading ? "Sending Bulk Emails..." : "Launch Campaign"}
            </button>
        </div>
    );
}
export default EmailForm;