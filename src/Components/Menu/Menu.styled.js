import styled from 'styled-components';

export const StyledMenu = styled.nav`
  @media screen and (max-width: 767px) {
    display: flex;
    flex-direction: column;
    background: #FAFAFA;
    transform: ${({ open }) => open ? 'translateX(0)' : 'translateX(100%)'};
    height: 95vh;
    text-align: left;
    padding-top: 30px;
    position: absolute;
    top: 0;
    right: 0;
    border-bottom-left-radius: 10px;
    box-shadow: -4px 0 12px rgba(0, 0, 0, 0.12);
    transition: transform 0.3s ease-in-out;
    width: 80%;
    max-width: 320px;
    z-index: 9;

    a {
      font-size: 15px;
      font-family: 'Montserrat', sans-serif;
      text-transform: uppercase;
      padding: 15px 40px;
      font-weight: 600;
      letter-spacing: 0.15rem;
      color: #525252;
      text-decoration: none;
      transition: color 0.2s linear, background-color 0.2s linear;
      border-left: 3px solid transparent;

      :hover,
      :focus-visible {
        color: #2b2b2b;
        background-color: rgba(162, 195, 211, 0.18);
        outline: none;
      }
      :focus-visible {
        border-left-color: #a2c3d3;
      }
    }

    .menuLink--active {
      color: #2b2b2b;
      border-left-color: #a2c3d3;
      background-color: rgba(162, 195, 211, 0.12);
    }
  }

  @media screen and (min-width: 768px) {
    display: none;
  }
`;
