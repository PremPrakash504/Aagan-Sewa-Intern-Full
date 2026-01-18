const ServiceCard = ({ service }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        {service.service_image ? (
          <img
            src={`http://localhost:5000/${service.service_image}`}
            alt={service.service_name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400">No Image</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {service.service_name}
        </h3>
        <p className="text-gray-600 text-sm">{service.description}</p>
        <button className="mt-4 w-full bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600 transition-colors">
          Book Now
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;