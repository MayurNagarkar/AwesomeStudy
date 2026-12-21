import styled from 'styled-components';

const Row = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.type === 'horizontal' ? 'row' : 'column')};
  align-items: ${(props) => (props.type === 'horizontal' ? 'center' : 'initial')};
  justify-content: space-between;
  gap: 10px;
`;

Row.defaultProps = {
  type: 'horizontal',
};

export default Row;
