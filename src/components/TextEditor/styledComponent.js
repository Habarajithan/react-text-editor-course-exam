import styled from "styled-components";

export const BgContainer = styled.div`
  background-color: #25262c;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px 16px;
`;

export const TextContainer = styled.div`
  background-color: #1b1c22;
  width: 80%;
  max-width: 800px;
  min-height: 500px;
  display: flex;
  padding: 20px;
  box-sizing: border-box;

  @media screen and (max-width: 768px) {
    width: 95%;
    flex-direction: column;
    gap: 20px;
  }

  @media screen and (max-width: 480px) {
    width: 100%;
    padding: 16px;
  }
`;

export const ImgContainer = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;

  @media screen and (max-width: 768px) {
    width: 100%;
    gap: 20px;
    padding: 10px;
  }
`;

export const Heading = styled.h1`
  color: #ffffff;
  font-family: "Roboto";
  font-size: 24px;
  text-align: center;

  @media screen and (max-width: 480px) {
    font-size: 22px;
  }
`;

export const Img = styled.img`
  width: 80%;
  max-width: 280px;
  height: auto;
`;

export const EditorContainer = styled.div`
  background-color: #25262c;
  border: 1px solid #334155;
  border-radius: 8px;
  width: 50%;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;

  @media screen and (max-width: 768px) {
    width: 100%;
    min-height: 350px;
  }

  @media screen and (max-width: 480px) {
    min-height: 300px;
  }
`;

export const IconsContainer = styled.ul`
  list-style-type: none;
  padding: 12px 16px;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 15px;
  border-bottom: 1px solid #334155;
`;

export const Btn = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;
  color: ${(props) => props.color};
`;

export const TextArea = styled.textarea`
  background-color: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-family: "Roboto";
  font-size: 16px;
  padding: 16px;
  flex-grow: 1;
  resize: none;
  font-weight: ${(props) => (props.isBold ? "bold" : "normal")};
  font-style: ${(props) => (props.isItalic ? "italic" : "normal")};
  text-decoration: ${(props) => (props.isUnderline ? "underline" : "none")};

  @media screen and (max-width: 480px) {
    font-size: 14px;
    padding: 12px;
  }
`;
