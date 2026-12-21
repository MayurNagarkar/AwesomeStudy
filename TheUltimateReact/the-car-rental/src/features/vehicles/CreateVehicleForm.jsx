import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";

import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useQueryClient } from "@tanstack/react-query";
import { createEditVehicle } from "../../services/apiVehicles";

const FormContainer = styled.div`
  padding: 2.4rem;
  background-color: var(--color-grey-0);
  border-radius: 0.8rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
`;

const FormRow = styled.div`
  display: grid;
  align-items: flex-start;
  grid-template-columns: 24rem 1fr 1.2fr;
  gap: 2.4rem;

  padding: 1.8rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }

  &:has(button) {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.2rem;
  }
`;

const Label = styled.label`
  font-weight: 600;
  font-size: 1.4rem;
  color: var(--color-grey-700);
  display: flex;
  align-items: center;
  gap: 0.4rem;

  &::after {
    content: "${(props) => props.required ? "*" : ""}";
    color: var(--color-red-700);
  }
`;

const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const Error = styled.span`
  font-size: 1.3rem;
  color: var(--color-red-700);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  &::before {
    content: "⚠";
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 1.2rem;
`;

export default function CreateVehicleForm({ vehicleToEdit = {} }) {
  const { id: editId, ...editValues } = vehicleToEdit;
  const isEditMode = Boolean(editId);

  const { register, handleSubmit, reset, getValues,
    formState: { errors, isSubmitting } } =
    useForm({ defaultValues: isEditMode ? editValues : {} });

  const myOnSubmit = (data) => {
    const image =
      typeof data.image == "string" ? data.image : data.image[0];
    if (isEditMode) {
      editVehicle({ newVehicleData: { ...data, image }, id: editId });
    }
    else {
      createVehicle({ ...data, image });
    }
  };

  const myOnError = (errors) => {
    console.log(errors);
  };

  const queryClient = useQueryClient();

  const { mutate: createVehicle, isPending: isCreating } =
    useMutation({
      mutationFn: createEditVehicle,
      onSuccess: () => {
        toast.success("New vehicle created successfully");
        queryClient.invalidateQueries({ queryKey: ["vehicle"] });
        reset();
      },
      onError: (error) => {
        toast.error(error?.message || "Error creating vehicle");
      },
    });

  const { mutate: editVehicle, isPending: isEditing } =
    useMutation({
      mutationFn: ({ newVehicleData, id }) => createEditVehicle(newVehicleData, id),
      onSuccess: () => {
        toast.success("Vehicle updated successfully");
        queryClient.invalidateQueries({ queryKey: ["vehicle"] });
        reset();
      },
      onError: (error) => {
        toast.error(error?.message || "Error updating vehicle");
      },
    });

  const isWorking = isCreating || isEditing;

  return (
    <Form onSubmit={handleSubmit(myOnSubmit, myOnError)}>
      <FormContainer>
        {/* Vehicle Details */}
        <div>
          {/* Vehicle Name */}
          <FormRow>
            <Label htmlFor="name" required>
              Vehicle Name
            </Label>
            <FieldWrapper>
              <Input
                type="text"
                id="name"
                {...register("name", {
                  required: "Vehicle name is required",
                })}
              />
              {errors.name && <Error>{errors.name.message}</Error>}
            </FieldWrapper>
          </FormRow>

          {/* Max Capacity */}
          <FormRow>
            <Label htmlFor="maxCapacity" required>
              Maximum Capacity
            </Label>
            <FieldWrapper>
              <Input
                type="number"
                id="maxCapacity"
                {...register("maxCapacity", {
                  required: "Maximum capacity is required",
                  min: {
                    value: 1,
                    message: "Capacity must be at least 1 passenger",
                  }
                })}
              />
              {errors.maxCapacity &&
                <Error>{errors.maxCapacity.message}</Error>}
            </FieldWrapper>
          </FormRow>

          {/* Regular Price */}
          <FormRow>
            <Label htmlFor="regularPrice" required>
              Regular Price
            </Label>
            <FieldWrapper>
              <Input
                type="number"
                id="regularPrice"
                {...register("regularPrice", {
                  required: "Regular price is required",
                  min: {
                    value: 0,
                    message: "Price cannot be negative",
                  },
                })}
              />
              {errors.regularPrice &&
                <Error>{errors.regularPrice.message}</Error>}
            </FieldWrapper>
          </FormRow>

          {/* Discount */}
          <FormRow>
            <Label htmlFor="discount" required>
              Discount
            </Label>
            <FieldWrapper>
              <Input
                type="number"
                id="discount"
                defaultValue={0}
                {...register("discount", {
                  required: "Discount field is required",
                  min: {
                    value: 0,
                    message: "Discount cannot be negative",
                  },
                  validate: (value) => {
                    const price = parseFloat(getValues("regularPrice"));
                    return (
                      parseFloat(value) <= price ||
                      `Discount (${value}) must be less than or equal to regular price (${price})`
                    );
                  },
                })}
              />
              {errors.discount && <Error>{errors.discount.message}</Error>}
            </FieldWrapper>
          </FormRow>

          {/* Description */}
          <FormRow>
            <Label htmlFor="description" required>
              Description
            </Label>
            <FieldWrapper>
              <Textarea
                id="description"
                {...register("description", {
                  required: "Description is required",
                })}
                defaultValue=""
              />
              {errors.description &&
                <Error>{errors.description.message}</Error>}
            </FieldWrapper>
          </FormRow>
        </div>

        {/* Vehicle Photo */}
        <FormRow>
          <Label htmlFor="image">Vehicle Photo</Label>
          <FieldWrapper>
            <FileInput
              id="image"
              accept="image/*"
              {...register("image", {
                required: isEditMode ? false : "Vehicle photo is required",
              })}
            />
            {errors.image && <Error>{errors.image.message}</Error>}
          </FieldWrapper>
        </FormRow>

        {/* Action Buttons */}
        <FormRow>
          <ButtonGroup>
            <Button variation="secondary" type="reset">
              Cancel
            </Button>
            <Button disabled={isWorking} type="submit">
              {isEditMode ? "Edit Vehicle" : "Create Vehicle"}
            </Button>
          </ButtonGroup>
        </FormRow>
      </FormContainer>
    </Form>
  );
}
































































