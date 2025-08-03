interface InfoCardProps {
    info: {
      ip: string;
      city: string;
      region: string;
      country_name: string;
      postal: string;
    };
  }
  
  export function InfoCard({ info }: InfoCardProps) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 w-full max-w-md text-center border border-blue-200">
        <h2 className="text-xl font-semibold mb-4 text-blue-700">Your IP Information</h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>IP Address:</strong> {info.ip}</p>
          <p><strong>City:</strong> {info.city}</p>
          <p><strong>Region:</strong> {info.region}</p>
          <p><strong>Country:</strong> {info.country_name}</p>
          <p><strong>Postal Code:</strong> {info.postal}</p>
        </div>
      </div>
    );
  }
  