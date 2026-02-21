const vehicles = [
  { id: '111', make: 'MUD', model: '09', year: 2018, type: 'Van', capacity: '5 ton', odometer: 90000, status: 'Idle' },
  // Add more
];

export default function VehicleRegistry() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Vehicle Registry</h2>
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
          <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Vehicle</button>
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">ID</th>
              <th className="text-left">Make</th>
              <th className="text-left">Model</th>
              <th className="text-left">Year</th>
              <th className="text-left">Type</th>
              <th className="text-left">Capacity</th>
              <th className="text-left">Odometer</th>
              <th className="text-left">Status</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-t">
                <td>{vehicle.id}</td>
                <td>{vehicle.make}</td>
                <td>{vehicle.model}</td>
                <td>{vehicle.year}</td>
                <td>{vehicle.type}</td>
                <td>{vehicle.capacity}</td>
                <td>{vehicle.odometer}</td>
                <td>{vehicle.status}</td>
                <td>
                  <button className="text-blue-600 mr-2">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Add Vehicle Form */}
      <div className="mt-6 bg-white p-4 rounded shadow">
        <h3 className="text-xl font-bold mb-4">Add Vehicle</h3>
        <form className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="License Plate" className="px-3 py-2 border rounded" />
          <input type="text" placeholder="Make" className="px-3 py-2 border rounded" />
          <input type="text" placeholder="Model" className="px-3 py-2 border rounded" />
          <input type="number" placeholder="Year" className="px-3 py-2 border rounded" />
          <input type="text" placeholder="Type" className="px-3 py-2 border rounded" />
          <input type="text" placeholder="Capacity" className="px-3 py-2 border rounded" />
          <button type="submit" className="bg-green-600 text-white py-2 px-4 rounded">Save</button>
          <button type="button" className="bg-gray-600 text-white py-2 px-4 rounded">Cancel</button>
        </form>
      </div>
    </div>
  );
}
