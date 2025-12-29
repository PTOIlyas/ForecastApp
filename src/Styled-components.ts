import styled from "styled-components";
import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;

    background-color: ${({ theme }) => theme.bgDefault};
    color: ${({ theme }) => theme.textColor};

    transition: background-color 0.3s ease, color 0.3s ease;
  }
`;

export const Container = styled.div`
  background: ${(props) => props.theme.bgDefault};
  box-shadow: ${(props) => props.theme.defaultShadow};
`;

export const Text = styled.h1` 
  color: ${(props) => props.theme.textColor};
`
export const Submit = styled.button`
  background: ${(props) => props.theme.submitColor};
  `
export const Image = styled.img`
  fill: ${(props) => props.theme.svgColor};
`

