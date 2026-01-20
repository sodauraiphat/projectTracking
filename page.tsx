'use client';
import { useState } from 'react';

export default function LandscapeProjectTracker() {
  // 1. STATE lived here now (Inside the function)
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Mock data including the ID
  const [projects, setProjects] = useState([
   {
      ID: 1, Status: 'Approved', SampleType: 'Liquid', SampleGroup: 'A1', SR_No: 101, BME_No: 505,
      EnterDate: '2026-01-16', RaisedBy: 'John Doe', ProjectName: 'Alpha Tech',
      SampleCodeDescription: 'High viscosity test', RequestDate: '2026-01-10',
      CustomerNameCode: 'CUS-01', CustomerContact: '555-0123', CustomerComment: 'Urgent',
      SentBy: 'Logistics', NpdManagerComment: 'Approved for lab', ModifiedBy: 'Admin',
      ModifiedDate: '2026-01-16', CreatedBy: 'Admin', CreatedDate: '2026-01-15',
      Technologist: 'Sarah', AddComment: 'None'
    }
  ]); 

  return (
    <div className="p-4 bg-gray-100 min-h-screen">
      <div className="max-w-[100vw] bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
        
        {/* Top Header Section */}
        <div className="p-6 border-b bg-white">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">Sample Modification</h1>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsPanelOpen(true)} 
              className="bg-blue-600 text-white px-5 py-2 rounded text-sm font-bold shadow hover:bg-blue-700 transition"
            >
              Add New Item
            </button>
            <button className="border border-gray-300 px-5 py-2 rounded text-sm font-bold hover:bg-gray-50 transition bg-white">Edit</button>
            <button className="text-blue-600 text-sm font-bold px-2 hover:underline">Share</button>
            <button className="text-blue-600 text-sm font-bold px-2 hover:underline">Copy Link</button>
          </div>
        </div>

        {/* HORIZONTAL SCROLLABLE TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[3200px]"> 
            <thead className="bg-slate-50 border-b uppercase text-[10px] font-bold text-slate-600">
              <tr>
                <th className="px-4 py-4 border-r sticky left-0 bg-slate-50 z-20 w-16 text-center">ID</th>
                <th className="px-4 py-4 border-r sticky left-16 bg-slate-50 z-20">Status</th>
                <th className="px-4 py-4 border-r">Sample Type</th>
                <th className="px-4 py-4 border-r">Sample Group</th>
                <th className="px-4 py-4 border-r">SR No</th>
                <th className="px-4 py-4 border-r">BME No</th>
                <th className="px-4 py-4 border-r">Enter Date</th>
                <th className="px-4 py-4 border-r">Raised By</th>
                <th className="px-4 py-4 border-r">Project Name</th>
                <th className="px-4 py-4 border-r w-72">Sample Code Description</th>
                <th className="px-4 py-4 border-r">Request Date</th>
                <th className="px-4 py-4 border-r">Customer Code</th>
                <th className="px-4 py-4 border-r">Customer Contact</th>
                <th className="px-4 py-4 border-r w-72">Customer Comment</th>
                <th className="px-4 py-4 border-r">Sent By</th>
                <th className="px-4 py-4 border-r w-72">NPD Manager Comment</th>
                <th className="px-4 py-4 border-r">Modified By</th>
                <th className="px-4 py-4 border-r">Modified Date</th>
                <th className="px-4 py-4 border-r">Created By</th>
                <th className="px-4 py-4 border-r">Created Date</th>
              
                <th className="px-4 py-4 border-r">Technologist</th>
               
              </tr>
            </thead>
            <tbody className="text-sm text-slate-700">
              {projects.map((p) => (
                <tr key={p.ID} className="border-b hover:bg-blue-50 transition group">
                  <td className="px-4 py-3 border-r sticky left-0 bg-white group-hover:bg-blue-50 z-10 text-center font-mono text-slate-400">{p.ID}</td>
                  <td className="px-4 py-3 border-r sticky left-16 bg-white group-hover:bg-blue-50 z-10 font-bold text-blue-700">{p.Status}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.SampleType}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.SampleGroup}</td>
                  <td className="px-4 py-3 border-r font-mono">{p.SR_No}</td>
                  <td className="px-4 py-3 border-r font-mono">{p.BME_No}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.EnterDate}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.RaisedBy}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.ProjectName}</td>
                  <td className="px-4 py-3 border-r max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{p.SampleCodeDescription}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.RequestDate}</td>
                  <td className="px-4 py-3 border-r">{p.CustomerNameCode}</td>
                  <td className="px-4 py-3 border-r">{p.CustomerContact}</td>
                  <td className="px-4 py-3 border-r max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{p.CustomerComment}</td>
                  <td className="px-4 py-3 border-r">{p.SentBy}</td>
                  <td className="px-4 py-3 border-r max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{p.NpdManagerComment}</td>
                  <td className="px-4 py-3 border-r">{p.ModifiedBy}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.ModifiedDate}</td>
                  <td className="px-4 py-3 border-r">{p.CreatedBy}</td>
                  <td className="px-4 py-3 border-r whitespace-nowrap">{p.CreatedDate}</td>
                  <td className="px-4 py-3 border-r">{p.Technologist}</td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 bg-slate-50 text-xs text-slate-400 border-t">
          Record Count: {projects.length} • Use the scrollbar at the bottom to view all SQL columns
        </div>
      </div>

      {/* --- ADD NEW ITEM PANEL (Only shows when isPanelOpen is true) --- */}
      {isPanelOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setIsPanelOpen(false)} />
          <div className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-white">
              <h2 className="text-xl font-semibold">New item</h2>
              <button onClick={() => setIsPanelOpen(false)} className="text-2xl text-gray-400">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {/* 1. Status Selection */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Status</label>
  <select name="Status" className="w-full border p-2 rounded bg-white outline-none focus:border-blue-500">
    
    <option value="Waiting">Waiting</option>
    <option value="Rejected">Rejected</option>
    <option value="Approved">Approved</option>
    <option value="Re-Entered">Re-Entered</option>
  </select>
</div>

{/* 2. Sample Type Selection */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Sample Type</label>
  <select name="SampleType" className="w-full border p-2 rounded bg-white outline-none focus:border-blue-500">
    
    <option value="Re-Sample">Re-Sample</option>
    <option value="Modification">Modification</option>
    <option value="Transferred">Transferred</option>
    <option value="Trial Run,Re-sample">Trial Run,Re-sample</option>
  </select>
</div>

{/* 3. Sample Group Selection */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Sample Group</label>
  <select name="SampleGroup" className="w-full border p-2 rounded bg-white outline-none focus:border-blue-500">
    
    <option value="Coatings">Coatings</option>
    <option value="Savoury">Savoury</option>
    <option value="Sauce">Sauce</option>
    <option value="Bakery">Bakery</option>
  </select>
</div>

{/* 4. Sent By Selection */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Sent By</label>
  <select name="SentBy" className="w-full border p-2 rounded bg-white outline-none focus:border-blue-500">
   
    <option value="Courier">Courier</option>
    <option value="Driver">Driver</option>
    <option value="Sales Person">Sales Person</option>
  </select>
</div>
               <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">SR No.</label>
                  <input type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
               </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">BME No.</label>
                  <input type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Enter Date *</label>
                  <input type="date" className="w-full border p-2 rounded bg-gray-50" />
               </div>
               <div>
                 <label className="block text-xs font-bold text-gray-700 mb-1">Raised by</label>
                 <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
                 </div>
               <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Project Name</label>
                  <input type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none" />
               </div>
               {/* Add other inputs here as needed */}
               {/* 1. Sample Type */}




{/* 3. Sample Code / Description */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Sample Code/Description</label>
  <textarea name="SampleCodeDescription" rows={3} placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
  <p className="text-[10px] text-gray-400 mt-1">Sample Code Description</p>
</div>
 <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Request Date *</label>
                  <input type="date" className="w-full border p-2 rounded bg-gray-50" />
               </div>

{/* 4. Customer Name/Code */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Customer Name/Code</label>
  <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
</div>
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Customer Contact</label>
  <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
</div>

<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Customer Comment</label>
  <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
</div>

<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Customer Comment</label>
  <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
  <p className="text-[10px] text-gray-400 mt-1">Customer Comment</p>
</div>
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Sent By</label>
  <select name="SentBy" className="w-full border p-2 rounded bg-white outline-none focus:border-blue-500">
   
    <option value="Courier">Courier</option>
    <option value="Driver">Driver</option>
    <option value="Sales Person">Sales Person</option>
  </select>
</div>
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Npd Manager Comment</label>
  <input name="CustomerNameCode" type="text" placeholder="Enter value here" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
  <p className="text-[10px] text-gray-400 mt-1">Npd Manager Comment</p>
</div>
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Modified By</label>
  <input name="Technologist" type="text" placeholder="Enter name" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
</div>
 <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Modified Date *</label>
                  <input type="date" className="w-full border p-2 rounded bg-gray-50" />
               </div>


{/* 5. Technologist */}
<div>
  <label className="block text-xs font-bold text-gray-700 mb-1">Tecnologist</label>
  <input name="Technologist" type="text" placeholder="Enter name" className="w-full border p-2 rounded outline-none focus:border-blue-500" />
</div>

            </div>
            
            <div> 
              <button onClick={() => setIsPanelOpen(false)} className="bg-slate-700 text-white px-6 py-2 rounded font-bold">Save</button>
              <button onClick={() => setIsPanelOpen(false)} className="bg-white border px-6 py-2 rounded font-bold">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
