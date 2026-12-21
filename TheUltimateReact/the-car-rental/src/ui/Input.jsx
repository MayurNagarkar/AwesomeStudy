import styled from "styled-components";

const Input = styled.input`
  font-size: 1.4rem;
  padding: 0.8rem 1.2rem;
  border: 1px solid var(--color-grey-300);
  border-radius: 0.4rem;
  background-color: var(--color-grey-100);
  color: var(--color-grey-700);

  &:focus {
    outline: none;
    border-color: var(--color-brand-500);
  }
`;

export default Input;
