import Heading from "../ui/Heading";
import Row from "../ui/Row";
import VehicleTable from "../features/vehicles/VehicleTable";
import Button from "../ui/Button";
import { useState } from "react";
import CreateVehicleForm from "../features/vehicles/CreateVehicleForm";

function Vehicles() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <Row type="horizontal">
        <Heading>All vehicles</Heading>
        <p>Filter / Sort</p>
      </Row>

      <Row type="vertical">
        <VehicleTable />
        <Button type="primary" 
          onClick={() => setShowForm(!showForm)}>
          Add vehicle
        </Button>

        {showForm && <CreateVehicleForm />}
      </Row>
    </>
  );
}

export default Vehicles;









































