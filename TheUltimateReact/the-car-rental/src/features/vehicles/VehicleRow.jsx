import styled from "styled-components";
import {formatCurrency} from "../../utils/helpers";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteVehicle } from "../../services/apiVehicles";
import { useState } from "react";
import CreateVehicleForm from "./CreateVehicleForm";

import toast from "react-hot-toast";

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 100px 1.8fr 2.2fr 1fr 1fr 1fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  object-fit: cover;
  object-position: center;
  transform: scale(1.5);
`;

const Vehicle = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

export default function VehicleRow({vehicle}) {
  const [showForm, setShowForm] = useState(false);

  const {id:vehicleId, name, maxCapacity, regularPrice,
    discount, image} = vehicle;

  const queryClient =  useQueryClient();

  const {isLoading, mutate} = useMutation({
    mutationFn: (vehicleId) => {
      deleteVehicle(vehicleId);
    },
    onSuccess: () => {
      toast.success("Vehicle has been deleted");

      queryClient.invalidateQueries({
        queryKey: ['vehicle']
      })
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <>
      <TableRow role="row">
        <Img src={image} />
        <Vehicle>{name}</Vehicle>
        <div>Up to {maxCapacity}</div>
        <Price>{formatCurrency(regularPrice)}</Price>
        <Discount>{formatCurrency(discount)}</Discount>
        <div>
          <button 
            onClick={() => setShowForm(!showForm)}>
            Edit
          </button>
          <button
            onClick={() => mutate(vehicleId)}
            disabled={isLoading}>
            Delete
          </button>
        </div>
      </TableRow>
      {showForm && <CreateVehicleForm vehicleToEdit={vehicle} />}
    </>
  );
}
