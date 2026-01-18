import { useLocation } from "react-router-dom";
import { useGetServicesByBranchQuery } from "../redux/features/serviceSlice";
import ServiceCard from "../components/ServiceCard";

const BranchServices = () => {
  const { state } = useLocation();
  const branchId = state?.branchId;

  console.log("Branch ID:", branchId);

  const { data: servicesData, isLoading, error } = useGetServicesByBranchQuery(branchId, {
    skip: !branchId,
  });

  console.log("Services Data:", servicesData);
  console.log("Error:", error);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-lg">Loading services...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-red-500">
          <p>Error loading services</p>
          <p className="text-sm mt-2">{error?.data?.message || error?.message || 'Unknown error'}</p>
        </div>
      </div>
    );
  }

  const services = servicesData?.data || [];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Our Services</h1>
      
      {services.length === 0 ? (
        <div className="text-center text-gray-500 mt-12">
          <p className="text-xl">No services available for this branch</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.service_id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BranchServices;
