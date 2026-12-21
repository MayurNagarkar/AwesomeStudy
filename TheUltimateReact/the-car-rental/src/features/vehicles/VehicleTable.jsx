import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { getVehicles } from "../../services/apiVehicles";
import Spinner from "../../ui/Spinner";
import VehicleRow from "../../features/vehicles/VehicleRow";

const Table = styled.div`
  border: 1px solid var(--color-grey-200);

  font-size: 1.4rem;
  background-color: var(--color-grey-0);
  border-radius: 7px;
  overflow: hidden;
`;

const TableHeader = styled.header`
  display: grid;
  grid-template-columns: 100px 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);
  padding: 1.6rem 2.4rem;
`;

export default function VehicleTable() {
  const {data, isLoading, error} = useQuery({
    queryKey: ['vehicle'],
    queryFn: getVehicles,
  });

  if(isLoading) return <Spinner/>;

  return (
    <Table role="table">
      <TableHeader role="row">
        <div></div>
        <div>Vehicle</div>
        <div>Capacity</div>
        <div>Price</div>
        <div>Discount</div>
        <div></div>
      </TableHeader>
      {data.map((vehicle) => (
        <VehicleRow vehicle={vehicle} id={vehicle.id} key={vehicle.id}/>
      ))}
    </Table>
  );
}
