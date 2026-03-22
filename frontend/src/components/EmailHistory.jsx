function EmailHistory({ history }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200">
      <h3 className="font-bold text-xl text-slate-800 mb-6">Sent Campaign History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="p-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Subject</th>
              <th className="p-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Message Preview</th>
              <th className="p-4 text-sm font-bold text-slate-600 uppercase tracking-wider">Recipient Count</th>
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? history.map(function(item, index) {
              return (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{item.subject}</td>
                  <td className="p-4 text-slate-600 text-sm truncate max-w-[200px]">{item.message}</td>
                  <td className="p-4 font-bold text-indigo-600">{item.recipients.length} Emails</td>
                </tr>
              )
            }) : (
                <tr>
                    <td colSpan="3" className="p-10 text-center text-slate-400 italic">No campaigns sent yet.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
export default EmailHistory;