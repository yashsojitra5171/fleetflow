const services = [
  { id: '101', vehicle: 'T474', issue: 'Engine Failure', date: '20/02', cost: '10k', status: 'In Shop' },
  // Add more
];

export default function Maintenance() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Maintenance & Service Logs</h2>
        <div className="flex space-x-4">
          <input type="text" placeholder="Search" className="px-3 py-2 border rounded" />
          <select className="px-3 py-2 border rounded">
            <option>Group by</option>
          </select>
          <select className="px-3 py-2 border rounded">
            <option>Filter</option>
          </select>
          <select className="px-3 py-2 border rounded">
            <option>Sort by</option>
          </select>
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Create New Service</button>
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow mb-6">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Log ID</th>
              <th className="text-left">Vehicle</th>
              <th className="text-left">Issue/Service</th>
              <th className="text-left">Date</th>
              <th className="text-left">Cost</th>
              <th className="text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr key={service.id} className="border-t">
                <td>{service.id}</td>
                <td>{service.vehicle}</td>
                <td>{service.issue}</td>
                <td>{service.date}</td>
                <td>{service.cost}</td>
                <td>{service.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h3 className="text-xl font-bold mb-4">New Service</h3>
        <form className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="Vehicle Name" className="px-3 py-2 border rounded" />
          <input type="text" placeholder="Issue/Service" className="px-3 py-2 border rounded" />
          <input type="date" className="px-3 py-2 border rounded" />
          <button type="submit" className="bg-green-600 text-white py-2 px-4 rounded">Create</button>
          <button type="button" className="bg-gray-600 text-white py-2 px-4 rounded">Cancel</button>
        </form>
      </div>
    </div>
  );
}
