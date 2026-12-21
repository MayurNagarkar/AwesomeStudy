// Reusable Component using props and 'css' function

// 'as' props are passed to the styled component
// to render the component as a different HTML element
// and also we can diffenet styles

// 'type' props was our custom prop
// which can be named anything

import styled, {css} from 'styled-components';


const Heading = styled.h1`
  font-weight: 600;

  ${(props)=>
    props.as === 'h1' &&
    css`
      font-size: 50px;
    `
  }

  ${(props) =>
    props.as === 'h2' &&
    css`
      font-size: 40px;
    `
  }

  ${(props) =>
    props.as === 'h3' &&
    css`
      font-size: 30px;
    `
  }
`;


export default Heading;
