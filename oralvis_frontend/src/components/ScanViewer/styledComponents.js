import styled from "styled-components";

export const ScanTableContainer = styled.div`
    width: 80vw;
    height: 77vh;
    display: grid;
    grid-template-columns: 1fr 2fr 1fr 3fr;
    border-radius: 4px;
    overflow: scroll;
    margin-top: 1vw;
`

export const ScanTableHeader = styled.div`
    width: 100%;
    height: 7vh;
    background-color: #ffffff;
    color: #333333;
    padding: 12px;
    font-weight: bold;
`

export const ScanTableCell = styled.div`
    width: 100%;
    height: 7vh;
    background-color: #e9ebee;
    color: #ffffff;
    font-size: 16px;
    font-family: "Roboto";
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 12px;
    margin: 0px;
    border-bottom: 1px #D1D4D8 solid;
`