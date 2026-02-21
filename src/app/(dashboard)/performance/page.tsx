const drivers = [
  { name: 'John', license: '232323', expiry: '22/36', completionRate: '92%', safetyScore: '97%', complaints: 4 },
  // Add more
];

export default function Performance() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Driver Performance & Safety Profiles</h2>
        <div className="flex space-x-4">
          <input type="text" placeholder="Search" className="px-3 py-2 border rounded" />
          <select className="px-3 py-2 border rounded">
            <option>Filter</option>
          </select>
          <select className="px-3 py-2 border rounded">
            <option>Sort by</option>
          </select>
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Name</th>
              <th className="text-left">License</th>
              <th className="text-left">Expiry</th>
              <th className="text-left">Completion Rate</th>
              <th className="text-left">Safety Score</th>
              <th className="text-left">Complaints</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver, index) => (
              <tr key={index} className="border-t">
                <td>{driver.name}</td>
                <td>{driver.license}</td>
                <td>{driver.expiry}</td>
                <td>{driver.completionRate}</td>
                <td>{driver.safetyScore}</td>
                <td>{driver.complaints}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
